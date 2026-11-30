import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { access, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { gzipSync } from 'node:zlib';
import { digest, RESOURCE } from '../src/mta/api.mjs';
import { mtaOutput, prepareMtaReplay } from '../scripts/preprocess/mta-snapshot.mjs';

const script = 'scripts/preprocess/process-all.mjs';

test('preprocessing plan preserves stage order and scopes an individual replay', () => {
  const full = spawnSync(process.execPath, [script, '--plan', '--rebuild'], { encoding: 'utf8' });
  assert.equal(full.status, 0, full.stderr);
  assert.match(full.stdout, /1\. geography[^\n]+\n\s+2\. mta[^\n]+\n\s+3\. tlc[^\n]+\n\s+4\. citibike/);
  assert.doesNotMatch(full.stdout, /Build workspace:/);

  const one = spawnSync(process.execPath, [script, '--plan', '--stage', 'mta', '--mta-snapshot', 'fixture.gz'], { encoding: 'utf8' });
  assert.equal(one.status, 0, one.stderr);
  assert.match(one.stdout, /1\. mta/);
  assert.doesNotMatch(one.stdout, /\. tlc/);

  const invalid = spawnSync(process.execPath, [script, '--stage', 'tlc', '--mta-snapshot', 'fixture.gz'], { encoding: 'utf8' });
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /FAILED \[arguments\].*needs a filename and an MTA rebuild/);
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
