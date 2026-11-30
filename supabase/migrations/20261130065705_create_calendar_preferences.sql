-- One versioned snapshot per account, with bounded, validated calendar fields.
create function bprea_private.valid_calendar(p jsonb)
returns boolean language plpgsql immutable strict set search_path = '' as $$
declare
  kind text;
  entry jsonb;
  event jsonb;
  field text;
  iso text;
  parsed date;
begin
  if jsonb_typeof(p) <> 'object' or octet_length(p::text) > 550000
    or not (p ?& array['version','events','imports','overrides'])
    or (select count(*) from jsonb_object_keys(p)) <> 4
    or p->'version' is distinct from '1'::jsonb then return false; end if;

  foreach kind in array array['events','imports','overrides'] loop
    if jsonb_typeof(p->kind) <> 'array' then return false; end if;
    if jsonb_array_length(p->kind) > (case when kind = 'overrides' then 600 else 300 end) then return false; end if;
    if exists (select from jsonb_array_elements(p->kind) as item(value) group by value->'id' having count(*) > 1)
      then return false; end if;
    for entry in select value from jsonb_array_elements(p->kind) loop
      if jsonb_typeof(entry) <> 'object' or jsonb_typeof(entry->'id') is distinct from 'string'
        or entry->>'id' !~ '^[a-z0-9][a-z0-9_-]{0,95}$' then return false; end if;
      if kind = 'overrides' then
        if not (entry ?& array['hidden','event','uc1'])
          or (select count(*) from jsonb_object_keys(entry)) <> 4
          or jsonb_typeof(entry->'hidden') <> 'boolean'
          or not (entry->'uc1' = 'null'::jsonb or entry->>'uc1' in ('unknown','exempt','attending'))
          then return false; end if;
        if entry->'event' = 'null'::jsonb then continue; end if;
        event := entry->'event';
      elsif kind = 'imports' then
        if char_length(entry->>'id') > 89 or not (entry ? 'referenceId')
          or not (entry->'referenceId' = 'null'::jsonb or
            (jsonb_typeof(entry->'referenceId') = 'string' and entry->>'referenceId' ~ '^[a-z0-9][a-z0-9_-]{0,95}$'))
          then return false; end if;
        event := entry - 'id' - 'referenceId';
      else
        event := entry - 'id';
      end if;
      if jsonb_typeof(event) <> 'object'
        or not (event ?& array['title','type','start','end','unit','location','description','startTime','endTime'])
        or (select count(*) from jsonb_object_keys(event)) <> 9 then return false; end if;
      if jsonb_typeof(event->'title') <> 'string' or event->>'title' !~ '[^[:space:]]'
        or char_length(event->>'title') > 160
        or jsonb_typeof(event->'location') <> 'string' or char_length(event->>'location') > 200
        or jsonb_typeof(event->'description') <> 'string' or char_length(event->>'description') > 2000
        or jsonb_typeof(event->'type') <> 'string' or event->>'type' not in
          ('cours','stage','vacances','examen','foad','stage-complementaire','dispense','confirmation',
           'ucare','evaluation','interruption','sortie','revision','personnel')
        or not (event->'unit' = 'null'::jsonb or (jsonb_typeof(event->'unit') = 'string' and event->>'unit' ~ '^(uc[1-5]|ucare[12])$'))
        then return false; end if;
      foreach field in array array['start','end'] loop
        iso := event->>field;
        if jsonb_typeof(event->field) <> 'string' or iso !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' or left(iso,4) = '0000'
          then return false; end if;
        parsed := make_date(substring(iso,1,4)::integer,substring(iso,6,2)::integer,substring(iso,9,2)::integer);
        if to_char(parsed,'YYYY-MM-DD') <> iso then return false; end if;
      end loop;
      if (event->>'start') collate "C" > (event->>'end') collate "C" then return false; end if;
      if not ((event->'startTime' = 'null'::jsonb and event->'endTime' = 'null'::jsonb)
        or (jsonb_typeof(event->'startTime') = 'string' and jsonb_typeof(event->'endTime') = 'string'
          and event->>'startTime' ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'
          and event->>'endTime' ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'
          and (event->>'start' <> event->>'end' or (event->>'startTime') collate "C" < (event->>'endTime') collate "C")))
        then return false; end if;
    end loop;
  end loop;
  return not exists (select from jsonb_array_elements(p->'imports') as item(value)
    where value->>'referenceId' is not null group by value->>'referenceId' having count(*) > 1);
exception when datetime_field_overflow or invalid_datetime_format or invalid_parameter_value then
  return false;
end $$;

revoke all on function bprea_private.valid_calendar(jsonb) from public, anon, authenticated, service_role;

create table public.calendar_preferences (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  preferences jsonb not null check (bprea_private.valid_calendar(preferences)),
  operation_id uuid not null,
  base_revision bigint not null check (base_revision between 0 and 9007199254740990),
  revision bigint not null default 1 check (revision = base_revision + 1),
  schema_version integer not null default 1 check (schema_version = 1),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.calendar_preferences enable row level security;
revoke all on public.calendar_preferences from public, anon, authenticated, service_role;
grant select on public.calendar_preferences to authenticated;
grant insert (preferences,operation_id,base_revision), update (preferences,operation_id,base_revision)
  on public.calendar_preferences to authenticated;
-- Used by the CHECK expression by OID. The private schema remains inaccessible.
grant execute on function bprea_private.valid_calendar(jsonb) to authenticated;
create trigger calendar_preferences_guard before insert or update on public.calendar_preferences
  for each row execute function bprea_private.guard_personal_mutation();

create policy calendar_select_own on public.calendar_preferences for select to authenticated
  using (user_id = (select auth.uid()));
create policy calendar_insert_own on public.calendar_preferences for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy calendar_update_own on public.calendar_preferences for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- Match the existing personal RPCs: invoker, owner-only RLS, protected columns
-- and a revision guard even for direct writes. The row lock serializes saves.
create function public.personal_save_calendar(p_user_id uuid, p_preferences jsonb,
  p_operation_id uuid, p_expected_revision bigint)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  actor uuid := auth.uid();
  saved public.calendar_preferences;
begin
  if actor is null or actor is distinct from p_user_id then
    raise exception using errcode = '42501', message = 'calendar_owner_required';
  end if;
  if p_operation_id is null or p_expected_revision is null
    or p_expected_revision not between 0 and 9007199254740990 then
    raise exception using errcode = '23514', message = 'calendar_invalid';
  end if;

  if p_expected_revision = 0 then
    insert into public.calendar_preferences (preferences, operation_id, base_revision)
      values (p_preferences, p_operation_id, p_expected_revision)
      on conflict (user_id) do nothing returning * into saved;
    if found then return jsonb_build_object('status','saved','row',to_jsonb(saved)); end if;
  end if;

  select * into saved from public.calendar_preferences where user_id = actor for update;
  if found then
    if saved.operation_id = p_operation_id and saved.revision = p_expected_revision + 1
      and saved.preferences = p_preferences then
      return jsonb_build_object('status','saved','row',to_jsonb(saved));
    end if;
    if saved.revision = p_expected_revision and saved.operation_id <> p_operation_id then
      update public.calendar_preferences set preferences = p_preferences, operation_id = p_operation_id,
        base_revision = p_expected_revision
        where user_id = actor returning * into saved;
      return jsonb_build_object('status','saved','row',to_jsonb(saved));
    end if;
    return jsonb_build_object('status','conflict','row',to_jsonb(saved));
  end if;
  return jsonb_build_object('status','conflict','row',null);
end $$;

revoke all on function public.personal_save_calendar(uuid,jsonb,uuid,bigint) from public, anon, authenticated, service_role;
grant execute on function public.personal_save_calendar(uuid,jsonb,uuid,bigint) to authenticated;
comment on table public.calendar_preferences is 'Événements, imports et personnalisations du calendrier appartenant à un compte.';
