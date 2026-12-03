// Exclusivement le runner GitHub Actions éphémère. Ne publie aucun statut brut.
import assert from 'node:assert/strict';
import { readFile, appendFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getLocalSupabaseStatus } from './local-supabase-status.mjs';

try {
  assert.equal(process.env.GITHUB_ACTIONS, 'true');
  assert.ok(process.env.RUNNER_TEMP && process.env.GITHUB_ENV);
  const values = JSON.parse(await readFile(join(process.env.RUNNER_TEMP, 'supabase-status.json'), 'utf8'));
  const environment = getLocalSupabaseStatus(values);
  for (const value of Object.values(values)) {
    if (typeof value !== 'string' || !value) continue;
    assert.ok(!/[\r\n]/.test(value));
    // Les workflow commands add-mask sont interprétées par le runner et leur
    // charge utile n’est pas affichée dans les journaux utilisateur.
    console.log(`::add-mask::${value.replaceAll('%', '%25')}`);
  }
  const serialized = Object.entries(environment).map(([name, value]) => {
    assert.equal(typeof value, 'string');
    assert.ok(!/[\r\n]/.test(value));
    return `${name}=${value}\n`;
  }).join('');
  await appendFile(process.env.GITHUB_ENV, serialized);
  console.log('Configuration locale de test chargée ; aucune clé distante utilisée.');
} catch {
  console.error('Impossible de charger la configuration CI locale Supabase ; aucune valeur sensible publiée.');
  process.exitCode = 1;
}
