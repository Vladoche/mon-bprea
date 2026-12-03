import { randomUUID } from 'node:crypto';
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getLocalSupabaseStatus } from '../local-supabase-status.mjs';

const version = '2.121.0';
const originalId = 'project_id = "mon-bprea-lot6-1-local"';

export async function runAuthRecipe({ src, stage, output, report, command, launch, stop }) {
  const npm = process.env.npm_execpath;
  if (!npm) throw new Error('Démarrer la recette Auth avec npm run recipe:docker.');
  const baseEnv = Object.fromEntries(Object.entries(process.env).filter(([key]) =>
    /^(?:PATH|PATHEXT|SYSTEMROOT|WINDIR|COMSPEC|HOME|USERPROFILE|APPDATA|LOCALAPPDATA|TEMP|TMP|TMPDIR|DOCKER_CONTEXT|DOCKER_HOST|DOCKER_CONFIG|PYTHON)$/i.test(key)));
  const node = (label, args, opts) => command(label, process.execPath, args, { env: baseEnv, ...opts });
  await node('Dépendances verrouillées du pilote local', [npm, 'ci'], { logfile: 'auth-npm.log' });
  const stack = join(stage, 'stack');
  await mkdir(stack);
  await cp(join(src, 'supabase'), join(stack, 'supabase'), { recursive: true });
  const config = join(stack, 'supabase', 'config.toml');
  const content = await readFile(config, 'utf8');
  if (!content.includes(originalId)) throw new Error('Configuration dédiée Supabase introuvable.');
  const project = `mon-bprea-recette-${randomUUID().replaceAll('-', '').slice(0, 16)}`;
  await writeFile(config, content.replace(originalId, `project_id = "${project}"`));
  report.environment.supabase = { cli: version, project, driver: 'Node natif, services Docker dédiés' };
  const cli = [npm, 'exec', '--yes', `--package=supabase@${version}`, '--', 'supabase'];
  const supabase = (label, args, opts) => node(label, [...cli, ...args], { cwd: stack, ...opts });
  let functions;
  let failure;
  try {
    // Unique project ID and original fixed loopback ports. Docker rejects a port
    // collision; the cleanup always targets this invocation's project only.
    await supabase('Démarrage Supabase dédié', ['start'], { sensitive: true });
    const raw = await supabase('Disponibilité Supabase dédiée', ['status', '--output', 'json'], { raw: true, sensitive: true });
    let local;
    try { local = getLocalSupabaseStatus(JSON.parse(raw)); }
    catch { throw new Error('Statut Supabase local invalide.'); }
    const env = { ...baseEnv, ...local, SUPABASE_TEST_DOCKER_PROJECT: project,
      CI: '1', PYTHON: process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3'),
      BPREA_RECIPE_REPORTS: output };
    await supabase('pgTAP', ['test', 'db'], { logfile: 'auth-pgtap.log' });
    await node('Configuration locale de la clôture', ['scripts/prepare-closure-local.mjs'], { env });
    functions = launch(process.execPath, [...cli, 'functions', 'serve', '--env-file', join(src, '.env.closure-test.local')],
      { cwd: stack, env: baseEnv, detached: true });
    await node('Disponibilité de la clôture locale', ['scripts/wait-closure-local.mjs'], { env, logfile: 'auth-edge-ready.log' });
    await node('auth', ['scripts/test-supabase-ci.mjs'], { env, logfile: 'auth-tests.log' });
  } catch (error) {
    failure = error;
  } finally {
    if (functions) {
      stop(functions.child);
      await functions.result;
    }
    try { await supabase('Arrêt Supabase dédié', ['stop', '--project-id', project, '--no-backup'], { cleanup: true, sensitive: true }); }
    catch (error) {
      report.cleanupError = error.message;
      failure ??= error;
    }
  }
  if (failure) throw failure;
}
