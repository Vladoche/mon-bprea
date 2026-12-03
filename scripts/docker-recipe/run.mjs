import { spawn, execFileSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { lstat, mkdir, mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runAuthRecipe } from './supabase.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const profiles = { frontend: ['frontend'], navigateur: ['navigateur'], auth: ['auth'],
  etendue: ['frontend', 'navigateur', 'auth'] };
const tools = ['package.json', 'package-lock.json', 'scripts/docker-recipe/Dockerfile'];
const allowedRoot = /^(?:assets|documents|scripts|supabase|tests|tools\/mon-bprea-admin|docs\/rgpd|\.github\/workflows)\//;
const git = args => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trimEnd();
const isPrivate = path => path.split('/').some(part =>
  /^\.env|\.(?:local|secret|prod|production)\.|\.(?:pem|key|bak|pfx)$|^\.(?:branches|temp)$/i.test(part));

function safeSources(paths) {
  return paths.filter(path => (/^[^/]+\.html$/.test(path) || tools.includes(path) || path === 'docs/TESTS.md'
    || allowedRoot.test(path)) && !isPrivate(path));
}

async function snapshot(destination) {
  const hash = createHash('sha256');
  let count = 0;
  const paths = [...new Set(git(['ls-files', '-z']).split('\0'))].sort();
  for (const path of safeSources(paths)) {
    const source = join(root, path);
    const file = await lstat(source).catch(error => { if (error.code !== 'ENOENT') throw error; });
    if (!file) continue;
    const physical = await realpath(source);
    const logical = relative(root, physical).split(sep).join('/');
    if (!file.isFile() || logical !== path) throw new Error(`Source hors du snapshot régulier : ${path}`);
    const content = await readFile(source);
    if (path === 'assets/auth-config.json') {
      const auth = JSON.parse(content);
      if (auth.enabled !== false || auth.environment !== 'development' || auth.url || auth.publishableKey || auth.siteUrl) {
        throw new Error('La configuration Auth de recette doit être locale et désactivée.');
      }
    }
    hash.update(`${path}\0${content.length}\0`).update(content);
    const target = join(destination, path);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, content);
    count++;
  }
  return { sha: git(['rev-parse', 'HEAD']), tree: git(['rev-parse', 'HEAD^{tree}']),
    dirty: Boolean(git(['status', '--porcelain', '--untracked-files=no'])), snapshotSha256: hash.digest('hex'), files: count };
}

async function counts(file, kind) {
  const result = await readFile(file, 'utf8').then(JSON.parse).catch(() => null);
  if (!result) return { passed: null, failed: null, skipped: null };
  if (kind === 'vitest') return { passed: result.numPassedTests, failed: result.numFailedTests,
    skipped: result.numPendingTests + (result.numTodoTests ?? 0) };
  const failureLocations = [];
  function collect(suite) {
    for (const spec of suite.specs ?? []) {
      if (!spec.ok) failureLocations.push(`${spec.file}:${spec.line}`);
    }
    for (const child of suite.suites ?? []) collect(child);
  }
  for (const suite of result.suites) collect(suite);
  return { passed: result.stats.expected, failed: result.stats.unexpected + result.stats.flaky,
    skipped: result.stats.skipped, failureLocations };
}

async function main(args) {
  const profile = args.shift();
  if (profile === '--help') {
    console.log('npm run recipe:docker -- frontend|navigateur|auth|etendue [-- chemin-de-test]');
    return;
  }
  if (!Object.hasOwn(profiles, profile) || (args.length && (args.shift() !== '--'
    || !args.length || args.some(path => path.startsWith('-')) || !['frontend', 'navigateur'].includes(profile)))) {
    throw new Error('Profil ou ciblage invalide. Voir npm run recipe:docker -- --help.');
  }
  if (!process.versions.node.startsWith('24.')) throw new Error('Node.js 24 LTS est requis.');
  const start = Date.now();
  const temporary = join(root, '.tmp');
  await mkdir(temporary, { recursive: true });
  if (await realpath(temporary) !== resolve(temporary)) throw new Error('Dossier .tmp redirigé.');
  const output = await mkdtemp(join(temporary, 'docker-recipe-'));
  const stage = await mkdtemp(join(tmpdir(), 'bprea-recipe-'));
  const src = join(stage, 'src');
  const reports = [];
  const running = new Map();
  let interrupted;
  let failure;

  function launch(program, parameters, { cwd = src, env = process.env, logfile, raw = false, detached = false } = {}) {
    const child = spawn(program, parameters, { cwd, env, windowsHide: true,
      detached: detached && process.platform !== 'win32', stdio: ['ignore', 'pipe', 'pipe'] });
    running.set(child, detached);
    const stdout = [];
    const stderr = [];
    const log = logfile && createWriteStream(join(output, logfile), { mode: 0o600 });
    for (const [stream, chunks] of [[child.stdout, stdout], [child.stderr, stderr]]) stream.on('data', chunk => {
      if (raw) chunks.push(chunk);
      if (log) log.write(chunk);
    });
    const result = new Promise(resolve => {
      let error;
      child.once('error', value => { error = value; });
      child.once('close', async code => {
        running.delete(child);
        if (log) await new Promise(resolve => log.end(resolve));
        resolve({ code: code ?? 1, output: Buffer.concat(stdout).toString('utf8'),
          diagnostic: Buffer.concat(stderr).toString('utf8'), error });
      });
    });
    return { child, result };
  }

  function stop(child) {
    if (!child.pid || !running.has(child)) return;
    try {
      if (process.platform === 'win32') execFileSync('taskkill.exe', ['/pid', String(child.pid), '/t', '/f'], { stdio: 'ignore' });
      else if (running.get(child)) process.kill(-child.pid, 'SIGTERM');
      else child.kill();
    } catch { child.kill(); }
  }

  const onSignal = signal => {
    interrupted = signal;
    for (const child of running.keys()) stop(child);
  };
  process.on('SIGINT', onSignal);
  process.on('SIGTERM', onSignal);
  const command = async (label, program, parameters, options = {}) => {
    const begin = Date.now();
    const result = await launch(program, parameters, options).result;
    reports.push({ suite: label, code: result.code, durationMs: Date.now() - begin, log: options.logfile });
    if (result.code !== 0 || (interrupted && !options.cleanup)) {
      const tail = result.diagnostic || result.output;
      const diagnostic = tail && !options.sensitive ? ` ${tail.trim().slice(-600)}` : '';
      throw Object.assign(new Error(`${label} : code ${result.code}.${diagnostic}${result.error ? ` ${result.error.message}` : ''}`),
        { exitCode: result.code || 1 });
    }
    return result.output;
  };

  const docker = (label, params, options = {}) => command(label, 'docker', params, { cwd: root, ...options });
  const report = { profile, controlsReused: [], controlsMissing: [], environment: { node: process.version }, suites: reports };
  try {
    report.git = await snapshot(src);
    const contextEndpoint = process.env.DOCKER_CONTEXT || !process.env.DOCKER_HOST
      ? (await docker('Contexte Docker actif', ['context', 'inspect', '--format', '{{(index .Endpoints "docker").Host}}'], { raw: true })).trim()
      : process.env.DOCKER_HOST;
    if (!/^(?:unix|npipe):\/\//.test(contextEndpoint)) throw new Error('La recette requiert un moteur Docker sur cette machine.');
    report.environment.docker = (await docker('Accès au moteur Docker', ['version', '--format', '{{.Server.Version}}'], { raw: true })).trim();
    const lock = JSON.parse(await readFile(join(src, 'package-lock.json'), 'utf8'));
    report.environment.vitest = lock.packages['node_modules/vitest'].version;
    report.environment.playwright = lock.packages['node_modules/@playwright/test'].version;
    const context = join(stage, 'image');
    await mkdir(context);
    const imageHash = createHash('sha256');
    for (const path of tools) {
      const content = await readFile(join(src, path));
      imageHash.update(content);
      await writeFile(join(context, path.split('/').at(-1)), content);
    }
    const tag = imageHash.digest('hex').slice(0, 20);
    for (const suite of profiles[profile]) {
      if (suite === 'auth') {
        try { await runAuthRecipe({ src, stage, output, report, command, launch, stop }); }
        finally {
          const entry = reports.findLast(entry => entry.suite === suite);
          if (entry) Object.assign(entry, { browserCounts: await counts(join(output, 'auth-chromium.json'), 'playwright'),
            detail: 'auth-chromium.json', checks: (await readFile(join(output, 'auth-tests.log'), 'utf8').catch(() => ''))
              .split(/\r?\n/).filter(line => /^\d+ groupes /.test(line)) });
        }
        continue;
      }
      const target = suite === 'frontend' ? 'frontend' : 'browser';
      const image = `mon-bprea-recette-${target}:${tag}`;
      const existing = await launch('docker', ['image', 'inspect', image], { cwd: root }).result;
      if (existing.code === 0) report.controlsReused.push({ image });
      else await docker(`Construction ${target}`, ['build', '--target', target, '-t', image, context], { logfile: `build-${target}.log` });
      const name = `bprea-recipe-${randomUUID()}`;
      const mount = (source, destination, readonly = false) =>
        `type=bind,source=${source},target=${destination}${readonly ? ',readonly' : ''}`;
      const filename = `${suite}.json`;
      const test = suite === 'frontend' ? ['node', 'node_modules/vitest/vitest.mjs', 'run',
        '--config', 'tests/vitest.config.js', '--reporter=json', `--outputFile=/recipe-output/${filename}`]
        : ['node', 'node_modules/playwright/cli.js', 'test', '--config', 'tests/playwright.config.js', '--reporter=json,html'];
      try {
        await docker(suite, ['run', '--rm', '--name', name, '--init', '--network', 'none', '--shm-size', '512m',
          '--mount', mount(src, '/recipe-src', true), '--mount', mount(output, '/recipe-output'),
          '-e', `PLAYWRIGHT_JSON_OUTPUT_NAME=/recipe-output/${filename}`, '-e',
          'PLAYWRIGHT_HTML_OUTPUT_DIR=/recipe-output/playwright-report', image, ...test, ...args], { logfile: `${suite}.log` });
      } finally {
        const entry = reports.findLast(entry => entry.suite === suite);
        if (entry) Object.assign(entry, { counts: await counts(join(output, filename), suite === 'frontend' ? 'vitest' : 'playwright'), detail: filename });
        if (entry?.code || interrupted) {
          const exists = await launch('docker', ['container', 'inspect', name], { cwd: root }).result;
          if (exists.code === 0) await docker('Arrêt du conteneur de recette', ['rm', '-f', name], { cleanup: true });
        }
      }
    }
  } catch (error) {
    failure = error;
  } finally {
    process.off('SIGINT', onSignal);
    process.off('SIGTERM', onSignal);
    try { await rm(stage, { recursive: true, force: true, maxRetries: 3 }); }
    catch (error) { failure ??= error; }
    report.controlsMissing = profiles[profile].filter(suite => !reports.some(entry => entry.suite === suite && entry.code === 0));
    report.exitCode = interrupted ? (interrupted === 'SIGINT' ? 130 : 143) : failure?.exitCode ?? Number(Boolean(failure));
    report.verdict = report.exitCode ? 'incomplete' : 'local';
    report.durationMs = Date.now() - start;
    if (failure) report.diagnostic = failure.message;
    report.detail = relative(root, join(output, 'summary.json'));
    await writeFile(join(output, 'summary.json'), `${JSON.stringify(report, null, 2)}\n`);
    console.log(JSON.stringify(report));
    process.exitCode = report.exitCode;
  }
}

main(process.argv.slice(2)).catch(error => { console.error(error.message); process.exitCode = 1; });
