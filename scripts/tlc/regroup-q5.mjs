import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { csvFormat } from 'd3';
import { q5GeographyStatus } from '../../src/tlc/geography.mjs';
import { regroupQ5 } from '../../src/tlc/outputs.mjs';
import { hashFile, save } from '../../src/tlc/source.mjs';

const root = new URL('../../', import.meta.url);
const readJson = async file => JSON.parse(await readFile(new URL(file, root), 'utf8'));
const input = 'data/processed/tlc/q4_tlc_zone_change.json';
const reviewFile = 'data/geo/v1/q5-boundary-review.json';
const [release, zoneRows, zones, review] = await Promise.all([
  readJson('data/processed/tlc/release-manifest.json'),
  readJson(input),
  readJson('data/geo/v1/zone-groups.json'),
  readJson(reviewFile)
]);
const inputHash = await hashFile(new URL(input, root));
const recorded = release.files.find(file => file.path === path.basename(input));
assert.equal(inputHash, recorded.sha256, 'Frozen Q4 input SHA-256 differs from the release manifest');
assert.equal(zoneRows.length, recorded.rows, 'Frozen Q4 input row count differs from the release manifest');

const ledger = q5GeographyStatus(zones, review);
const rows = regroupQ5(zoneRows, ledger);
const cache = path.resolve('.cache/q5-boundary');
await mkdir(cache, { recursive: true });
const dir = await mkdtemp(path.join(cache, 'build-'));
const groupedJson = path.join(dir, 'q5_tlc_zone_group.json');
const groupedCsv = path.join(dir, 'q5_tlc_zone_group.csv');
const geography = path.join(dir, 'geography-status.json');
await Promise.all([
  save(groupedJson, rows),
  writeFile(groupedCsv, csvFormat(rows.map(row => Object.fromEntries(
    Object.entries(row).map(([field, value]) => [field, Array.isArray(value) ? JSON.stringify(value) : value])
  ))) + '\n'),
  save(geography, ledger)
]);
await save(path.join(dir, 'provenance.json'), {
  geography_version: ledger.version,
  source: { path: input, sha256: inputHash, rows: zoneRows.length, run_id: release.run_id },
  boundary_review: { path: reviewFile, sha256: await hashFile(new URL(reviewFile, root)) },
  geography_ledger_sha256: await hashFile(geography),
  rows: rows.length
});
console.log(`Regrouped ${zoneRows.length} frozen Q4 rows into ${rows.length} Q5 rows. Outputs are in ${dir}.`);
