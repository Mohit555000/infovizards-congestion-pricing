# NYC Congestion Pricing

**Team InfoVizards** · Swati Singh, Saakshi Narayan, and Mohit Gangwani

NYU Information Visualization (CS-GY 6313 B), Fall 2026

**[Explore the interactive Observable notebook](https://observablehq.com/@swati-singh/nyc-congestion-pricing-infovizards)**

## Project Overview

New York City began tolling vehicles entering Manhattan’s Congestion Relief Zone (CRZ) on January 5, 2025. The zone covers local streets at or below 60th Street, with exclusions for the FDR Drive, West Side Highway/Route 9A, and specified Hugh L. Carey Tunnel connections. We examine when and where recorded vehicle entries, taxi and ride-hail trips, and Citi Bike starts changed. [MTA program overview](https://www.mta.info/agency/bridges-and-tunnels/congestion-relief-zone)

## Research Questions

| View | Question |
| --- | --- |
| Q1 | How did MTA entries and TLC trips entering the CRZ change over time? |
| Q2 | How do entries vary by weekday and hour, including around peak and overnight toll boundaries? |
| Q3 | How did weekly entries change by crossing and vehicle class relative to the first four complete launch weeks and to the same week one year earlier? |
| Q4 | Which zones gained or lost yellow taxi and ride-hail pickups and drop-offs relative to 2024? |
| Q5 | How did trip endings inside the CRZ compare with endings elsewhere? Where do uncertain boundary and adjacency classifications limit that comparison? |
| Q6 | How did May ride starts, bike type, and rider composition change across geographic groups and stations? |
| Q7 | Which detection regions and recorded pickup boroughs show changes worth investigating? |

## Data Sources

| Source | Observations used |
| --- | --- |
| [MTA CRZ vehicle entries](https://data.ny.gov/d/t6yz-b64h) | First-detected entries, January 5, 2025–November 7, 2026. Excluded-roadway counts are separate. |
| [NYC TLC trip records](https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page) | Yellow taxi and high-volume for-hire vehicle (HVFHV) endpoints in March–May 2024, 2025, and 2026. |
| [Citi Bike trip histories](https://citibikenyc.com/system-data) | NYC ride starts in May 2024, 2025, and 2026. |

The original TLC Parquet files and Citi Bike ZIP archives are available from the source sites above. Their size keeps them out of GitHub. If the TLC CDN blocks the March 2026 HVFHV file, download the official Parquet manually and run `npm run process:all -- --stage tlc --local-march-2026 /path/to/file.parquet`. Citi Bike archives are checked against the frozen manifest. The bundled MTA API-response snapshot supports offline replay without an API token. See **How to Run** for its coverage.

Geography uses [TLC taxi-zone polygons](https://data.cityofnewyork.us/Transportation/NYC-Taxi-Zones/8meu-9t5y/about_data), [MTA CBD taxi-zone membership](https://data.ny.gov/d/yfdc-w5jh), and the [MTA advisory geofence](https://data.ny.gov/d/srxy-5nxn). [Citi Bike data policy](https://www.citibikenyc.com/data-sharing-policy) · [Open NY terms](https://data.ny.gov/d/77gx-ii52)

## Data Processing and Methodology

- **MTA.** The daily comparison aligns weekdays 364 days apart. Monthly comparisons match calendar months in 2025 and 2026. Crossing indices use the first four complete launch weeks as their reference. A second Q3 comparison uses the same Monday–Sunday week 364 days earlier, which holds the season and weekday mix fixed.
- **TLC.** Trips entering the CRZ have a known pickup outside and a drop-off inside the 38 official taxi zones. Each endpoint uses its own recorded date. Both later years compare with matching periods in 2024. Q5 identifies five north-edge zones using shared boundaries and advisory-geofence overlap, and three East River zones within 500 metres of both the taxi-zone footprint and advisory geofence.
- **Citi Bike.** Ride starts are assigned to taxi zones by their coordinates. Both later Mays compare with May 2024. Station-level comparisons require a matching ID and zone, with locations within 100 metres.

## Interactive Visualizations

Brush the date range in Q1 to set the complete weeks or months available in later views. Use the chart controls to switch comparisons, hover or select marks for exact counts, and zoom or pan the Citi Bike station map.

The final Observable revision is [601](https://observablehq.com/@swati-singh/nyc-congestion-pricing-infovizards@601). The [HTML notebook](notebooks/NYC%20Congestion%20Pricing_%20Changes%20in%20Urban%20Mobility.html) and [JavaScript source](notebooks/NYC%20Congestion%20Pricing_%20Changes%20in%20Urban%20Mobility.js) are its exports.

To preview locally from a clone, use Node.js 24 LTS and npm. Copy the HTML and its attachments into one preview directory so the export can resolve the attachment names.

```sh
mkdir -p .cache/milestone-5-preview
cp 'notebooks/NYC Congestion Pricing_ Changes in Urban Mobility.html' .cache/milestone-5-preview/index.html
cp notebooks/files/q[1-7]_* .cache/milestone-5-preview/
npx --yes --package=@observablehq/notebook-kit@2.12.0 notebooks preview --root .cache/milestone-5-preview
```

Open the local URL printed by [Observable Notebook Kit](https://observablehq.github.io/notebook-kit/kit) to view the notebook. The first run downloads the Notebook Kit runtime. The JavaScript export is an Observable runtime module for embedding or inspection.

## Key Findings

- **Traffic and timing.** March–May daily MTA entries averaged 502,623 in 2025 and 486,607 in 2026 (−3.2%). In March 2026, weekday entries averaged 9,028 in the hour before the 5 a.m. peak boundary and 14,402 in the hour after it.
- **Crossings.** In the final complete week, October 26–November 1, 2026, Brooklyn Bridge cars, pickups, and vans indexed at 78.8 against the January 2025 launch weeks but were only 5.3% below the same week in 2025, so most of that gap is seasonal. Against the same week a year earlier, the largest declines for that class were at Lincoln Tunnel (−17.9%), East 60th St (−12.2%), and West 60th St (−11.3%). Lincoln Tunnel bus entries roughly doubled from September 8, 2026, after the Port Authority rerouted buses for Midtown Bus Terminal construction. Those weeks are flagged as a likely routing or detection change, not a congestion-pricing effect.
- **Taxi and ride-hail.** In March–May 2026 versus 2024, Corona had the largest valid combined drop-off increase (+36.9%). Drop-offs fell inside the CRZ (−4.1%) and rose along the north edge (+1.9%), across the East River (+4.8%), and in other outside zones (+10.9%).
- **Citi Bike.** May starts inside the CRZ rose from 1,948,489 in 2024 to 2,150,097 in 2026 (+10.3%). The e-bike share rose from 59.8% to 69.6%, and the casual rider share fell from 18.6% to 17.1%.
- **Regions and pickups.** Brooklyn led MTA detection regions in May 2026 (118,830 entries per day). New Jersey had the largest decline from May 2025 (−7.0%). In March–May 2026 versus 2024, TLC trips entering the CRZ from outside-zone pickups fell 4.3% for Manhattan and rose 2.4% for Brooklyn.

## Limitations

MTA records begin at toll launch, so there is no 2024 MTA baseline. The January launch-week index mixes seasonal change into later weeks; the same-week-prior-year comparison controls for season but its 2025 reference is also post-launch. From September 5, 2026, Port Authority Midtown Bus Terminal construction rerouted buses leaving the Lincoln Tunnel, and Lincoln bus rows from that date carry the `lincoln_bus_terminal_reroute_from_2026_09_05` flag. Construction-related closures may also affect other Lincoln Tunnel classes. TLC and Citi Bike cover limited months. Detector issues, reporting gaps, seasonality, and changes in the bike network can affect comparisons. Location matching cannot confirm station continuity.

Q5 leaves Central Park and Hunters Point unresolved. Central Park straddles 60th Street. Hunters Point qualifies only under the taxi-zone distance measure, which is why it remains in Q6’s provisional across-river group. MTA detection regions show where entries were recorded. TLC zones show recorded trip endpoints. The data cannot establish relocation, individual mode switching, or the effect of the toll.

## How to Run

Use Node.js 24 LTS and npm 11 or newer. Run these commands from the repository root.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install dependencies. |
| `npm run check` | Verify the submitted data and run tests. |
| `npm run rebuild:mta` | Rebuild MTA outputs offline from the included snapshot. |
| `npm run process:all` | Rebuild all datasets, obtaining missing inputs and setup files as needed. |

Each rebuild prints its output location under `.cache/preprocessing/` and compares the results with the submitted data. A full rebuild needs `/usr/bin/unzip`, several gigabytes of disk space, and internet access for missing inputs.

[Download the MTA snapshot](https://raw.githubusercontent.com/Mohit555000/infovizards-congestion-pricing/main/data/snapshots/mta-t6yz-b64h-r1794512751.json.gz). The archive contains the original API responses used in the analysis, including aggregates and limited samples. It does not contain the full raw dataset.

## Repository Structure

| Path | Contents |
| --- | --- |
| `data/` | Processed datasets, source geography, manifests, and the MTA snapshot |
| `notebooks/` | Published Observable HTML notebook and JavaScript export |
| `notebooks/files/` | The 16 data attachments used in Observable |
| `scripts/`, `src/`, `tests/` | Processing, validation, and tests |
| `milestones/` | Submitted reports for Milestones 2–5 |
| `poster/` | Final poster as PDF and PNG |

## Milestone Reports and Code Versions

| Report | Git reference |
| --- | --- |
| [Milestone 2 — Data Analysis and Visualization Sketches](milestones/M2/InfoVizards_Milestone2_Report.pdf) | [`6002ff0`](https://github.com/Mohit555000/infovizards-congestion-pricing/commit/6002ff01a3821b5e72c3d9c4e06cf3963e50f8a9), report archive |
| [Milestone 3 — First Working Draft](milestones/M3/InfoVizards_Milestone3_Report.pdf) | [`0ead206`](https://github.com/Mohit555000/infovizards-congestion-pricing/commit/0ead206388f1378e5a818887dc37a60be0684261), submitted report and code snapshot |
| [Milestone 4 — Complete Project Article](milestones/M4/InfoVizards_Milestone4_Report.pdf) | [`8fd1480`](https://github.com/Mohit555000/infovizards-congestion-pricing/commit/8fd148056920adc6e5b0d2ee5ce0c6aaaf15a0ae), submitted report and code snapshot |
| [Milestone 5 — Final Summary Write-up](milestones/M5/InfoVizards_Milestone5_Report.pdf) | [`milestone-5-final`](https://github.com/Mohit555000/infovizards-congestion-pricing/tree/milestone-5-final), final submission |

The M2 reference archives the sketches alongside later project code. M3 and M4 retain their Git snapshots and notebook attachments. The exported notebook source is included at M5.

## Poster

[![InfoVizards poster: NYC Congestion Pricing](poster/InfoVizards_Poster.png)](poster/InfoVizards_Poster.pdf)

The final poster is available as a [print-ready PDF](poster/InfoVizards_Poster.pdf) and a [PNG image](poster/InfoVizards_Poster.png). Select the preview above to open the PDF.

## AI Use Disclosure

The research questions, choice of datasets, methodology, geographic classifications, visualization designs, and analytical observations across Milestones 2–4 were developed by the team. AI tools were used to assist with data processing, validation, visualization implementation, documentation, research, editing, and report preparation. Each team member used different AI tools to support distinct areas of the project.

### OpenAI Codex (Sol and Luna configurations) — Swati Singh

**Data preprocessing and pipeline implementation**

- Files: `scripts/mta/`, `scripts/tlc/`, `scripts/citibike/`, `scripts/preprocess/`, and the processing modules in `src/`.
- AI assistance: Codex drafted substantial portions of the data-processing code, including aggregation, date alignment, taxi-zone assignment, and Citi Bike data cleaning. It also assisted with debugging and refining the processing pipeline.
- Team contribution: Swati contributed to defining the reference periods, entering-trip definition, geographic classification rules, and data-cleaning requirements. The team reviewed the implementation and checked the outputs through automated validation and spot checks against source data.

**Validation and testing**

- Files: `scripts/validate/` and `tests/`.
- AI assistance: Codex drafted validation scripts and unit tests to check the consistency and reliability of the processed datasets.
- Team contribution: Swati contributed to defining validation criteria and reviewing test results. The validation process independently recomputes outputs using DuckDB and verifies file checksums. The submitted datasets were checked using npm run check.

### ChatGPT — Saakshi Narayan

**Interactive notebook and D3 visualization implementation**

- AI assistance: ChatGPT assisted with the implementation, refinement, and debugging of interactive visualization components in the Observable notebook, including chart layouts, visual encodings, tooltips, filters, and interactive behaviors.
- Areas supported: Visualization implementation across the research questions, including time-series comparisons, hourly activity patterns, vehicle-class comparisons, geographic distributions, taxi-zone analysis, and Citi Bike station visualizations.
- Team contribution: Saakshi contributed to translating the team’s Milestone 2 visualization sketches and analytical requirements into interactive notebook components. The team selected the chart types, visual encodings, colors, layouts, and interaction requirements, reviewed the implementations, tested the charts in Observable, and compared displayed values against the processed datasets.

**Documentation and project presentation**

- AI assistance: ChatGPT assisted with formatting and editing the Milestone 4 report and project README, improving clarity, consistency, and organization.
- Team contribution: Saakshi contributed to organizing the project documentation and refining the presentation of the team’s methodology, implementation, and findings. The original content, numerical findings, and interpretations were developed and reviewed by the team.

### Claude (Anthropic, Claude Opus 5.5) — Mohit Gangwani

**Research, report development, and analytical interpretation**

- AI assistance: Claude assisted with drafting Sections 1 (Problem Space and Motivation), 2 (Domain Questions), and 6 (Overall Findings and What They Mean) of the final report, along with the fixed-example notes. It also assisted with background research on toll rules, official first-year results, and the court ruling.
- Team contribution: Mohit contributed to reviewing and developing the report’s discussion of the problem context, research questions, and overall findings. He checked background information against the linked sources, while the team reviewed the final write-up and verified that numerical findings were consistent with the notebook, processed datasets, and earlier milestone reports.

**Final report preparation**

- AI assistance: Claude assisted with PDF layout, formatting, and the preparation of the final report.
- Team contribution: Mohit contributed to organizing the final report and refining its presentation. Claude was also used to assist with drafting portions of the Milestone 2 report.

### Overall Team Review

All AI-assisted outputs were reviewed by the team. The research questions, dataset selection, methodology, analytical decisions, visualization concepts, and interpretation of results remained team-driven. Numerical findings were derived from the team’s processed datasets, Observable notebook, and earlier milestone reports. Team members independently reviewed the relevant implementations, sources, and written content before submission.
