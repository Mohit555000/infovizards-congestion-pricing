import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { DuckDBInstance } from '@duckdb/node-api';
import { reviewedQ5Group, q5GeographyStatus } from '../src/tlc/geography.mjs';
import { literal as sql } from '../src/tlc/methods.mjs';
import { regroupQ5 } from '../src/tlc/outputs.mjs';

const root = new URL('../', import.meta.url);
const load = async path => JSON.parse(await readFile(new URL(path, root), 'utf8'));
const q4Path = 'data/processed/tlc/q4_tlc_zone_change.json';
const [zones, review, ledger, q4, q5] = await Promise.all([
  load('data/geo/v1/zone-groups.json'),
  load('data/geo/v1/q5-boundary-review.json'),
  load('data/processed/tlc/geography-status.json'),
  load(q4Path),
  load('data/processed/tlc/q5_tlc_zone_group.json')
]);
const north = [140, 141, 142, 143, 237];
const river = [33, 34, 66];

test('Q5 mapping changes only the reviewed candidates and preserves unresolved reasons', () => {
  assert.deepEqual(q5GeographyStatus(zones, review), ledger);
  assert.deepEqual(ledger.north_adjacent_ids, north);
  assert.deepEqual(ledger.east_river_adjacent_ids, river);
  assert.deepEqual(ledger.adjacency_unresolved_ids, [43, 145]);
  assert.match(ledger.reviewed_boundary_zones.find(row => row.LocationID === 43).reason, /60th Street/);
  assert.match(ledger.reviewed_boundary_zones.find(row => row.LocationID === 145).reason, /500 m/);
  assert.equal(ledger.verified_inside_ids.length, 38);
  assert.equal(ledger.ordinary_outside_ids.length, 215);
  assert.equal(new Set([...ledger.verified_inside_ids, ...ledger.ordinary_outside_ids, ...north, ...river, 43, 145]).size, 263);
});

test('Q5 distance cutoff and boundary contact reject unsupported classifications', () => {
  const sample = id => review.measurements.find(row => row.id === id);
  assert.equal(reviewedQ5Group({...sample(33), advisory_distance_m: 500}), 'river');
  assert.equal(reviewedQ5Group({...sample(33), advisory_distance_m: 500.001}), 'unresolved');
  assert.equal(reviewedQ5Group({...sample(33), advisory_overlap_pct: 0.001}), 'unresolved');
  assert.equal(reviewedQ5Group({...sample(140), edge_m: 0}), 'unresolved');
  assert.equal(reviewedQ5Group({...sample(140), representative_inside: true}), 'unresolved');
  assert.throws(() => reviewedQ5Group({...sample(140), valid_geometry: false}), /Invalid geometry/);
});

test('Independent SQL sums reconcile every released Q5 group and service with frozen Q4 counts', async () => {
  assert.deepEqual(regroupQ5(q4, ledger), q5);
  const db = await DuckDBInstance.create(':memory:');
  const connection = await db.connect();
  try {
    const checks = (await connection.runAndReadAll(`
      WITH zone_totals AS (
        SELECT *, CASE
          WHEN LocationID IN (${north}) THEN 'north'
          WHEN LocationID IN (${river}) THEN 'river'
          ELSE zone_group END AS reviewed_group
        FROM read_json_auto(${sql(new URL(q4Path, root).pathname)})
      )
      SELECT window_id, post_year::INTEGER AS post_year, service, metric, reviewed_group AS zone_group,
        SUM(base_trips)::INTEGER AS base_trips, SUM(post_trips)::INTEGER AS post_trips,
        COUNT(*)::INTEGER AS n_zones, COUNT(*) FILTER (WHERE low_volume)::INTEGER AS n_low_volume_zones,
        COUNT(*) FILTER (WHERE coalesce(base_trips, 0) + coalesce(post_trips, 0) > 0)::INTEGER AS n_observed_zones
      FROM zone_totals GROUP BY ALL
    `)).getRowObjectsJson();
    const key = (row, service = row.service) => [row.window_id, row.post_year, service, row.metric, row.zone_group].join('/');
    const actual = new Map(q5.map(row => [key(row), row]));
    assert.equal(actual.size, 576);
    assert.equal(checks.length, actual.size);
    for (const row of checks) {
      const match = actual.get(key(row));
      for (const [field, value] of Object.entries(row)) assert.equal(match[field], value, key(row));
      assert.equal(match.abs_change, row.post_trips - row.base_trips);
      assert.equal(match.pct_change, row.base_trips === 0 ? null : 100 * match.abs_change / row.base_trips);
      if (row.service === 'combined') {
        for (const field of ['base_trips', 'post_trips']) {
          assert.equal(row[field], actual.get(key(row, 'yellow'))[field] + actual.get(key(row, 'fhvhv'))[field]);
        }
      }
    }
  } finally {
    connection.closeSync();
    db.closeSync();
  }
});

test('Q5 rebuild preserves missing and zero counts and rejects partial groups', () => {
  const sample = q4.filter(row => row.service === 'combined' && row.metric === 'dropoff' &&
    row.window_id === '03,04,05' && row.post_year === 2026);
  const noPost = sample.map(row => ({...row, post_trips: null, period_coverage_status: 'partial_or_unverified'}));
  for (const row of regroupQ5(noPost, ledger)) {
    assert.equal(row.post_trips, null);
    assert.equal(row.pct_change, null);
    assert.equal(row.comparison_status, 'missing_post_period');
  }
  const zeroRow = regroupQ5(sample, ledger).find(row => row.zone_group === 'invalid');
  assert.equal(zeroRow.base_trips, 0);
  assert.equal(zeroRow.comparison_status, 'zero_baseline');
  assert.throws(() => regroupQ5(noPost.map((row, index) => index ? row : {...row, post_trips: 0}), ledger), /partially missing/);
  assert.throws(() => regroupQ5(sample.slice(1), ledger), /duplicate or missing/);
});
