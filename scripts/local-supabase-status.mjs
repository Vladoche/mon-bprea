import assert from 'node:assert/strict';

export function getLocalSupabaseStatus(values) {
  const { PUBLISHABLE_KEY: publishable, SECRET_KEY: admin, API_URL: api } = values;
  const mail = values.MAILPIT_URL || values.INBUCKET_URL;
  assert.match(publishable || '', /^sb_publishable_[A-Za-z0-9_-]+$/);
  assert.match(admin || '', /^sb_secret_[A-Za-z0-9_-]+$/);
  assert.ok(['http://127.0.0.1:54321', 'http://127.0.0.1:54321/'].includes(api));
  assert.ok(['http://127.0.0.1:54324', 'http://127.0.0.1:54324/'].includes(mail));
  return {
    SUPABASE_TEST_CONFIRM_LOCAL: 'mon-bprea-lot6-1-local',
    SUPABASE_TEST_URL: api,
    SUPABASE_TEST_MAIL_URL: mail,
    SUPABASE_TEST_PUBLISHABLE_KEY: publishable,
    SUPABASE_TEST_ADMIN_KEY: admin,
  };
}
