// Output-only refinement of the frozen mapping. It does not change official CBD
// membership, event aggregation, CitiBike assignments or candidate adjacency rules.
export function groupFor(zone) {
  if (zone.LocationID > 263) return 'nonspatial';
  if (zone.official_cbd_member === true) return 'inside';
  if (zone.official_cbd_member !== false) throw new Error(`Unclassified spatial CBD membership: ${zone.LocationID}`);
  if (zone.zone_group === 'outside' && zone.classification_status === 'outside_operational_groups' && zone.polygon_relation === 'outside_geofence') return 'outside';
  if (['proposed_operational_adjacency', 'ambiguous'].includes(zone.classification_status)) return 'unresolved';
  throw new Error(`Unsupported geographic classification: ${zone.LocationID}`);
}
export function geographyStatus(zones) {
  return {
    version: 'official-cbd-v1-outside-review-2026-11-15',
    verified_inside_ids: zones.filter(z => groupFor(z) === 'inside').map(z => z.LocationID),
    ordinary_outside_ids: zones.filter(z => groupFor(z) === 'outside').map(z => z.LocationID),
    adjacency_unresolved_ids: zones.filter(z => groupFor(z) === 'unresolved').map(z => z.LocationID),
    candidate_labels_not_adopted: zones.filter(z => groupFor(z) === 'unresolved').map(z => ({LocationID: z.LocationID, zone: z.zone, candidate: z.zone_group, status: z.classification_status})),
    interpretation: '215ordinary outside under the existing frozen mapping; ten unresolved boundary/adjacency subgroup cases. Official nonmember union remains225. No proposed north/river membership adopted.',
    warning: 'Official taxi-zone endpoint approximation, not road crossings or toll liability'
  };
}

// Q5 is a separate overlay. Q4 labels and Q6 point-to-zone groups retain their frozen definitions.
export function reviewedQ5Group(row) {
  if (!row.valid_geometry || row.empty_geometry || !row.valid_taxi_union || !row.valid_geofence) {
    throw new Error(`Invalid geometry in Q5 boundary review: ${row.id}`);
  }
  if (row.id === 43) return 'unresolved';
  if (row.borough === 'Manhattan' && row.edge_m > 0.304800609601219 &&
      row.advisory_overlap_pct > 0 && row.advisory_overlap_pct < 50 && !row.representative_inside) {
    return 'north';
  }
  if (['Brooklyn', 'Queens'].includes(row.borough) && row.advisory_overlap_pct === 0 &&
      [row.taxi_distance_m, row.advisory_distance_m].every(distance => distance > 0 && distance <= 500)) {
    return 'river';
  }
  return 'unresolved';
}

export function q5GeographyStatus(zones, review) {
  const prior = geographyStatus(zones);
  const byId = new Map(zones.map(zone => [zone.LocationID, zone]));
  const north = [], river = [], unresolved = [];
  const candidates = new Set(prior.adjacency_unresolved_ids);
  const reviewed = review.measurements.map(row => {
    const zone = byId.get(row.id);
    if (!candidates.delete(row.id) || !zone || zone.zone !== row.zone || zone.borough !== row.borough) {
      throw new Error(`Q5 boundary review does not match the frozen lookup: ${row.id}`);
    }
    const group = reviewedQ5Group(row);
    ({ north, river, unresolved })[group].push(row.id);
    const reason = review.unresolved_reasons[row.id];
    if (group === 'unresolved' && !reason) throw new Error(`Missing Q5 unresolved reason: ${row.id}`);
    return { LocationID: row.id, zone: row.zone, group, ...(reason && { reason }) };
  });
  if (candidates.size) throw new Error(`Q5 boundary review lacks IDs: ${[...candidates].join(', ')}`);
  return {
    version: review.version,
    review_file: 'data/geo/v1/q5-boundary-review.json',
    verified_inside_ids: prior.verified_inside_ids,
    north_adjacent_ids: north,
    east_river_adjacent_ids: river,
    ordinary_outside_ids: prior.ordinary_outside_ids,
    adjacency_unresolved_ids: unresolved,
    reviewed_boundary_zones: reviewed,
    rules: review.rules,
    warning: 'Operational groups of whole taxi-zone endpoints. Northern zones can partly overlap the advisory boundary. No trip routes, toll liability or displacement can be inferred.'
  };
}

export function q5GroupIds(ledger) {
  return {
    inside: ledger.verified_inside_ids,
    north: ledger.north_adjacent_ids ?? [],
    river: ledger.east_river_adjacent_ids ?? [],
    outside: ledger.ordinary_outside_ids,
    unresolved: ledger.adjacency_unresolved_ids
  };
}
