import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { access, cp, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { gzipSync } from 'node:zlib';
import { digest, RESOURCE } from '../src/mta/api.mjs';
import { mtaOutput, prepareMtaReplay } from '../scripts/preprocess/mta-snapshot.mjs';

const script = 'scripts/preprocess/process-all.mjs';

test('preprocessing plan preserves stage order and scopes an individual replay', () => {
  const full = spawnSync(process.execPath, [script, '--plan'], { encoding: 'utf8' });
  assert.equal(full.status, 0, full.stderr);
  assert.match(full.stdout, /1\. geography[^\n]+\n\s+2\. mta[^\n]+\n\s+3\. tlc[^\n]+\n\s+4\. citibike/);
  assert.match(full.stdout, /acquire missing inputs/);
  assert.doesNotMatch(full.stdout, /Build workspace:/);

  const one = spawnSync(process.execPath, [script, '--plan', '--stage', 'mta', '--mta-snapshot', 'fixture.gz'], { encoding: 'utf8' });
  assert.equal(one.status, 0, one.stderr);
  assert.match(one.stdout, /1\. mta/);
  assert.doesNotMatch(one.stdout, /\. tlc/);

  const invalid = spawnSync(process.execPath, [script, '--stage', 'tlc', '--mta-snapshot', 'fixture.gz'], { encoding: 'utf8' });
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /FAILED \[arguments\].*needs a filename and an MTA rebuild/);
});

test('TLC orchestration prepares missing inputs, reuses validated aggregates, and reports actionable failures (SYNTHETIC)', async t => {
  await mkdir('.cache/preprocessing', { recursive: true });
  const fixture = path.resolve(await mkdtemp('.cache/preprocessing/synthetic-workflow-'));
  t.after(() => rm(fixture, { recursive: true, force: true }));
  const put = async (file, contents) => {
    await mkdir(path.dirname(path.join(fixture, file)), { recursive: true });
    await writeFile(path.join(fixture, file), contents);
  };
  for (const file of [script, 'scripts/preprocess/mta-snapshot.mjs', 'src/tlc/methods.mjs', 'src/mta/api.mjs']) {
    await mkdir(path.join(fixture, path.dirname(file)), { recursive: true });
    await cp(file, path.join(fixture, file));
  }
  await symlink(path.resolve('node_modules'), path.join(fixture, 'node_modules'), 'dir');
  await put('package.json', '{"type":"module","dependencies":{}}');
  await put('data/source/geography/source.txt', 'SYNTHETIC workflow fixture');
  await put('data/geo/v1/geography.txt', 'SYNTHETIC workflow fixture');
  const frozen = 'data/processed/tlc';
  await put(frozen + '/release-manifest.json', '{"files":[{"path":"q1.json"}]}');
  await put(frozen + '/q1.json', '[{"run_id":"frozen","value":"SYNTHETIC"}]');
  await put('scripts/preprocess/setup-duckdb.mjs', `
    import assert from 'node:assert/strict';
    import { mkdir } from 'node:fs/promises';
    assert.deepEqual(process.argv.slice(2), ['httpfs']);
    await mkdir('.cache/tlc/extensions', { recursive: true });
    console.log('Downloading SYNTHETIC httpfs fixture.');
  `);
  await put('scripts/tlc/prepare-sources.mjs', `
    import assert from 'node:assert/strict';
    import { stat, mkdir, writeFile } from 'node:fs/promises';
    import { sourceTasks } from '../../src/tlc/methods.mjs';
    await stat('.cache/tlc/extensions');
    assert.deepEqual(process.argv.slice(2), ['--all']);
    if (process.env.SYNTHETIC_BLOCKED_SOURCE) throw new Error('TLC input fhvhv 2026-03: SYNTHETIC HTTP 403');
    for (const {service, month} of sourceTasks()) {
      const base = '.cache/tlc/' + service + '_' + month;
      await mkdir(base, { recursive: true });
      await writeFile(base + '/normalized.parquet', 'SYNTHETIC input');
      await writeFile(base + '/source.json', '{}');
    }
  `);
  await put('scripts/tlc/process.mjs', `
    import assert from 'node:assert/strict';
    import { readFile, stat, mkdir, writeFile } from 'node:fs/promises';
    const args = process.argv.slice(2);
    assert.deepEqual(args.slice(0, 2), ['--all', '--offline']);
    assert.equal(await readFile('.cache/tlc/yellow_2024-02/normalized.parquet', 'utf8'), 'SYNTHETIC input');
    if (args.includes('--resume-from')) {
      assert.ok((await stat(args.at(-1) + '/sources')).isDirectory());
      console.log('Reused validated stage SYNTHETIC aggregate.');
    }
    const out = 'data/processed/tlc';
    assert.ok((await stat('data/processed')).isDirectory());
    await mkdir(out + '/sources', { recursive: true });
    await writeFile(out + '/q1.json', '[{"run_id":"rebuilt","value":"SYNTHETIC"}]');
    await writeFile(out + '/manifest.json', '{}');
  `);
  await put('scripts/validate/tlc-outputs.mjs', `
    import { writeFile } from 'node:fs/promises';
    await writeFile('data/processed/tlc/validation.json', '{"status":"passed"}');
  `);
  const run = (args = [], env = {}) => spawnSync(process.execPath, [script, '--stage', 'tlc', ...args], {
    cwd: fixture, encoding: 'utf8', env: { ...process.env, ...env }, timeout: 15000
  });

  const offline = run(['--offline']);
  assert.equal(offline.status, 1);
  assert.match(offline.stderr, /FAILED \[tlc\].*Missing cached TLC source yellow 2024-02/);
  assert.doesNotMatch(offline.stdout, /setup-duckdb/);

  const blocked = run([], { SYNTHETIC_BLOCKED_SOURCE: '1' });
  assert.equal(blocked.status, 1);
  assert.match(blocked.stderr, /TLC input fhvhv 2026-03: SYNTHETIC HTTP 403/);
  assert.match(blocked.stderr, /--local-march-2026 FILE/);

  const first = run();
  assert.equal(first.status, 0, first.stderr);
  assert.match(first.stdout, /Acquiring 24 missing TLC inputs/);
  assert.match(first.stdout, /Downloading SYNTHETIC httpfs fixture/);
  assert.match(first.stdout, /Frozen comparison: 1\/1 matched/);

  const rerun = run(['--offline']);
  assert.equal(rerun.status, 0, rerun.stderr);
  assert.match(rerun.stdout, /Reusing 24\/24 prepared TLC inputs/);
  assert.match(rerun.stdout, /Reused validated stage SYNTHETIC aggregate/);
  assert.doesNotMatch(rerun.stdout, /setup-duckdb|prepare-sources/);
  assert.equal(await readFile(path.join(fixture, frozen, 'q1.json'), 'utf8'), '[{"run_id":"frozen","value":"SYNTHETIC"}]');
});

test('Citi Bike archive acquisition verifies, isolates and reuses downloads (SYNTHETIC)', {
  skip: !existsSync('/usr/bin/unzip') && 'ZIP extraction requires /usr/bin/unzip'
}, async t => {
  await mkdir('.cache/preprocessing', { recursive: true });
  const fixture = path.resolve(await mkdtemp('.cache/preprocessing/synthetic-bike-'));
  t.after(() => rm(fixture, { recursive: true, force: true }));
  const archive = Buffer.from('UEsDBBQAAAAAAAAAIQDu/3JOEgAAABIAAAALAAAAZml4dHVyZS5jc3ZmaXh0dXJlClNZTlRIRVRJQwpQSwECFAMUAAAAAAAAACEA7v9yThIAAAASAAAACwAAAAAAAAAAAAAAgAEAAAAAZml4dHVyZS5jc3ZQSwUGAAAAAAEAAQA5AAAAOwAAAAAA', 'base64');
  const preload = path.join(fixture, 'fetch-fixture.mjs');
  await writeFile(preload, `
    globalThis.fetch = async url => {
      if (process.env.SYNTHETIC_OFFLINE) throw new Error('Unexpected network request');
      const expected = [2024, 2025, 2026].map(year => 'https://s3.amazonaws.com/tripdata/' + year + '05-citibike-tripdata.zip');
      if (!expected.includes(url)) throw new Error(url);
      return new Response(Buffer.from(${JSON.stringify(archive.toString('base64'))}, 'base64'));
    };
  `);
  const run = (output, args = [], env = {}) => spawnSync(process.execPath,
    ['--import', preload, path.resolve('scripts/citibike/download.mjs'), '--archive-dir', path.join(fixture, 'archives'), ...args],
    { cwd: output, env: { ...process.env, ...env }, encoding: 'utf8', timeout: 15000 });
  const prepare = async (name, checksum = digest(archive)) => {
    const dir = path.join(fixture, name);
    const cache = path.join(dir, '.cache/citibike');
    await mkdir(cache, { recursive: true });
    for (const year of [2024, 2025, 2026]) {
      await writeFile(path.join(cache, `${year}-manifest.json`), JSON.stringify({ bytes: archive.length, sha256: checksum }));
    }
    return dir;
  };

  const wrong = run(await prepare('wrong', '0'.repeat(64)));
  assert.equal(wrong.status, 1, wrong.stderr);
  assert.match(wrong.stderr, /Archive differs from the expected checksum or size/);
  await assert.rejects(access(path.join(fixture, 'archives/202405.zip')), { code: 'ENOENT' });

  const first = run(await prepare('first'));
  assert.equal(first.status, 0, first.stderr);
  assert.match(first.stdout, /Downloading Citi Bike May 2026 archive/);

  const next = await prepare('next');
  const second = run(next, ['--offline'], { SYNTHETIC_OFFLINE: '1' });
  assert.equal(second.status, 0, second.stderr);
  assert.match(second.stdout, /Reusing Citi Bike May 2026 archive/);
  assert.equal(await readFile(path.join(next, '.cache/citibike/2026/fixture.csv'), 'utf8'), 'fixture\nSYNTHETIC\n');
});

test('MTA replay gates a SYNTHETIC snapshot on pinned checksums before writing', async t => {
  await mkdir('.cache/preprocessing', { recursive: true });
  const root = await mkdtemp('.cache/preprocessing/synthetic-snapshot-test-');
  t.after(() => rm(root, { recursive: true, force: true }));

  const url = RESOURCE + '?%24limit=1';
  const body = '[{"fixture":"SYNTHETIC software test, not a source observation"}]';
  const request = { url, sha256: digest(body), bytes: Buffer.byteLength(body), retrieved_at: '2025-01-01', etag: null };
  const manifest = { source_revision: 1, requests: [request] };
  const target = path.join(root, mtaOutput);
  await mkdir(target, { recursive: true });
  await writeFile(path.join(target, 'manifest.json'), JSON.stringify(manifest));

  const original = JSON.stringify({ ...request, body });
  const replay = path.join(root, 'snapshot.gz');
  const compressed = text => gzipSync(JSON.stringify({
    format: 'infovizards-mta-socrata-replay-v1', frozen_run: manifest,
    responses: [{ kind: 'raw_observation_sample', rows: 1, cache_sha256: digest(text), original: text }]
  }));
  await writeFile(replay, compressed(original.replace('SYNTHETIC', 'TAMPERED!')));
  const workspace = path.join(root, 'replay');
  await assert.rejects(prepareMtaReplay(root, workspace, replay), { code: 'ERR_ASSERTION' });
  await assert.rejects(access(workspace), { code: 'ENOENT' });

  await writeFile(replay, compressed(original));
  await prepareMtaReplay(root, workspace, replay);
  await access(path.join(workspace, '.cache/mta/api/1', digest(url) + '.json'));
});
