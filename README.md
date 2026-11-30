# NYC Congestion Pricing: Changes in Urban Mobility

**Team InfoVizards** · Swati Singh, Saakshi Narayan, and Mohit Gangwani

NYU Information Visualization (CS-GY 6313 B), Fall 2026

**[Explore the interactive Observable notebook](https://observablehq.com/@swati-singh/nyc-congestion-pricing-infovizards)**

## Project Overview

New York City began tolling vehicles entering Manhattan's Congestion Relief Zone (CRZ) on January 5, 2025. The zone covers local streets at or below 60th Street, with exclusions for the FDR Drive, West Side Highway/Route 9A, and the Hugh L. Carey Tunnel connections to West Street. [MTA program overview](https://www.mta.info/agency/bridges-and-tunnels/congestion-relief-zone)

We examine how recorded vehicle entries, taxi and ride-hail activity, and Citi Bike trips changed around the zone. The charts show when and where those changes occurred and which patterns merit closer study.

## Research Questions

| Question | What the visualization investigates |
| --- | --- |
| Q1 · Daily entries | How did MTA entries and TLC trips entering the CRZ change over time? |
| Q2 · Hourly patterns | How do entries vary by weekday and hour, including around peak and overnight toll boundaries? |
| Q3 · Crossings and vehicle classes | How did weekly entries change by crossing and vehicle class relative to the first four complete launch weeks? |
| Q4 · Taxi zones | Which zones gained or lost yellow taxi and ride-hail pickups and drop-offs relative to 2024? |
| Q5 · Outside the zone | How did trip endings inside the CRZ compare with endings elsewhere? Where do uncertain boundary and adjacency classifications limit that comparison? |
| Q6 · Citi Bike | How did May ride starts, bike type, and rider composition change across geographic groups and stations? |
| Q7 · Detection regions and pickup boroughs | Which detection regions and recorded pickup boroughs show changes worth investigating? |

## Data Sources

| Source | Processed coverage |
| --- | --- |
| [MTA CRZ vehicle entries](https://data.ny.gov/d/t6yz-b64h) | January 5, 2025–November 7, 2026. First-detected entries by crossing, detection region, vehicle class, and time. Excluded-roadway entries are kept separate. |
| [NYC TLC trip record data](https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page) | March–May events in 2024, 2025, and 2026. The pipeline uses February–May Parquet files for both yellow taxi and high-volume for-hire vehicles (HVFHV), 24 files in all. |
| [Citi Bike trip histories](https://citibikenyc.com/system-data) | NYC ride starts in May 2024, May 2025, and May 2026. Each monthly archive contains multiple CSVs. |
| [TLC taxi zones](https://data.cityofnewyork.us/Transportation/NYC-Taxi-Zones/8meu-9t5y/about_data), [MTA CBD taxi zones](https://data.ny.gov/d/yfdc-w5jh), and [MTA advisory geofence](https://data.ny.gov/d/srxy-5nxn) | The release includes six original geography snapshots and the derived polygons and zone lookup. The source manifest records their content hashes. |

## Data Preprocessing and Methodology

- **Tools and ingestion.** Node.js and npm run the pipeline. DuckDB reads Parquet and CSV, performs spatial joins, and computes aggregates. The MTA extractor pages through bounded Socrata queries and checks the dataset revision. The Citi Bike downloader validates archive integrity and inventories every CSV. D3 renders the charts in Observable.
- **TLC event dates.** A pickup belongs to its recorded pickup month. A drop-off, including a trip ending in or entering the CRZ, belongs to its recorded drop-off month. Reading the adjacent source months captures cross-month records. The pipeline prevents rereading an identical source and retains separate records with identical trip attributes. It flags ambiguous or nonexistent local times around clock changes. The primary hourly profile excludes those flagged records and tracks exposure.
- **Geography.** The MTA list identifies 38 CRZ taxi zones. A TLC entering trip must have a known pickup outside that set and a drop-off inside it. Missing, invalid, and nonspatial zone IDs remain separate. The taxi-zone approach approximates the road boundary. Q5 identifies five Manhattan north-edge zones by shared taxi-zone boundary and limited advisory-geofence overlap, and three East River zones within 500 metres of both boundary measures. Central Park and Long Island City/Hunters Point remain separate. Citi Bike starts use spatial containment and retain their original provisional groups.
- **Aggregation and comparison.** MTA tables summarize daily, hourly, weekly, and monthly entries. Q1's MTA comparison uses a 364-day weekday alignment. Q2 and Q7 compare supported calendar months across 2025 and 2026. Q3 indexes weekly entries to the first four complete launch weeks. TLC uses matched periods in 2024 for both later years. Citi Bike compares each later May with May 2024. Service and group percentages use the combined counts before division.
- **Cleaning and missing data.** Citi Bike cleaning removes exact duplicate rows and quarantines conflicting ride IDs. It also excludes missing ride IDs, invalid timestamps, nonpositive durations, and starts outside May. Missing or incomplete comparisons and zero denominators remain unavailable. Q4 suppresses percentage changes for zones with fewer than 1,000 baseline trips per month on average. Q6 suppresses station percentages below 100 baseline rides and requires a same-ID, same-zone match within the study's 100-metre stability screen. Coverage, counts, and control totals are checked before outputs are accepted.

## Interactive Visualizations

[Open the finished Observable notebook](https://observablehq.com/@swati-singh/nyc-congestion-pricing-infovizards). Brush or select a date range in Q1 to update the whole weeks and months available in subsequent charts. Use the controls to switch years, taxi services, event types, and measurement units. The heatmap and hourly profiles show timing, the crossing panels show weekly trends, and the maps and bar charts show geographic differences. Hover over or select a mark to inspect its counts and comparison period.

## Key Findings

- **Daily traffic and timing.** From March through May, recorded MTA entries averaged 502,623 per day in 2025 and 486,607 in 2026, a decline of 3.2%. In March 2026, average weekday entries rose from 9,028 in the hour before the 5 a.m. peak boundary to 14,402 in the hour after it. The hourly counts show timing patterns across the boundary.
- **Crossings.** In the week of October 26–November 1, 2026, Brooklyn Bridge had the largest absolute index change among cars, pickups, and vans, with an index of 78.8 against its launch baseline of 100. Lincoln Tunnel bus entries indexed at 163.1 for that week.
- **Taxi zones.** In March–May 2026 compared with the same months of 2024, Corona zone 57 had the largest valid combined drop-off gain among mapped zones, up 36.9%. Across the same period, combined drop-offs fell 4.1% inside the CRZ and rose 1.9% in the north-edge group, 4.8% in the East River group, and 10.9% in other outside zones.
- **Citi Bike.** Recorded May ride starts inside the zone rose from 1,948,489 in 2024 to 2,150,097 in 2026, up 10.3%. The electric bike share inside the zone rose from 59.8% to 69.6%, and the casual rider share fell from 18.6% to 17.1%.
- **Detection regions and pickup boroughs.** Brooklyn led the MTA detection regions in May 2026 at 118,830 entries per day. New Jersey had the largest drop from May 2025, down 7.0%. In the separate TLC comparison, March–May 2026 trips entering the zone from recorded Manhattan pickups outside it fell 4.3% versus 2024. Brooklyn pickup trips rose 2.4%.

## Limitations

MTA entry records begin when tolling started on January 5, 2025, so there is no 2024 MTA comparison. TLC covers three months per year, and Citi Bike covers May only. Provider reporting, detector issues, changing station coverage, and seasonality affect the comparisons. The Q5 adjacency rule groups whole zones. Central Park straddles 60th Street, and Hunters Point’s proximity classification depends on which boundary is used. Citi Bike starts are assigned by point-in-polygon. Q6’s provisional across-river group includes Hunters Point under its taxi-zone-footprint distance rule. Station IDs and coordinates cannot establish historical identity or opening dates. MTA detection regions locate where entries were recorded, and TLC pickup boroughs locate recorded trip starts. TLC counts describe recorded endpoints. The separate datasets cannot establish toll-induced relocation, individual mode switching, or the causal effect of the toll.

## Repository Structure

| Path | Contents |
| --- | --- |
| `src/` and `scripts/` | Ingestion, transformations, spatial joins, processing commands, and validators |
| `data/source/geography/` and `data/geo/v1/` | Original geography snapshots and derived geometry and lookups |
| `data/processed/` | Frozen analytical outputs with source and validation metadata |
| `notebooks/files/` | Exact 16 CSV, JSON, and GeoJSON attachments used by the published notebook |
| `data/observable-attachments.json` | Attachment names, analytical sources, and SHA-256 checksums for published Observable revision 227 |
| `data/snapshots/` | MTA query-response replay archive and SHA-256 checksum |
| `tests/` | Preprocessing and validation tests |

## Reproducing the Analysis

Use Node.js 24 LTS and npm 11 or newer. Run commands from the repository root.

```sh
npm run process:all
```

The default run installs locked npm dependencies if needed, checks the frozen geography and question files, and independently validates the MTA calculations. It reuses the release outputs and makes no research data requests. Use `npm test` for the software tests. On a Mac where the supported Node installation is under `/usr/local/bin`, prefix commands with `PATH=/usr/local/bin:$PATH` for the current session.

### Rebuild the frozen MTA tables offline

The [MTA query-response snapshot](data/snapshots/mta-t6yz-b64h-r1794512751.json.gz) and [SHA-256 checksum](data/snapshots/mta-t6yz-b64h-r1794512751.json.gz.sha256) are included in the repository. Run these commands from the project root after installing the npm dependencies with `npm ci`.

```sh
(cd data/snapshots && shasum -a 256 -c mta-t6yz-b64h-r1794512751.json.gz.sha256)
npm run process:all -- --stage mta --mta-snapshot data/snapshots/mta-t6yz-b64h-r1794512751.json.gz
```

The run verifies every response against the frozen manifest, replays the queries locally and compares all 12 regenerated CSV and JSON files byte-for-byte. It prints the output directory under `.cache/preprocessing/run-*/data/processed/mta/`. With the team's original query cache in place, omit `--mta-snapshot`.

The 609,722-byte archive covers January 5, 2025 through November 7, 2026 for Open NY dataset `t6yz-b64h`, revision `1794512751`, with responses retrieved November 15, 2026 UTC. It contains 55 exact cached Socrata responses with query URLs, timestamps, row counts and checksums. Most responses are source-side aggregates or controls. Two responses contain 442 raw observation sample rows, and one contains dataset metadata. A complete raw-record snapshot of the 6,967,296 source observations is unavailable. This archive reproduces the frozen analysis and does not support arbitrary raw-record queries.

Archive SHA-256: `5370734197b95fe64e4f8912e9433c8cb3f7a69e7b5eb5f0037890bb09760e1a`.

### Verify or rebuild the Q5 geography

`node scripts/tlc/measure-q5-boundary.mjs` verifies the ten zone measurements from the frozen official files using the local DuckDB spatial extension. `node scripts/tlc/regroup-q5.mjs` rebuilds the Q5 CSV, JSON, and map ledger from the checked-in Q4 zone totals. It writes an isolated `.cache/q5-boundary/build-*/` directory and does not read raw trip records.

### Rebuild with local inputs

```sh
npm run process:all -- --rebuild --mta-snapshot data/snapshots/mta-t6yz-b64h-r1794512751.json.gz
```

This runs geography, MTA, TLC and Citi Bike in order, with validation and comparisons after each stage. Each run prints its `.cache/preprocessing/run-*/` directory, with rebuilt data under `data/` and detailed stage logs under `logs/`. The frozen release stays in place. Use `--plan` to see the selected stages, or `--stage geography`, `--stage mta`, `--stage tlc`, or `--stage citibike` for one stage. A TLC or Citi Bike stage run on its own uses the frozen geography. The TLC stage reuses validated source aggregates when available. Pass `--tlc-resume-from /path/to/staging` to use a prior local TLC staging run. Without aggregates, an explicit TLC rebuild scans the 24 cached inputs and may take substantially longer.

For a cold rebuild, prepare the missing inputs separately. These commands can use the network. Geography and Citi Bike also require `/usr/bin/unzip`.

| Input | Setup |
| --- | --- |
| DuckDB extensions | `npm run setup:duckdb` |
| TLC cached projections | `npm run prepare:tlc` |
| Citi Bike May archives | `npm run download:citibike` |

The six frozen geography inputs are included in the repository. TLC setup is bounded to the official February–May Parquet files for yellow taxi and HVFHV in 2024, 2025 and 2026. If the March 2026 HVFHV file cannot be fetched, obtain that official Parquet from TLC and run `node scripts/tlc/prepare-sources.mjs --local-march-2026 /path/to/fhvhv_tripdata_2026-03.parquet`, then rerun setup. Citi Bike setup is bounded to the May 2024, 2025 and 2026 NYC archives. These external inputs require several gigabytes of disk space. If current sources differ from the frozen release, the comparison reports the affected outputs and retains the isolated run for review. [TLC records](https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page) · [Citi Bike data policy](https://www.citibikenyc.com/data-sharing-policy) · [Open NY terms](https://data.ny.gov/d/77gx-ii52)

## Milestone Reports

- [Milestone 2 — Data Analysis and Visualization Sketches](milestones/M2/InfoVizards_Milestone2_Report.pdf)
- [Milestone 3 — First Working Draft](milestones/M3/InfoVizards_Milestone3_Report.pdf)
- [Milestone 4 — Complete Project Article](milestones/M4/InfoVizards_Milestone4_Report.pdf)

## AI Assistance

The project planning, interpretation of the visualizations, and initial report draft were our own work. We used OpenAI Codex (Sol and Luna configurations) to implement and debug preprocessing and Observable code, write tests and validation scripts. Codex provided substantial assistance with technical implementation and troubleshooting, while we chose the research questions and methodology, reviewed the outputs, and wrote the observations and interpretations ourselves. ChatGPT also helped with formatting and editing this PDF; it did not generate the numerical findings or conclusions.
