import assert from 'node:assert/strict';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { gzipSync, gunzipSync } from 'node:zlib';
import { digest, METADATA, RESOURCE } from '../../src/mta/api.mjs';

export const mtaRange = '2025-01-05_2026-11-07';
export const mtaOutput = 'data/processed/mta/' + mtaRange;
const format = 'infovizards-mta-socrata-replay-v1';
const limit = 32 * 1024 * 1024;
const cachePath = (revision, url) => path.join('.cache/mta/api', String(revision), digest(url) + '.json');

function describe(record, request) {
  const { url, sha256, retrieved_at, bytes, etag, body } = record;
  assert.deepEqual({ url, sha256, retrieved_at, bytes, etag }, {
    url: request.url, sha256: request.sha256, retrieved_at: request.retrieved_at,
    bytes: request.bytes, etag: request.etag
  }, 'Cached response provenance differs from the frozen M3 manifest');
  assert.equal(Buffer.byteLength(body), bytes, url);
  assert.equal(digest(body), sha256, url);

  const parsed = JSON.parse(body);
  if (url === METADATA) return { kind: 'dataset_metadata', rows: null };
  assert.ok(url.startsWith(RESOURCE + '?') && Array.isArray(parsed), 'Unexpected response endpoint or shape');
  const group = new URL(url).searchParams.get('$group');
  const select = new URL(url).searchParams.get('$select');
  const kind = !select ? 'raw_observation_sample'
    : group?.startsWith('toll_date,detection_group') ? 'daily_crossing_class_aggregate'
    : group?.startsWith('toll_date,hour_of_day') ? 'hourly_aggregate'
    : group === 'toll_date' ? 'daily_control_aggregate'
    : 'source_query_control';
  return { kind, rows: parsed.length };
}

async function frozenManifest(root) {
  return JSON.parse(await readFile(path.join(root, mtaOutput, 'manifest.json'), 'utf8'));
}

async function collect(root, manifest) {
  const requests = new Map(manifest.requests.map(request => [request.url, request]));
  return Promise.all([...requests.values()].map(async request => {
    const file = cachePath(manifest.source_revision, request.url);
    const original = await readFile(path.join(root, file), 'utf8');
    return { ...describe(JSON.parse(original), request), cache_sha256: digest(original), original };
  }));
}

export async function prepareMtaReplay(root, workspace, archive) {
  const manifest = await frozenManifest(root);
  let responses;
  if (archive) {
    if ((await stat(archive)).size > limit) throw new Error('MTA snapshot exceeds compressed size limit');
    const snapshot = JSON.parse(gunzipSync(await readFile(archive), { maxOutputLength: limit }));
    assert.equal(snapshot.format, format, 'Unsupported MTA snapshot format');
    assert.ok(isDeepStrictEqual(snapshot.frozen_run, manifest), 'Snapshot belongs to a different frozen MTA run');
    assert.ok(Array.isArray(snapshot.responses), 'Missing snapshot responses');
    responses = snapshot.responses;
  } else {
    responses = await collect(root, manifest);
  }

  const requests = new Map(manifest.requests.map(request => [request.url, request]));
  assert.equal(responses.length, requests.size, 'Snapshot response count differs from the frozen manifest');
  const checked = responses.map(entry => {
    assert.equal(digest(entry.original), entry.cache_sha256, 'Snapshot cache-record checksum mismatch');
    const record = JSON.parse(entry.original);
    const request = requests.get(record.url);
    assert.ok(request, 'Unexpected or duplicate snapshot URL');
    requests.delete(record.url);
    assert.deepEqual(describe(record, request), { kind: entry.kind, rows: entry.rows });
    return { file: cachePath(manifest.source_revision, record.url), body: entry.original };
  });
  const cache = path.join(workspace, '.cache/mta/api', String(manifest.source_revision));
  const run = path.join(workspace, '.cache/mta/runs', mtaRange);
  await Promise.all([mkdir(cache, { recursive: true }), mkdir(run, { recursive: true })]);
  await Promise.all(checked.map(entry => writeFile(path.join(workspace, entry.file), entry.body)));
  await writeFile(path.join(run, 'run.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log(`Verified ${checked.length} cached MTA responses against frozen revision ${manifest.source_revision}.`);
}

async function pack(root) {
  const manifest = await frozenManifest(root);
  const responses = await collect(root, manifest);
  const snapshot = {
    format,
    description: 'Exact cached MTA Socrata responses for the frozen M3 run. Aggregates and query controls cover the study window. The two raw observation responses are limited validation samples.',
    frozen_run: manifest,
    responses
  };
  const zip = gzipSync(JSON.stringify(snapshot), { level: 9 });
  const dir = path.join(root, '.cache/snapshots');
  const filename = `mta-t6yz-b64h-r${manifest.source_revision}.json.gz`;
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, filename), zip);
  await writeFile(path.join(dir, filename + '.sha256'), `${digest(zip)}  ${filename}\n`);
  console.log(`Snapshot: ${path.join(dir, filename)} (${zip.byteLength} bytes, ${responses.length} responses)\nSHA-256: ${digest(zip)}`);
}

if (path.resolve(process.argv[1] ?? '') === fileURLToPath(import.meta.url)) {
  try {
    if (process.argv.length !== 2) throw new Error('Usage: npm run snapshot:mta');
    await pack(fileURLToPath(new URL('../../', import.meta.url)));
  } catch (error) {
    console.error(`MTA snapshot failed: ${error.message}\nUse the original full-window query cache and frozen MTA manifest.`);
    process.exitCode = 1;
  }
}
