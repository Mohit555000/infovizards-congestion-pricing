import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { DuckDBInstance } from '@duckdb/node-api';
import { literal as sql } from '../../src/tlc/methods.mjs';
import { hashFile } from '../../src/tlc/source.mjs';

const root = new URL('../../', import.meta.url);
const review = JSON.parse(await readFile(new URL('data/geo/v1/q5-boundary-review.json', root), 'utf8'));
for (const source of review.sources.filter(item => item.source_file)) {
  assert.equal(await hashFile(new URL(source.source_file, root)), source.sha256, source.source_file);
}
const sourceDir = new URL('data/source/geography/', root);
const taxi = sql('/vsizip/' + fileURLToPath(new URL('zones.zip', sourceDir)) + '/taxi_zones/taxi_zones.shp');
const geofence = sql(fileURLToPath(new URL('geofence.json', sourceDir)));
const cbd = JSON.parse(await readFile(new URL('cbd-zones.json', sourceDir), 'utf8')).map(row => Number(row.taxi_zone));
const candidates = review.measurements.map(row => row.id);
assert.ok([...cbd, ...candidates].every(Number.isSafeInteger));
assert.equal(new Set(cbd).size, 38);
assert.equal(cbd.length, 38);
assert.ok(candidates.every(id => !cbd.includes(id)));
const meters = review.meters_per_us_survey_foot;
assert.ok(Math.abs(meters - 1200 / 3937) < 1e-15);

const db = await DuckDBInstance.create(':memory:', {
  extension_directory: fileURLToPath(new URL('.cache/tlc/extensions', root)),
  autoinstall_known_extensions: 'false',
  autoload_known_extensions: 'false'
});
const connection = await db.connect();
try {
  await connection.run('LOAD spatial');
  const measurements = (await connection.runAndReadAll(`
    WITH zones AS (
      SELECT LocationID AS id, Zone AS zone, Borough AS borough, geom FROM ST_Read(${taxi})
    ), cbd AS (
      SELECT ST_Union_Agg(geom ORDER BY id) AS geom FROM zones WHERE id IN (${cbd.join(',')})
    ), advisory AS (
      SELECT ST_Union_Agg(ST_Transform(geom, 'EPSG:4326', 'EPSG:2263', always_xy := true)) AS geom
      FROM ST_Read(${geofence}, allowed_drivers := ['GeoJSON'])
    )
    SELECT z.id, z.zone, z.borough,
      ST_IsValid(z.geom) AS valid_geometry, ST_IsEmpty(z.geom) AS empty_geometry,
      ST_IsValid(cbd.geom) AS valid_taxi_union, ST_IsValid(advisory.geom) AS valid_geofence,
      ST_Length(ST_Intersection(ST_Boundary(z.geom), ST_Boundary(cbd.geom))) * ${meters} AS edge_m,
      ST_Distance(z.geom, cbd.geom) * ${meters} AS taxi_distance_m,
      ST_Distance(z.geom, advisory.geom) * ${meters} AS advisory_distance_m,
      100 * ST_Area(ST_Intersection(z.geom, advisory.geom)) / ST_Area(z.geom) AS advisory_overlap_pct,
      ST_Covers(advisory.geom, ST_PointOnSurface(z.geom)) AS representative_inside
    FROM zones z CROSS JOIN cbd CROSS JOIN advisory
    WHERE z.id IN (${candidates.join(',')}) ORDER BY z.id
  `)).getRowObjectsJson();
  assert.equal(measurements.length, candidates.length);
  for (const [index, row] of measurements.entries()) {
    const expected = review.measurements[index];
    for (const [field, value] of Object.entries(row)) {
      if (typeof value === 'number') assert.ok(Math.abs(expected[field] - value) < 0.000001, `${row.id} ${field}`);
      else assert.equal(value, expected[field], `${row.id} ${field}`);
    }
  }
  console.table(measurements.map(({id, zone, edge_m, taxi_distance_m, advisory_distance_m, advisory_overlap_pct}) =>
    ({id, zone, edge_m, taxi_distance_m, advisory_distance_m, advisory_overlap_pct})));
  console.log('Verified all ten boundary measurements against the frozen official geographies.');
} finally {
  connection.closeSync();
  db.closeSync();
}
