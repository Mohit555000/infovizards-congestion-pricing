const _1 = (md) => {
return (
md`# NYC Congestion Pricing: Changes in Urban Mobility`
)
};

const _2 = (md) => {
return (
md`CS-GY 6313 B, Information Visualization, NYU, Fall 2026.

Team InfoVizards: Swati Singh, Saakshi Narayan, and Mohit Gangwani.

This project examines vehicle entries, taxi and ride-hail activity, and Citi Bike ridership across time and geography following the January 5, 2025 launch of congestion pricing. Q1–Q7 below use validated processed records.

## Problem and Motivation

On January 5, 2025, New York City introduced congestion pricing for vehicles entering Manhattan's Congestion Relief Zone (CRZ), becoming the first city in the United States to implement such a program. The zone covers local streets at or below 60th Street, excluding the FDR Drive, West Side Highway/Route 9A, and specified Hugh L. Carey Tunnel connections.

### How does congestion pricing work?

The toll varies by vehicle type, time of entry, and payment method. Most passenger vehicles using E-ZPass pay $9 once per day during peak hours.

| Category | Toll |
| --- | ---: |
| Passenger vehicles — peak hours | $9.00 |
| Passenger vehicles — overnight | $2.25 |
| Small trucks and charter buses — peak | $14.40 |
| Large multi-unit trucks and tour buses — peak | $21.60 |
| Yellow taxi, green cab and black car — per trip | $0.75 |
| High-volume for-hire vehicle — per trip | $1.50 |

Peak hours run from 5 a.m. to 9 p.m. on weekdays and 9 a.m. to 9 p.m. on weekends. Overnight tolls are 75% lower.

[MTA congestion pricing overview](https://www.mta.info/agency/bridges-and-tunnels/congestion-relief-zone) · [Toll structure](https://www.mta.info/fares-tolls/tolls/congestion-relief-zone/about)

### Why study these changes?

The program aims to reduce congestion in Manhattan and support approximately $15 billion in public transportation investments. At the first anniversary of the program, New York State reported an 11% reduction in vehicles entering the zone compared with 2024, representing approximately 27 million fewer entries.

However, aggregate traffic statistics do not explain how changes vary across hours, crossings, vehicle classes, neighborhoods, and transportation modes.

Our project uses MTA vehicle entries, NYC TLC taxi and ride-hail trips, and Citi Bike trip records to examine these differences. Through seven linked visualizations, we explore when and where recorded travel activity changed, including areas immediately outside the congestion pricing boundary.

[Official first-year results](https://www.governor.ny.gov/news/less-traffic-better-transit-its-first-anniversary-governor-hochul-celebrates-transformational)`
)
};

const _3 = function loadAttachment(AggregateError){return(
async (uploaded, local) => {
  try {
    return await uploaded();
  } catch (uploadError) {
    try {
      return await local();
    } catch (localError) {
      throw new AggregateError([uploadError, localError], "Unable to load the notebook attachment.");
    }
  }
}
)};

const _4 = (md) => {
return (
md`## Q1 · Daily traffic into the Congestion Relief Zone

**How have daily vehicle entries into the CRZ evolved since January 2025, and how do taxi and ride-hail trips into the zone compare with the appropriate 2024 reference?**

The aligned panels compare each measure with itself on separate vertical scales. Drag the overview brush, enter dates, or choose a March–May window. Hover over either plot for actual daily counts, processed seven-day means and the exact reference date. Keyboard users can tab to a plot and use the arrow keys.`
)
};

const _10 = function(q1View){return(
q1View.node
)};

const _11 = (md) => {
return (
md`### Observations

Panel A uses MTA **vehicle-entry events per day**, from January 5, 2025 through November 7, 2026. Its dashed line is a **2025 daily reference aligned by 364 days**, available from January 4, 2026. No comparable pre-toll MTA or 2024 MTA series is included.

Panel B uses TLC **trips entering the CRZ per day**, defined as a known outside pickup and an inside drop-off, attributed to the drop-off date. The dashed **2024 daily reference** is aligned to the same calendar date in **both 2025 and 2026**. TLC supports March–May only; the gray gaps are missing coverage, not zero trips. Yellow taxi, HVFHV and combined values come directly from processed service rows; combined counts are sums, not averages.

Thin lines show daily values; thick lines show the already processed mean of seven consecutive complete calendar dates. Brushing never recomputes or shortens those means. A missing warmup or unsupported reference remains unavailable. The alternate 2025 weekday-aligned TLC rows are not mixed into this calendar-date view; no unapproved 2026 weekday reference is constructed.

The date selection limits Q2 to complete supported months and Q3 to whole Monday–Sunday weeks. The Q1 observations above summarize the full processed March–May windows.`
)
};

const _12 = (md) => {
return (
md`## Q2 · Hourly and weekday traffic patterns

**How do CRZ entries vary by hour and weekday, particularly around peak and overnight toll boundaries?**

Use the Q1 date selection to set the available months. The heatmap compares MTA vehicle-entry events per observed day. The profile uses TLC trip drop-off hours and compares the shape of each year against its own peak. Select a heatmap cell to inspect the corresponding weekday in the TLC profile, or use the TLC days menu.`
)
};

const _16 = function(q2Module,d3,q2Mta,q2Tlc,q1View,invalidation)
{
  const view = q2Module.createQ2(d3, q2Mta, q2Tlc, q1View.selection);
  invalidation.then(() => view.destroy());
  return view.node;
}
;

const _17 = (md) => {
return (
md`### Reading the hourly comparisons

The MTA difference subtracts the matched 2025 month’s weekday-hour mean from its 2026 counterpart when both have complete coverage. Each cell reports the dates used in its denominator. At the autumn clock change, both observed occurrences of the repeated hour belong to that date’s bin. A nonexistent spring hour contributes no exposure.

For TLC, weekday and weekend means use total trips divided by total eligible days for that hour. The profiles count trips with an outside pickup and inside drop-off using taxi zones. They use the approved ordinary wall-hour totals, with DST anomalies excluded from the primary hourly profile. The 2024 line is the same calendar month set. These percentages describe timing within each series. Absolute counts and exposure are available in the tooltip.

Clock markers follow the [MTA peak and overnight schedule](https://www.mta.info/document/160966). Hourly bins do not establish individual responses to toll changes.`
)
};

const _18 = (md) => {
return (
md`## Q3 · Crossings and vehicle classes

**Which crossings and vehicle classes show the largest changes in CRZ entries since congestion pricing began, and how do trucks and buses compare with passenger vehicles?**

Each crossing panel shows weekly vehicle-entry events by class. Choose one class to sort the crossings by change from launch, or view all six on the same chart. The Q1 dates include only whole Monday–Sunday weeks. Hover or use the arrow keys to inspect an individual week.`
)
};

const _21 = function(q3Module,d3,q3Mta,q1View,invalidation)
{
  const view = q3Module.createQ3(d3, q3Mta, q1View.selection);
  invalidation.then(() => view.destroy());
  return view.node;
}
;

const _22 = (md) => {
return (
md`### Reading crossing and class comparisons

The index divides a crossing’s weekly count for a class by that series’ mean across the four complete launch weeks, January 6 through February 2, 2025, then multiplies by 100. Share is the percentage of all recorded entries for that class, count measure, and week across the 12 groups. A large index change can occur with few entries. Missing observations, incomplete weeks, and zero reference counts produce gaps where an index is unavailable. The last complete week ends November 1, 2026.

Optional excluded-roadway panels use the separate MTA excluded count field and their own launch baselines. Detector labels such as FDR Drive identify detection groups. The recorded measure determines which chart displays an event. The [MTA source notes](https://data.ny.gov/d/t6yz-b64h) describe truck-class revisions and the Queens Midtown Tunnel equipment issue. The four launch weeks are already post-toll.`
)
};

const _23 = (md) => {
return (
md`## Q4 · Taxi and ride-hail activity by zone

**How did taxi and ride-hail pickups and drop-offs change across NYC taxi zones compared with the same months of 2024?**

Choose a service, event, year, and matched window. The Q1 date selection limits Q4 to published whole months. Hover over a zone for its comparison, or select it to see the monthly counts. The Taxi zone menu provides the same detail by name and borough.`
)
};

const _29 = function(q4Module,d3,q4Csv,q4Geometry,q4Mapping,q4Geofence,q1View,invalidation)
{
  const view = q4Module.createQ4(d3, q4Csv, q4Geometry, q4Mapping, q4Geofence, q1View.selection);
  invalidation.then(() => view.destroy());
  return view.node;
}
;

const _30 = (md) => {
return (
md`### Reading the zone comparisons

Each pickup or drop-off is counted at its recorded zone and event month. The comparison sums matched calendar months before computing change. Percentages require complete matched counts, a positive 2024 baseline, and at least 1,000 baseline trips per matched month on average. The absolute view retains complete count differences for low-volume and zero-baseline zones. Both views mark missing and incomplete coverage separately.

The outline is the [MTA advisory CRZ geofence](https://data.ny.gov/d/srxy-5nxn). A taxi-zone polygon can cross the outline. The map includes the separately labeled Newark Airport zone and omits nonspatial, missing, and invalid IDs. These counts describe the published trip records.`
)
};

const _31 = (md) => {
return (
md`## Q5 · Activity just outside the Congestion Relief Zone

**Did taxi and ride-hail trips ending just outside the CRZ change differently from trips ending inside it?**

The map and bars link the selected taxi-zone groups. Drop-offs are shown by default. Choose a service, comparison year, and matched window from the whole March–May months available in the Q1 date selection. The map distinguishes five neighborhoods along the north edge and three East River zones. Central Park and Long Island City/Hunters Point remain unresolved.`
)
};

const _35 = function(q5Module,d3,q5Tlc,q4Geometry,q4Mapping,q5Geography,q4Module,q4Geofence,q1View,invalidation)
{
  const view = q5Module.createQ5(d3, q5Tlc, q4Geometry, q4Mapping, q5Geography, q4Module.q4BoundaryLines(q4Geofence), q1View.selection);
  invalidation.then(() => view.destroy());
  return view.node;
}
;

const _36 = (md) => {
return (
md`### Reading the group comparisons

The bars use the published group totals. Each percentage compares the post-period total with the same months in 2024. Low-volume zones contribute to their group's count. The CRZ outline is the advisory road geofence, and the inside group uses verified MTA taxi-zone membership. The north group shares a boundary segment with the official taxi-zone footprint. Each East River zone lies within 500 metres of both the taxi-zone footprint and the advisory geofence. Select **Unresolved classification** to see why the two cases remain separate. The count detail also retains categories without map polygons.`
)
};

const _37 = (md) => {
return (
md`## Q6 · Citi Bike ridership in and around the CRZ

**How did Citi Bike ridership change inside, near, and outside the CRZ, and how did the shares of e-bike and casual rides change?**

Compare the full month of May in 2024 with May 2025 or 2026. The group filter applies to both charts. Hover or select a station to inspect its observations. The composition bars can show counts or shares by bike or rider type.`
)
};

const _42 = function(q6Module,d3,q6Growth,q6Stations,q6Mix,q4Geometry,q4Mapping,q4Module,q4Geofence,q1View,invalidation)
{
  const view = q6Module.createQ6(d3, q6Growth, q6Stations, q6Mix, q4Geometry, q4Mapping, q4Module.q4BoundaryLines(q4Geofence), q1View.selection);
  invalidation.then(() => view.destroy());
  return view.node;
}
;

const _43 = (md) => {
return (
md`### Reading the station and composition comparisons

Station markers use the representative coordinates recorded for the selected May. Comparisons rely on a conditional same-ID and location rule with a 100-metre tolerance. The archives contain no independently confirmed station openings. Stations with fewer than 100 baseline rides retain their counts, while their percentage change is unavailable. The station e-bike share uses rides with a known bike type.

Group totals count observed ride starts and include network changes. The composition denominators include all rides recorded in the group and year. Q6 retains its provisional Citi Bike geography. Its across-river group applies the earlier 500-metre screen using the CBD taxi-zone footprint and includes Hunters Point, which is unresolved under Q5’s two-boundary rule. Central Park remains ambiguous, and unmatched records stay separate. The map and charts describe May snapshots and provide no evidence that drivers switched modes.`
)
};

const _44 = (md) => {
return (
md`## Q7 · Origins, corridors, and areas for further investigation

**Which MTA detection regions, entry corridors, and TLC pickup boroughs show the largest changes, and where would closer study be most useful?**

The MTA chart ranks first-detection vehicle entries by region. Choose a complete month and, for a matched 2026 month, rank by volume or the magnitude of the change from 2025. The TLC chart compares outside pickups with inside drop-offs against the same months in 2024. Choose a service and matched window. Hover, click, or tab to a row to see exact counts.`
)
};

const _48 = function(q7Module,d3,q7Mta,q7Tlc,q1View,invalidation)
{
  const view = q7Module.createQ7(d3, q7Mta, q7Tlc, q1View.selection);
  invalidation.then(() => view.destroy());
  return view.node;
}
;

const _49 = (md) => {
return (
md`### What the comparisons show

**Fixed May example:** The MTA chart defaults to the latest complete month available within the selected date range. For the full study period, this is October 2026 compared with October 2025.

The observations below refer specifically to May 2026 compared with May 2025. To reproduce these findings, select **May** in the MTA month filter and **2026** as the comparison year. Ensure that the Q1 date range includes the complete month of May 2026.

In May 2026, the **Brooklyn detection region** recorded the most CRZ entries per day (118,830). **New Jersey** had the largest decrease from May 2025, down 6,491 entries per day (7.0%). **West Side Highway** increased 1.5%. A closer look could check whether the New Jersey decrease persisted in other matched months and which crossings contributed. The MTA labels identify detection groups. The data do not trace routes or establish where drivers started. The 2025 reference is already post-launch.

Across March–May 2026, compared with March–May 2024, combined trips with pickups in **Manhattan outside the CRZ** fell by 134,440 (4.3%), while **Brooklyn** rose by 37,324 (2.4%). For Manhattan pickups, Yellow taxi trips rose 10.8% and HVFHV trips fell 13.2%. Looking at the services separately across matched months can show whether that divergence persists. Pickup boroughs are derived from recorded taxi zones. Unclassified pickups are reported separately, and Newark Airport percentages can reflect very small counts. These are descriptive comparisons of published records.`
)
};

const _55 = (md) => {
return (
md`## Overall Findings

### Vehicle entries declined across matched spring periods

Average daily MTA vehicle entries fell from 502,623 in March–May 2025 to 486,607 in the corresponding period of 2026, a decline of 3.2% (Q1).

This change was not uniform across hours, crossings, vehicle classes, or detection regions. In March 2026, average weekday entries increased from 9,028 at 4 a.m. to 14,402 at 5 a.m., coinciding with the start of peak toll hours (Q2).

Brooklyn Bridge passenger-vehicle entries in the final complete week were 21.2% below their launch-week mean, while Lincoln Tunnel buses recorded an index of 163.1 (Q3). Seasonal differences, operational events, and detector issues should be considered when interpreting these comparisons.

### Taxi and ride-hail activity varied across the boundary

Combined taxi and ride-hail trips entering the CRZ averaged 1.7% fewer per day in March–May 2026 than in the same period of 2024. Yellow taxi trips increased, while high-volume for-hire vehicle trips declined (Q1).

Changes in combined drop-offs also varied geographically (Q4–Q5):

| Geographic group | Change in drop-offs, March–May 2026 vs. 2024 |
| --- | ---: |
| Inside the CRZ | −4.1% |
| North of 60th Street | +1.9% |
| Across the East River | +4.8% |
| Other outside zones | +10.9% |

Both adjacent groups experienced smaller percentage increases than the wider outside area. These results support continued monitoring of boundary neighborhoods but do not establish that trips were displaced by congestion pricing.

### Cycling activity and bike composition changed

Citi Bike starts inside the CRZ increased from 1.95 million in May 2024 to 2.15 million in May 2026, an increase of 10.3% (Q6).

Electric bikes accounted for 69.6% of these starts in May 2026, compared with 59.8% in May 2024. Casual rider share declined from 18.6% to 17.1%, even though the absolute number of casual starts increased.

### Regional differences remain important

Brooklyn remained the highest-volume MTA detection region in May 2026, while New Jersey recorded the largest decline from May 2025 (−7.0%).

For TLC trips entering the CRZ, recorded pickups in Manhattan outside the zone declined by 4.3%, while Brooklyn pickups increased by 2.4% between March–May 2024 and 2026 (Q7).

These regional differences demonstrate why overall traffic totals alone are insufficient for understanding changes in urban mobility.`
)
};

const _56 = (md) => {
return (
md`## Limitations

- **Data coverage:** MTA entry records begin on January 5, 2025, so a comparable pre-launch MTA baseline is unavailable. TLC comparisons cover March–May, while Citi Bike comparisons cover May only.

- **Reference periods:** The Q3 launch-week baseline compares weeks across different seasons. Seasonal variation, travel demand, and operational events may influence the observed changes.

- **Measurement:** MTA detection regions indicate where vehicle entries were recorded, rather than where trips originated. Detector issues and historical vehicle-class revisions may affect recorded counts.

- **Geographic classification:** TLC records provide taxi-zone endpoints rather than exact routes. Central Park and Long Island City/Hunters Point remain unresolved in Q5. The TLC and Citi Bike analyses also use different boundary-group definitions.

- **Station continuity:** Changes in Citi Bike station locations, identifiers, network coverage, and missing observations limit station-level comparisons across years.

- **Causal interpretation:** The datasets cover different populations and observation periods. They cannot establish whether congestion pricing caused the observed changes, whether trips relocated across the boundary, or whether individual travelers switched transportation modes.`
)
};

const _57 = (md) => {
return (
md`## Conclusion

The seven visualizations examine changes in recorded mobility patterns across time, transportation modes, and geographic areas surrounding Manhattan's Congestion Relief Zone.

MTA vehicle entries declined between the two observed spring periods, although the magnitude of change varied across crossings and vehicle classes. Taxi and ride-hail drop-offs decreased inside the CRZ and increased outside it, with greater percentage growth in the broader outside area than in the immediate boundary groups. Citi Bike starts also increased inside the zone, accompanied by a growing electric-bike share.

These findings provide a more detailed view of urban mobility than aggregate traffic statistics alone. However, establishing the effect of congestion pricing would require a comparable pre-launch baseline and an evaluation design that accounts for other changes over time.

## Recommendations

- Continue monitoring traffic by hour, crossing, and vehicle class to identify patterns that may be obscured by overall entry totals.
- Use matched calendar periods wherever possible to reduce seasonal differences between comparisons.
- Monitor neighborhoods immediately outside the CRZ at a finer geographic resolution to investigate potential boundary effects.
- Evaluate cycling infrastructure and bike availability in areas experiencing increased demand.
- Document detector faults, construction, reroutes, and other operational events alongside published traffic counts.
- Extend future analyses with comparable pre-launch data and linked trip observations to investigate causal effects, trip relocation, and transportation mode switching.

For detailed methodology, individual findings, source data, and reproducibility instructions, visit our [GitHub repository](https://github.com/Mohit555000/infovizards-congestion-pricing).`
)
};

const _50 = (md) => {
return (
md`## Sources

[MTA CRZ vehicle entries](https://data.ny.gov/d/t6yz-b64h), [NYC TLC trip records](https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page), and [Citi Bike trip histories](https://citibikenyc.com/system-data).`
)
};

const _52 = (md) => {
return (
md`## AI Use Disclosure

The research questions, choice of datasets, methodology, geographic classifications, visualization designs, and analytical observations across Milestones 2–4 were developed by the team. AI tools were used to assist with data processing, validation, visualization implementation, documentation, research, editing, and report preparation. Each team member used different AI tools to support distinct areas of the project.

### OpenAI Codex (Sol and Luna configurations) — Swati Singh

**Data preprocessing and pipeline implementation**

- Files: \`scripts/mta/\`, \`scripts/tlc/\`, \`scripts/citibike/\`, \`scripts/preprocess/\`, and the processing modules in \`src/\`.
- AI assistance: Codex drafted substantial portions of the data-processing code, including aggregation, date alignment, taxi-zone assignment, and Citi Bike data cleaning. It also assisted with debugging and refining the processing pipeline.
- Team contribution: Swati contributed to defining the reference periods, entering-trip definition, geographic classification rules, and data-cleaning requirements. The team reviewed the implementation and checked the outputs through automated validation and spot checks against source data.

**Validation and testing**

- Files: \`scripts/validate/\` and \`tests/\`.
- AI assistance: Codex drafted validation scripts and unit tests to check the consistency and reliability of the processed datasets.
- Team contribution: Swati contributed to defining validation criteria and reviewing test results. The validation process independently recomputes outputs using DuckDB and verifies file checksums. The submitted datasets were checked using npm run check.

### ChatGPT — Saakshi Narayan

**Interactive notebook and D3 visualization implementation**

- AI assistance: ChatGPT assisted with the implementation, refinement, and debugging of interactive visualization components in the Observable notebook, including chart layouts, visual encodings, tooltips, filters, and interactive behaviors.
- Areas supported: Visualization implementation across the research questions, including time-series comparisons, hourly activity patterns, vehicle-class comparisons, geographic distributions, taxi-zone analysis, and Citi Bike station visualizations.
- Team contribution: Saakshi contributed to translating the team's Milestone 2 visualization sketches and analytical requirements into interactive notebook components. The team selected the chart types, visual encodings, colors, layouts, and interaction requirements, reviewed the implementations, tested the charts in Observable, and compared displayed values against the processed datasets.

**Documentation and project presentation**

- AI assistance: ChatGPT assisted with formatting and editing the Milestone 4 report and project README, improving clarity, consistency, and organization.
- Team contribution: Saakshi contributed to organizing the project documentation and refining the presentation of the team's methodology, implementation, and findings. The original content, numerical findings, and interpretations were developed and reviewed by the team.

### Claude (Anthropic, Claude Opus 5.5) — Mohit Gangwani

**Research, report development, and analytical interpretation**

- AI assistance: Claude assisted with drafting Sections 1 (Problem Space and Motivation), 2 (Domain Questions), and 6 (Overall Findings and What They Mean) of the final report, along with the fixed-example notes. It also assisted with background research on toll rules, official first-year results, and the court ruling.
- Team contribution: Mohit contributed to reviewing and developing the report's discussion of the problem context, research questions, and overall findings. He checked background information against the linked sources, while the team reviewed the final write-up and verified that numerical findings were consistent with the notebook, processed datasets, and earlier milestone reports.

**Final report preparation**

- AI assistance: Claude assisted with PDF layout, formatting, and the preparation of the final report.
- Team contribution: Mohit contributed to organizing the final report and refining its presentation. Claude was also used to assist with drafting portions of the Milestone 2 report.

### Overall Team Review

All AI-assisted outputs were reviewed by the team. The research questions, dataset selection, methodology, analytical decisions, visualization concepts, and interpretation of results remained team-driven. Numerical findings were derived from the team's processed datasets, Observable notebook, and earlier milestone reports. Team members independently reviewed the relevant implementations, sources, and written content before submission.`
)
};

const _54 = (md) => {
return (
md`## Appendix: Data Loading and Implementation

The cells below contain the data-loading functions and D3 implementations supporting the interactive visualizations. Their outputs are hidden to keep the main notebook readable. The source code remains available for inspection and reproducibility.`
)
};

const _5 = function q1Mta(loadAttachment,FileAttachment){return(
loadAttachment(
  () => FileAttachment("q1_mta_daily.json").json()
)
)};

const _6 = function q1Tlc(loadAttachment,FileAttachment){return(
loadAttachment(
  () => FileAttachment("q1_tlc_crz_daily.json").json()
)
)};

const _8 = function q1Module(Event,ResizeObserver)
{
  // Q1 browser view and reusable daily selection state. No ingestion, fetch or D3 dependency import.
  const DAY = 86400000;
  const SERVICE_LABELS = {yellow: 'Yellow taxi', fhvhv: 'HVFHV (Uber/Lyft category)', combined: 'Both combined'};
  function parseDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error(`Invalid calendar date: ${value}`);
    const date = new Date(`${value}T00:00:00Z`);
    if (!Number.isFinite(+date) || date.toISOString().slice(0, 10) !== value) throw new Error(`Invalid calendar date: ${value}`);
    return date;
  }
  const isoDate = date => date.toISOString().slice(0, 10);
  const addDays = (date, n) => isoDate(new Date(+parseDate(date) + n * DAY));
  function count(value, name) {
    if (value !== null && (!Number.isSafeInteger(value) || value < 0)) throw new Error(`Invalid count ${name}`);
    return value;
  }
  function average(value, name) {
    if (value !== null && (!Number.isFinite(value) || value < 0)) throw new Error(`Invalid mean ${name}`);
    return value;
  }
  function buildQ1Data(mtaRows, tlcRows) {
    const mta = new Map();
    for (const row of mtaRows) {
      const date = parseDate(row.date);
      if (mta.has(row.date)) throw new Error(`Duplicate MTA date ${row.date}`);
      const valid = row.complete === true;
      const daily = count(row.crz_entries, 'crz_entries');
      const ma7 = average(row.crz_ma7, 'crz_ma7');
      if (ma7 !== null && row.ma7_complete_days !== 7) throw new Error('Incomplete MTA moving average');
      const reference = count(row.reference_entries, 'reference_entries');
      if (reference !== null && (row.reference_year !== 2025 || row.comparison_status !== 'comparable' || row.reference_date !== addDays(row.date, -364))) throw new Error('Unsupported MTA reference');
      mta.set(row.date, {...row, time: date, daily: valid ? daily : null, ma7: valid ? ma7 : null, reference: valid ? reference : null});
    }
    for (const row of mta.values()) if (row.reference !== null && mta.get(row.reference_date)?.daily !== row.reference) throw new Error('MTA reference does not match processed source row');
    const tlc = new Map();
    for (const row of tlcRows.filter(row => row.comparison_rule === 'calendar_date')) {
      parseDate(row.date);
      if (!SERVICE_LABELS[row.service]) throw new Error('Unknown TLC service');
      const key = `${row.service}:${row.date}`;
      if (tlc.has(key)) throw new Error(`Duplicate TLC calendar-date row ${key}`);
      const valid = row.coverage_status === 'complete_approved_sources';
      const daily = count(row.trips_entering_crz, 'trips_entering_crz');
      const ma7 = average(row.entering_ma7, 'entering_ma7');
      if (ma7 !== null && row.ma7_complete_days !== 7) throw new Error('Incomplete TLC moving average');
      const reference = count(row.reference_entering, 'reference_entering');
      if (reference !== null && (row.reference_year !== 2024 || row.reference_date !== `2024${row.date.slice(4)}` || row.reference_status !== 'observed')) throw new Error('Unsupported TLC reference; expected 2024 calendar date');
      tlc.set(key, {...row, time: parseDate(row.date), daily: valid ? daily : null, ma7: valid ? ma7 : null, reference: valid ? reference : null});
    }
    for (const row of tlc.values()) {
      if (row.reference !== null && tlc.get(`${row.service}:${row.reference_date}`)?.daily !== row.reference) throw new Error('TLC reference does not match 2024 row');
      if (row.service === 'combined') {
        const a = tlc.get(`yellow:${row.date}`), b = tlc.get(`fhvhv:${row.date}`);
        if (!a || !b || row.daily !== (a.daily === null || b.daily === null ? null : a.daily + b.daily)) throw new Error('Combined TLC counts do not equal component totals');
      }
    }
    const dates = [...mta.keys()].sort();
    if (dates[0] !== '2025-01-05' || dates.at(-1) !== '2026-11-07') throw new Error('Unexpected fixed Q1 MTA coverage');
    const calendar = [];
    for (let date = dates[0]; date <= dates.at(-1); date = addDays(date, 1)) calendar.push(date);
    return {mta, tlc, calendar, domain: [dates[0], dates.at(-1)]};
  }
  function panelRows(data, kind, service, start, end) {
    return data.calendar.filter(date => date >= start && date <= end).map(date => {
      const row = kind === 'mta' ? data.mta.get(date) : data.tlc.get(`${service}:${date}`);
      return row ?? {date, time: parseDate(date), daily: null, ma7: null, reference: null, reference_date: null, reference_year: null, missing_reason: kind === 'tlc' ? 'TLC covers March–May only' : 'Missing MTA observation'};
    });
  }
  function missingIntervals(rows) {
    const intervals = [];
    for (const row of rows) if (row.daily === null) {
      const last = intervals.at(-1);
      if (last && addDays(last.end, 1) === row.date) last.end = row.date;
      else intervals.push({start: row.date, end: row.date});
    }
    return intervals;
  }
  function completeMonths(start, end) {
    parseDate(start); parseDate(end);
    const months = [];
    let cursor = start.slice(0, 7) + '-01';
    while (cursor <= end) {
      const d = parseDate(cursor), next = isoDate(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1)));
      if (cursor >= start && addDays(next, -1) <= end) months.push(cursor.slice(0, 7));
      cursor = next;
    }
    return months;
  }
  function createSelectionStore(domain) {
    const [minimum, maximum] = domain; parseDate(minimum); parseDate(maximum);
    let state = {start: minimum, end: maximum, service: 'combined', daily: true, average: true, reference: true};
    const listeners = new Set();
    return {
      get: () => ({...state}),
      set(patch) {
        const next = {...state, ...patch}; parseDate(next.start); parseDate(next.end);
        if (!SERVICE_LABELS[next.service]) throw new Error('Invalid service selection');
        next.start = next.start < minimum ? minimum : next.start > maximum ? maximum : next.start;
        next.end = next.end < minimum ? minimum : next.end > maximum ? maximum : next.end;
        if (next.start > next.end) [next.start, next.end] = [next.end, next.start];
        if (JSON.stringify(next) === JSON.stringify(state)) return;
        state = next; for (const listener of listeners) listener({...state});
      },
      reset() { this.set({start: minimum, end: maximum}); },
      subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
      monthlyContext() { return {start: state.start, end: state.end, completeMonths: completeMonths(state.start, state.end), policy: 'Daily selection only. Monthly views must explicitly snap to complete supported months or warn; never silently expand a partial month.'}; }
    };
  }
  function summarize(data, service) {
    const mean = values => values.reduce((a, b) => a + b, 0) / values.length;
    const mta = [2025, 2026].map(year => {
      const rows = [...data.mta.values()].filter(r => r.date.startsWith(`${year}-`) && r.date.slice(5, 7) >= '03' && r.date.slice(5, 7) <= '05' && r.daily !== null);
      return {year, days: rows.length, mean: mean(rows.map(r => r.daily))};
    });
    const tlc = [2024, 2025, 2026].map(year => {
      const rows = [...data.tlc.values()].filter(r => r.service === service && r.period_year === year && r.daily !== null);
      return {year, days: rows.length, mean: mean(rows.map(r => r.daily))};
    });
    return {mta, tlc};
  }

  function createQ1(d3, mtaRows, tlcRows, options = {}) {
    const data = buildQ1Data(mtaRows, tlcRows), selection = createSelectionStore(data.domain);
    const root = document.createElement('section'); root.className = 'q1-app'; root.setAttribute('aria-label', 'Question 1 daily CRZ traffic');
    root.innerHTML = `<style>
  .q1-app{font:14px/1.5 system-ui,-apple-system,sans-serif;color:#172b3a;max-width:1100px;width:100%;box-sizing:border-box}
  .q1-app *{box-sizing:border-box}.q1-controls{display:flex;flex-wrap:wrap;align-items:end;gap:12px;padding:14px;background:#f3f6f8;border:1px solid #d9e2e8;border-radius:8px}
  .q1-app label{display:flex;gap:6px;align-items:center}.q1-app input,.q1-app select,.q1-app button{font:inherit;min-height:34px;border:1px solid #879aa8;border-radius:4px;padding:4px 8px;background:white;color:#172b3a}
  .q1-app input[type=checkbox]{min-height:18px;accent-color:#176783}.q1-app button{cursor:pointer}.q1-app button:hover{background:#e4edf2}.q1-app :focus-visible{outline:3px solid #316fb7;outline-offset:2px}
  .q1-options{display:flex;flex-wrap:wrap;gap:16px;padding:10px 0}.q1-range{font-weight:650;margin:10px 0 3px}.q1-selection-note{font-size:12px;color:#526474;margin:3px 0 14px}
  .q1-panel{border:1px solid #d9e2e8;border-radius:8px;margin:14px 0;padding:14px 12px 8px;background:white}.q1-panel h3{font-size:17px;margin:0 0 3px;line-height:1.3}.q1-subtitle{color:#526474;font-size:12px;margin:0 0 7px}
  .q1-legend{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:12px}.q1-legend span{display:flex;align-items:center;gap:6px}.q1-legend i{width:24px;border-top:2px solid;display:inline-block}.q1-legend i.mean{border-top-width:4px}.q1-legend i.ref{border-top-style:dashed}.q1-legend [data-hidden=true]{opacity:.4}
  .q1-app svg{width:100%;height:auto;display:block;overflow:visible;font:11px system-ui,sans-serif}.q1-app .domain{stroke:#b1bfc8}.q1-app .tick line{stroke:#dfe6eb}.q1-app .tick text{fill:#526474}.q1-coverage{font-size:12px;margin:0;color:#526474}
  .q1-overview{margin:14px 0}.q1-overview h3{font-size:14px;margin:0}.q1-overview .selection{fill:#126a86;fill-opacity:.17;stroke:#126a86}.q1-overview .handle{fill:#126a86}
  .q1-hover-readout{font-size:12px;color:#526474;margin:4px 0 0;min-height:19px}.q1-tooltip{position:fixed;z-index:10000;max-width:310px;padding:11px 13px;background:#152b3b;color:white;border-radius:6px;box-shadow:0 4px 18px #0003;pointer-events:none;font:12px/1.6 system-ui,sans-serif;overflow-wrap:anywhere}.q1-tooltip[hidden]{display:none}.q1-tooltip strong{display:block;font-size:13px}.q1-tooltip dl{display:grid;grid-template-columns:auto auto;gap:0 14px;margin:5px 0}.q1-tooltip dd{margin:0;text-align:right;font-variant-numeric:tabular-nums}.q1-tooltip p{margin:4px 0 0}
  .q1-analysis{border-left:3px solid #176783;padding:0 0 0 14px;margin:20px 0}.q1-analysis h3{font-size:16px;margin:0 0 7px}.q1-analysis p{margin:8px 0}.q1-app .q1-no-data{fill:#526474;font-size:12px}
  </style>
  <div class="q1-controls">
  <label>From <input name="start" type="date" aria-label="Selected start date"></label>
  <label>Through <input name="end" type="date" aria-label="Selected end date"></label>
  <label>TLC service <select name="service" aria-label="TLC service"><option value="combined">Both combined</option><option value="yellow">Yellow taxi</option><option value="fhvhv">HVFHV (Uber/Lyft category)</option></select></label>
  <button type="button" data-action="reset">Reset dates</button>
  <button type="button" data-action="2025">Mar–May 2025</button><button type="button" data-action="2026">Mar–May 2026</button>
  </div>
  <div class="q1-overview"><h3>Drag the timeline brush to select dates for both subplots</h3><svg aria-label="Overview timeline; drag to brush a date range" role="img"></svg></div>
  <p class="q1-range" aria-live="polite"></p><p class="q1-selection-note">Use the brush, date fields, or presets to set the shared dates. Moving averages retain their original seven-day windows. Downstream views use whole supported months or weeks within the selection.</p>
  <div class="q1-options" role="group" aria-label="Displayed series">
  <label><input name="daily" type="checkbox" checked>Daily values</label><label><input name="average" type="checkbox" checked>Seven-day average</label><label><input name="reference" type="checkbox" checked>Reference line</label>
  </div>
  <div class="q1-panel" data-panel="mta"><h3>A · MTA vehicle entries into the CRZ</h3><p class="q1-subtitle">MTA entry records begin January 5, 2025, when congestion pricing started, so no 2024 MTA comparison is available. The dashed 2025 reference aligns the same weekday 364 days earlier, starting January 4, 2026.</p><div class="q1-legend"></div><svg aria-label="MTA daily vehicle entries and seven-day average" role="img"></svg><p class="q1-coverage"></p><p class="q1-hover-readout" aria-live="polite">Hover over the plot, or focus it and use Left/Right arrows to inspect a day.</p></div>
  <div class="q1-panel" data-panel="tlc"><h3>B · Taxi and ride-hail trips entering the CRZ</h3><p class="q1-subtitle">Recorded trips/day: known outside pickup and inside drop-off, assigned to drop-off date. Dashed 2024 daily reference aligns to the same calendar date in each post year.</p><div class="q1-legend"></div><svg aria-label="TLC daily entering trips with 2024 calendar-date reference" role="img"></svg><p class="q1-coverage"></p><p class="q1-hover-readout" aria-live="polite">Hover over the plot, or focus it and use Left/Right arrows to inspect a day.</p></div>
  <article class="q1-analysis"><h3>What the observed data shows</h3><div></div></article>`;
    // Expose a conventional input value plus a reusable explicit store for future questions.
    root.value = selection.get();
    const tooltip = document.createElement('div'); tooltip.className = 'q1-tooltip'; tooltip.setAttribute('role', 'tooltip'); tooltip.hidden = true; root.append(tooltip);
    const controls = Object.fromEntries([...root.querySelectorAll('input,select')].map(input => [input.name, input]));
    for (const name of ['start', 'end']) {
      controls[name].min = data.domain[0]; controls[name].max = data.domain[1];
      controls[name].addEventListener('change', () => { if (controls[name].value) selection.set({[name]: controls[name].value}); else controls[name].value = selection.get()[name]; });
    }
    controls.service.addEventListener('change', () => selection.set({service: controls.service.value}));
    for (const name of ['daily', 'average', 'reference']) controls[name].addEventListener('change', () => selection.set({[name]: controls[name].checked}));
    root.querySelector('[data-action=reset]').addEventListener('click', () => selection.reset());
    for (const year of [2025, 2026]) root.querySelector(`[data-action="${year}"]`).addEventListener('click', () => selection.set({start: `${year}-03-01`, end: `${year}-05-31`}));
    const number = d3.format(',.0f'), meanNumber = d3.format(',.2f'), pct = d3.format('+.1f');
    const dayLabel = date => d3.utcFormat('%b %-d, %Y')(parseDate(date));
    const panels = {};
    let currentWidth = 0, syncingBrush = false, disposed = false, resizeFrame;
    const margin = {top: 34, right: 18, bottom: 40, left: 72}, height = 276;
    const hideTooltip = () => { tooltip.hidden = true; for (const p of Object.values(panels)) p.cursor.attr('display', 'none'); };
    for (const kind of ['mta', 'tlc']) {
      const container = root.querySelector(`[data-panel=${kind}]`), svg = d3.select(container.querySelector('svg'));
      const color = kind === 'mta' ? '#176783' : '#b34b0c', referenceColor = kind === 'mta' ? '#6b596d' : '#67569a';
      const panel = {container, svg, color, referenceColor, rows: [], hoverIndex: 0}; panels[kind] = panel;
      panel.grid = svg.append('g').attr('class', 'grid'); panel.gaps = svg.append('g').attr('class', 'missing-regions');
      panel.lines = svg.append('g').attr('class', 'series'); panel.points = svg.append('g').attr('class', 'isolated-values');
      panel.xAxis = svg.append('g'); panel.yAxis = svg.append('g');
      panel.unit = svg.append('text').attr('fill', '#526474').attr('font-size', 11);
      panel.noData = svg.append('text').attr('class', 'q1-no-data').attr('text-anchor', 'middle');
      panel.cursor = svg.append('line').attr('stroke', '#263e50').attr('stroke-dasharray', '2,3').attr('display', 'none').attr('pointer-events', 'none');
      panel.overlay = svg.append('rect').attr('fill', 'transparent').attr('tabindex', 0).attr('role', 'slider').attr('aria-label', `${kind==='mta'?'MTA':'TLC'} inspect date with arrow keys`);
      const legend = d3.select(container.querySelector('.q1-legend'));
      legend.selectAll('span').data([
        {key: 'daily', label: 'Daily', color, style: ''}, {key: 'average', label: 'Seven-day mean', color, style: 'mean'},
        {key: 'reference', label: kind === 'mta' ? '2025 daily · 364-day alignment' : '2024 daily · calendar-date alignment', color: referenceColor, style: 'ref'}
      ]).join('span').attr('data-series', d => d.key).each(function(d) { d3.select(this).append('i').attr('class', d.style).style('border-color', d.color); d3.select(this).append('span').text(d.label); });
      panel.overlay.on('pointermove', event => {
        const [x] = d3.pointer(event, svg.node()), date = isoDate(new Date(Math.round(+panel.x.invert(x) / DAY) * DAY));
        panel.hoverIndex = Math.max(0, Math.min(panel.rows.length - 1, panel.rows.findIndex(r => r.date >= date)));
        if (date > panel.rows.at(-1)?.date) panel.hoverIndex = panel.rows.length - 1;
        showTooltip(kind, panel.rows[panel.hoverIndex], event);
      }).on('pointerleave', hideTooltip).on('blur', hideTooltip).on('focus', event => showTooltip(kind, panel.rows[panel.hoverIndex], event)).on('keydown', event => {
        if (!['ArrowLeft','ArrowRight','Home','End','Escape'].includes(event.key)) return;
        event.preventDefault(); if (event.key === 'Escape') { hideTooltip(); return; }
        panel.hoverIndex = event.key === 'Home' ? 0 : event.key === 'End' ? panel.rows.length - 1 : Math.max(0, Math.min(panel.rows.length - 1, panel.hoverIndex + (event.key === 'ArrowRight' ? 1 : -1)));
        showTooltip(kind, panel.rows[panel.hoverIndex], event);
      });
    }
    const overview = d3.select(root.querySelector('.q1-overview svg'));
    const overviewLine = overview.append('path').attr('fill', 'none').attr('stroke', '#587f92').attr('stroke-width', 1);
    const overviewAxis = overview.append('g'), brushGroup = overview.append('g').attr('class', 'q1-brush');
    let overviewScale, brush;
    function showTooltip(kind, row, event) {
      if (!row) return;
      const p = panels[kind], state = selection.get();
      const source = kind === 'mta' ? 'MTA · vehicle-entry events' : `TLC · ${SERVICE_LABELS[state.service]}`;
      const fields = [['Daily count', row.daily === null ? 'Unavailable · not zero' : number(row.daily)], ['Seven-day mean', row.ma7 === null ? 'Unavailable · needs 7 complete days' : meanNumber(row.ma7)]];
      if (row.reference !== null) fields.push([`${row.reference_year} reference`, number(row.reference)], ['Reference date', dayLabel(row.reference_date)], ['Change vs reference', (row.yoy_pct ?? row.pct_change) === null || (row.yoy_pct ?? row.pct_change) === undefined ? 'Unavailable' : `${pct(row.yoy_pct ?? row.pct_change)}%`]);
      else fields.push(['Reference', kind === 'mta' ? 'No supported 2025 reference' : 'No supported 2024 reference']);
      tooltip.replaceChildren();
      const title = document.createElement('strong'); title.textContent = dayLabel(row.date); tooltip.append(title);
      const label = document.createElement('div'); label.textContent = source; tooltip.append(label);
      const dl = document.createElement('dl'); for (const [key, value] of fields) { const dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = key; dd.textContent = value; dl.append(dt, dd); } tooltip.append(dl);
      if (kind === 'mta' && row.quality_flags?.length) { const flags = document.createElement('p'); flags.textContent = `Source flags: ${row.quality_flags.join(', ')}`; tooltip.append(flags); }
      tooltip.dataset.date = row.date; tooltip.dataset.daily = row.daily ?? ''; tooltip.dataset.ma7 = row.ma7 ?? ''; tooltip.dataset.reference = row.reference ?? '';
      tooltip.hidden = false;
      const bounds = p.svg.node().getBoundingClientRect();
      const x = Number.isFinite(event.clientX) && event.clientX > 0 ? event.clientX : bounds.left + p.x(row.time) * bounds.width / currentWidth;
      const y = Number.isFinite(event.clientY) && event.clientY > 0 ? event.clientY : bounds.top + 90;
      const box = tooltip.getBoundingClientRect();
      tooltip.style.left = `${Math.max(8, Math.min(window.innerWidth - box.width - 8, x + 14))}px`;
      tooltip.style.top = `${Math.max(8, Math.min(window.innerHeight - box.height - 8, y + 14))}px`;
      p.cursor.attr('display', null).attr('x1', p.x(row.time)).attr('x2', p.x(row.time)).attr('y1', margin.top).attr('y2', height - margin.bottom);
      p.overlay.attr('aria-valuetext', `${row.date}: ${row.daily === null ? 'Unavailable' : number(row.daily)}`);
      p.container.querySelector('.q1-hover-readout').textContent = `${dayLabel(row.date)} · ${row.daily === null ? 'No observation; not zero' : `${number(row.daily)} ${kind === 'mta' ? 'vehicle entries' : 'entering trips'}`}`;
    }
    function drawPanel(kind, width, state) {
      const p = panels[kind];
      p.container.querySelector('.q1-hover-readout').textContent = 'Hover over the plot, or focus it and use Left/Right arrows to inspect a day.';
      p.overlay.attr('aria-valuetext', 'No day selected; use arrow keys to inspect');
      p.rows = panelRows(data, kind, state.service, state.start, state.end); p.hoverIndex = 0;
      p.x = d3.scaleUtc().domain([parseDate(state.start), parseDate(addDays(state.end, 1))]).range([margin.left, width - margin.right]);
      const visible = p.rows.flatMap(r => [state.daily ? r.daily : null, state.average ? r.ma7 : null, state.reference ? r.reference : null]).filter(v => v !== null);
      const y = d3.scaleLinear().domain([0, d3.max(visible) || 1]).nice().range([height - margin.bottom, margin.top]);
      p.svg.attr('viewBox', `0 0 ${width} ${height}`);
      const format = +parseDate(state.end) - +parseDate(state.start) > 180 * DAY ? d3.utcFormat('%b %Y') : d3.utcFormat('%b %-d');
      const lastDate = parseDate(state.end);
      const ticks = p.rows.length === 1 ? [lastDate] : p.x.ticks(width > 650 ? 7 : 3).filter(date => date <= lastDate);
      p.xAxis.attr('transform', `translate(0,${height - margin.bottom})`).call(d3.axisBottom(p.x).tickValues(ticks).tickFormat(format).tickSizeOuter(0));
      p.yAxis.attr('transform', `translate(${margin.left},0)`).call(d3.axisLeft(y).ticks(4).tickFormat(number).tickSizeOuter(0));
      p.grid.attr('transform', `translate(${margin.left},0)`).call(d3.axisLeft(y).ticks(4).tickSize(-(width - margin.left - margin.right)).tickFormat('')).call(g => g.select('.domain').remove());
      p.unit.attr('x', margin.left).attr('y', 17).text(kind === 'mta' ? 'Vehicle-entry events/day' : 'Entering trips/day');
      const gaps = missingIntervals(p.rows);
      p.gaps.selectAll('rect').data(gaps).join('rect').attr('x', d => p.x(parseDate(d.start))).attr('y', margin.top).attr('width', d => Math.max(0, p.x(parseDate(addDays(d.end, 1))) - p.x(parseDate(d.start)))).attr('height', height - margin.bottom - margin.top).attr('fill', '#edf1f4');
      const series = [{key: 'daily', field: 'daily', color: p.color, width: 1, opacity: .55}, {key: 'average', field: 'ma7', color: p.color, width: 2.8, opacity: 1}, {key: 'reference', field: 'reference', color: p.referenceColor, width: 1.4, opacity: .9, dash: '6,4'}].filter(s => state[s.key]);
      p.lines.selectAll('path').data(series, s => s.key).join('path').attr('data-series', s => s.key).attr('fill', 'none').attr('stroke', s => s.color).attr('stroke-width', s => s.width).attr('stroke-opacity', s => s.opacity).attr('stroke-dasharray', s => s.dash ?? null).attr('d', s => d3.line().defined(r => r[s.field] !== null).x(r => p.x(r.time)).y(r => y(r[s.field]))(p.rows));
      const isolated = series.flatMap(s => p.rows.flatMap((row, index) => {
        const value = row[s.field];
        if (value === null || p.rows[index - 1]?.[s.field] != null || p.rows[index + 1]?.[s.field] != null) return [];
        return [{key: `${s.key}:${row.date}`, time: row.time, value, color: s.color, opacity: s.opacity}];
      }));
      p.points.selectAll('circle').data(isolated, d => d.key).join('circle')
        .attr('cx', d => p.x(d.time)).attr('cy', d => y(d.value)).attr('r', 3)
        .attr('fill', d => d.color).attr('fill-opacity', d => d.opacity);
      const observed = p.rows.filter(r => r.daily !== null).length, references = p.rows.filter(r => r.reference !== null).length;
      p.noData.attr('x', (margin.left + width - margin.right) / 2).attr('y', height / 2).text(!observed ? 'No observations in this selected interval' : !series.length ? 'Select at least one display option above' : '');
      p.container.querySelector('.q1-coverage').textContent = kind === 'mta' ? `${observed}/${p.rows.length} selected dates observed; ${references} supported 2025 reference dates.` : `${SERVICE_LABELS[state.service]} · ${observed}/${p.rows.length} selected dates observed; ${references} matched 2024 dates. Coverage: March–May 2025 and 2026 only; gray periods are unavailable.`;
      p.overlay.attr('x', margin.left).attr('y', margin.top).attr('width', width - margin.left - margin.right).attr('height', height - margin.top - margin.bottom).attr('aria-valuemin', 0).attr('aria-valuemax', p.rows.length - 1);
      d3.select(p.container).selectAll('.q1-legend > span').attr('data-hidden', d => !state[d.key]);
    }
    function render() {
      if (disposed) return;
      hideTooltip(); const state = selection.get();
      const width = Math.max(340, Math.min(root.getBoundingClientRect().width || options.width || 940, 1100)); currentWidth = width;
      controls.start.value = state.start; controls.end.value = state.end; controls.service.value = state.service;
      for (const key of ['daily','average','reference']) controls[key].checked = state[key];
      root.querySelector('.q1-range').textContent = `Selected: ${dayLabel(state.start)} – ${dayLabel(state.end)} · inclusive calendar dates`;
      for (const kind of ['mta','tlc']) drawPanel(kind, width, state);
      overview.attr('viewBox', `0 0 ${width} 96`);
      overviewScale = d3.scaleUtc().domain([parseDate(data.domain[0]), parseDate(addDays(data.domain[1], 1))]).range([margin.left, width - margin.right]);
      const overviewY = d3.scaleLinear().domain([0, d3.max([...data.mta.values()], r => r.daily)]).range([62, 8]);
      overviewLine.attr('d', d3.line().defined(r => r.daily !== null).x(r => overviewScale(r.time)).y(r => overviewY(r.daily))([...data.mta.values()]));
      overviewAxis.attr('transform', 'translate(0,66)').call(d3.axisBottom(overviewScale).ticks(width > 650 ? 7 : 3).tickFormat(d3.utcFormat('%b %Y')).tickSizeOuter(0));
      brush = d3.brushX().extent([[margin.left, 3], [width - margin.right, 65]]).on('brush end', event => {
        if (syncingBrush) return;
        if (!event.selection) { if (event.type === 'end') selection.reset(); return; }
        const [a, b] = event.selection.map(overviewScale.invert);
        const start = isoDate(new Date(Math.floor(+a / DAY) * DAY)), end = isoDate(new Date(Math.max(Math.floor(+a / DAY), Math.ceil(+b / DAY) - 1) * DAY));
        selection.set({start, end});
      });
      syncingBrush = true; brushGroup.call(brush).call(brush.move, [overviewScale(parseDate(state.start)), overviewScale(parseDate(addDays(state.end, 1)))]); syncingBrush = false;
      const s = summarize(data, state.service), mChange = 100 * (s.mta[1].mean - s.mta[0].mean) / s.mta[0].mean;
      root.querySelector('.q1-analysis > div').innerHTML = `<p>Panel A measures MTA first-detected vehicle-entry events, excluding the separate excluded-roadway count. Across the same March–May windows (92 days each), daily entries averaged <strong>${number(s.mta[0].mean)} in 2025</strong> and <strong>${number(s.mta[1].mean)} in 2026</strong> (${pct(mChange)}%). The dashed line is the processed 2025 same-weekday reference shifted 364 days; it is not a pre-toll baseline.</p><p>Panel B measures recorded <strong>${SERVICE_LABELS[state.service]}</strong> trips with a known outside pickup and an inside-CRZ drop-off. March–May mean entering trips/day were <strong>${number(s.tlc[0].mean)} in 2024</strong>, <strong>${number(s.tlc[1].mean)} in 2025</strong> and <strong>${number(s.tlc[2].mean)} in 2026</strong>. Post-period dates compare with the same calendar dates of 2024 in both years. This is calendar-date alignment, not weekday matching. These summary means describe the full processed March–May windows, regardless of the brush.</p><p>These are different measures on separate vertical scales. Trips are not equivalent to MTA vehicle entries or unique travelers. TLC coverage is limited to March–May; the seven-day mean is unavailable until seven consecutive complete dates exist. TLC uses an official taxi-zone endpoint approximation rather than observed road crossings; unknown origins remain separately counted. Source-submission, detector and timestamp limitations remain. Matched dates and descriptive differences do not identify a causal pricing effect or individual mode switching.</p>`;
      root.value = state; root.dispatchEvent(new Event('input', {bubbles: true}));
    }
    const unsubscribe = selection.subscribe(render);
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => {
      const width = Math.max(340, Math.min(root.getBoundingClientRect().width || 940, 1100));
      if (Math.abs(width - currentWidth) < 1) return;
      cancelAnimationFrame(resizeFrame); resizeFrame = requestAnimationFrame(render);
    });
    observer?.observe(root); render();
    return {node: root, selection, data, destroy() { disposed = true; unsubscribe(); observer?.disconnect(); cancelAnimationFrame(resizeFrame); hideTooltip(); }};
  }
  return {createQ1};
}
;

const _9 = function q1View(q1Module,d3,q1Mta,q1Tlc,invalidation)
{
  const view = q1Module.createQ1(d3, q1Mta, q1Tlc);
  invalidation.then(() => view.destroy());
  return view;
}
;

const _13 = function q2Mta(loadAttachment,FileAttachment){return(
loadAttachment(
  () => FileAttachment("q2_mta_hour_weekday.json").json()
)
)};

const _14 = function q2Tlc(loadAttachment,FileAttachment){return(
loadAttachment(
  () => FileAttachment("q2_tlc_hour_profile.json").json()
)
)};

const _15 = function q2Module(Option,ResizeObserver)
{
  // Q2 consumes validated monthly aggregates and the Q1 inclusive date selection.
  const HOURS = Array.from({length: 24}, (_, hour) => hour);
  const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const DAYS = WEEKDAYS.map((_, index) => index + 1);
  const YEARS = [2025, 2026];
  const SERVICES = {combined: 'Both combined', yellow: 'Yellow taxi', fhvhv: 'HVFHV (Uber/Lyft category)'};
  const DAY_GROUPS = {
    weekday: DAYS.slice(0, 5),
    weekend: DAYS.slice(5),
    ...Object.fromEntries(DAYS.map(day => [day, [day]]))
  };
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const MODES = {2025: '2025 observed', 2026: '2026 observed', difference: '2026 − 2025 difference'};
  const SERIES = {
    2024: {color: '#67569a', dash: '7 4', label: '2024 reference'},
    2025: {color: '#176783', dash: '2 3', label: '2025'},
    2026: {color: '#b34b0c', dash: null, label: '2026'}
  };
  const monthName = month => MONTHS[Number(month) - 1];
  const periodName = window => {
    const months = window.split(',');
    return months.length === 1 ? monthName(months[0]) : `${monthName(months[0])}–${monthName(months.at(-1))}`;
  };
  const hourLabel = hour => String(hour).padStart(2, '0') + ':00';
  const hourRange = hour => `${hourLabel(hour)}–${hourLabel(hour + 1)}`;
  const daysLabel = group => group === 'weekday' ? 'Weekdays' : group === 'weekend' ? 'Weekends' : WEEKDAYS[Number(group) - 1];
  const peakStart = day => day <= 5 ? 5 : 9;
  const tollPeriod = (day, hour) => hour >= peakStart(day) && hour < 21 ? 'Peak' : 'Overnight';
  const gridKey = (day, hour) => `${day}/${hour}`;
  const mtaKey = (year, month) => `${year}-${month}`;
  const tlcKey = (window, service, year) => `${window}/${service}/${year}`;

  function addToGrid(grids, group, row) {
    if (!DAYS.includes(row.iso_weekday) || !HOURS.includes(row.hour)) throw new Error(`Invalid Q2 weekday/hour in ${group}`);
    if (!grids.has(group)) grids.set(group, new Map());
    const grid = grids.get(group);
    const key = gridKey(row.iso_weekday, row.hour);
    if (grid.has(key)) throw new Error(`Duplicate Q2 cell in ${group}: ${key}`);
    grid.set(key, row);
  }

  function buildQ2Data(mtaRows, tlcRows) {
    const mta = new Map(), tlc = new Map();
    for (const row of mtaRows) {
      if (row.view_mode !== 'observed' || row.toll_window !== tollPeriod(row.iso_weekday, row.hour)) throw new Error('Unsupported MTA Q2 schema or toll period');
      addToGrid(mta, mtaKey(row.post_year, row.window_id), row);
    }
    for (const row of tlcRows) {
      if (row.reference_year !== 2024 || row.comparison_rule !== 'same_calendar_months_reference_2024') throw new Error('Unsupported TLC Q2 reference');
      addToGrid(tlc, tlcKey(row.window_id, row.service, row.year), row);
    }
    if (!mta.size || !tlc.size) throw new Error('Missing Q2 monthly aggregates');
    return {
      mta,
      tlc,
      tlcWindows: [...new Set(tlcRows.map(row => row.window_id))],
      entryMax: mtaRows.reduce((max, row) => Math.max(max, row.avg_entries_per_day ?? 0), 0),
      differenceMax: mtaRows.reduce((max, row) => Math.max(max, Math.abs(row.difference_entries_per_day ?? 0)), 0)
    };
  }

  function mtaCells(data, mode, month) {
    const year = mode === 'difference' ? 2026 : Number(mode);
    const grid = data.mta.get(mtaKey(year, month));
    const reference = data.mta.get(mtaKey(2025, month));
    return DAYS.flatMap(day => HOURS.map(hour => {
      const key = gridKey(day, hour);
      const row = grid?.get(key);
      const ref = mode === 'difference' ? reference?.get(key) : null;
      const value = mode === 'difference'
        ? row?.quality_status === 'observed' && ref?.quality_status === 'observed' && row.reference_year === 2025
          ? row.difference_entries_per_day ?? null : null
        : row?.avg_entries_per_day ?? null;
      return {day, hour, row, ref, value, toll: row?.toll_window ?? tollPeriod(day, hour)};
    }));
  }

  function q2Windows(data, completeMonths) {
    const selected = new Set(completeMonths);
    const observed = year => [...selected].filter(key => key.startsWith(year + '-') && data.mta.has(key)).sort().map(key => key.slice(5));
    const mta = Object.fromEntries(YEARS.map(year => [year, observed(year)]));
    mta.difference = mta[2026].filter(month => mtaCells(data, 'difference', month).some(cell => cell.value !== null));
    const tlc = data.tlcWindows.map(window => ({
      window,
      years: YEARS.filter(year => window.split(',').every(month => selected.has(mtaKey(year, month))) &&
        Object.keys(SERVICES).some(service => data.tlc.has(tlcKey(window, service, year))))
    })).filter(period => period.years.length > 0);
    return {mta, tlc};
  }

  function tlcProfile(data, window, service, year, group) {
    const days = DAY_GROUPS[group];
    if (!days) throw new Error(`Unsupported TLC day group: ${group}`);
    const grid = data.tlc.get(tlcKey(window, service, year));
    const rows = HOURS.map(hour => {
      const cells = days.map(day => grid?.get(gridKey(day, hour)));
      const nDays = cells.reduce((sum, cell) => sum + (cell?.n_days ?? 0), 0);
      const expectedDays = cells.every(cell => Number.isInteger(cell?.expected_days))
        ? cells.reduce((sum, cell) => sum + cell.expected_days, 0) : null;
      const complete = cells.every(cell => cell?.coverage_status === 'complete_approved_sources' &&
        Number.isSafeInteger(cell.trips_entering) && cell.trips_entering >= 0 && cell.n_days === cell.expected_days);
      const count = complete ? cells.reduce((sum, cell) => sum + cell.trips_entering, 0) : null;
      const average = count !== null && nDays > 0 ? count / nDays : null;
      return {year, hour, count, nDays, expectedDays, average};
    });
    const peak = rows.every(row => row.average !== null) ? Math.max(...rows.map(row => row.average)) : null;
    return {
      year, peak,
      rows: rows.map(row => ({...row, normalized: peak > 0 ? 100 * (row.average / peak) : null}))
    };
  }

  function q2Examples(data) {
    const rows = mtaCells(data, '2026', '03');
    const observedMean = (hour, group) => {
      const selected = rows.filter(cell => cell.hour === hour && DAY_GROUPS[group].includes(cell.day));
      if (selected.some(cell => cell.value === null)) return null;
      const nDays = selected.reduce((sum, cell) => sum + cell.row.n_days, 0);
      return nDays ? selected.reduce((sum, cell) => sum + cell.row.entries, 0) / nDays : null;
    };
    return {
      weekdayOpening: [4, 5].map(hour => observedMean(hour, 'weekday')),
      weekendOpening: [8, 9].map(hour => observedMean(hour, 'weekend')),
      weekdayClosing: [20, 21].map(hour => observedMean(hour, 'weekday')),
      tlcWeekdayPeaks: [2024, ...YEARS].map(year => {
        const profile = tlcProfile(data, '03,04,05', 'combined', year, 'weekday');
        return profile.rows.find(row => row.normalized === 100);
      })
    };
  }

  function createQ2(d3, mtaRows, tlcRows, sharedDates) {
    const data = buildQ2Data(mtaRows, tlcRows);
    const root = document.createElement('section');
    root.className = 'q2-app';
    root.setAttribute('aria-label', 'Question 2 hourly and weekday traffic');
    root.innerHTML = `<style>
  .q2-app{font:14px/1.5 system-ui,-apple-system,sans-serif;color:#172b3a;max-width:1100px;width:100%;box-sizing:border-box}
  .q2-app *{box-sizing:border-box}.q2-panel{border:1px solid #d9e2e8;border-radius:8px;margin:14px 0;padding:14px 12px;background:white}
  .q2-panel h3,.q2-analysis h3{font-size:17px;margin:0 0 4px;line-height:1.3}.q2-subtitle,.q2-status,.q2-reading{color:#526474;font-size:12px;margin:5px 0}
  .q2-controls{display:flex;flex-wrap:wrap;gap:8px 14px;padding:10px;background:#f3f6f8;border:1px solid #d9e2e8;border-radius:6px;margin:9px 0}
  .q2-app label{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.q2-app select{font:inherit;min-height:34px;border:1px solid #879aa8;border-radius:4px;padding:4px 6px;background:white;color:#172b3a;max-width:100%}
  .q2-app :focus-visible{outline:2px solid #316fb7;outline-offset:2px}.q2-app svg{width:100%;height:auto;display:block;font:11px system-ui,sans-serif}.q2-app .tick text{fill:#526474}.q2-app .tick line,.q2-app .domain{stroke:#b1bfc8}
  .q2-legend{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;font-size:12px;color:#344b5b}.q2-legend i{display:inline-block;vertical-align:middle;width:24px;margin-right:5px}.q2-scale{height:9px;width:min(135px,32vw);border:1px solid #b1bfc8}.q2-swatch{height:10px;border:1px solid #b1bfc8;background:repeating-linear-gradient(135deg,#eef1f4 0 3px,#a9b7c2 3px 4px)}
  .q2-tip{position:fixed;z-index:10000;max-width:min(385px,calc(100vw - 16px));padding:10px 12px;border-radius:6px;background:#152b3b;color:#fff;font:12px/1.55 system-ui,sans-serif;pointer-events:none;box-shadow:0 4px 18px #0003}
  .q2-tip strong{display:block;margin-bottom:4px}.q2-tip div{margin:3px 0}.q2-analysis{border-left:3px solid #176783;padding:0 0 0 14px;margin:20px 0}.q2-analysis p{margin:7px 0}
  .q2-app [hidden]{display:none!important}.q2-cell,.q2-day{cursor:pointer}.q2-day{fill:#172b3a}
  </style>
  <p class="q2-status" data-text="brush" aria-live="polite"></p>
  <section class="q2-panel" data-panel="mta">
    <h3>A · MTA vehicle entries by weekday and hour</h3>
    <p class="q2-subtitle">Average vehicle entries per observed weekday-date in each hour. Peak starts at 05:00 on weekdays and 09:00 on weekends. At 21:00 the overnight period starts on every day.</p>
    <div class="q2-controls">
      <label>MTA view <select name="mode"></select></label>
      <label>MTA month <select name="month"></select></label>
    </div>
    <p class="q2-status" data-text="mta" aria-live="polite"></p>
    <div class="q2-legend" data-legend="mta"></div>
    <svg class="q2-mta" aria-label="MTA hourly heatmap, Monday to Sunday" role="group"></svg>
    <p class="q2-reading" data-reading="mta" aria-live="polite"></p>
  </section>
  <section class="q2-panel" data-panel="tlc">
    <h3>B · TLC entering trips by drop-off hour</h3>
    <p class="q2-subtitle">Each line uses its own peak hourly mean as 100%. March–May windows compare the same calendar months with 2024. Shading marks MTA clock boundaries for context.</p>
    <div class="q2-controls">
      <label>TLC window <select name="window"></select></label>
      <label>TLC service <select name="service"></select></label>
      <label>TLC days <select name="days"></select></label>
    </div>
    <p class="q2-status" data-text="tlc" aria-live="polite"></p>
    <div class="q2-legend" data-legend="tlc"></div>
    <svg class="q2-tlc" aria-label="TLC normalized trips by drop-off hour" role="group"></svg>
    <p class="q2-reading" data-reading="tlc" aria-live="polite"></p>
  </section>
  <article class="q2-analysis"><h3>What the observed data shows</h3><div></div></article>
  <div class="q2-tip" role="tooltip" hidden></div>`;

    const controls = Object.fromEntries([...root.querySelectorAll('select')].map(select => [select.name, select]));
    const text = name => root.querySelector(`[data-text="${name}"]`);
    const reading = name => root.querySelector(`[data-reading="${name}"]`);
    const mtaSvg = d3.select(root.querySelector('.q2-mta'));
    const tlcSvg = d3.select(root.querySelector('.q2-tlc'));
    const mtaLegend = root.querySelector('[data-legend=mta]');
    const tlcLegend = root.querySelector('[data-legend=tlc]');
    const tip = root.querySelector('.q2-tip');
    const integer = d3.format(',d'), mean = d3.format(',.1f'), signed = d3.format('+,.1f');
    const observedScale = d3.scaleSequential(d3.interpolateBlues).domain([0, Math.ceil(data.entryMax / 5000) * 5000 || 1]);
    const span = Math.ceil(data.differenceMax / 500) * 500 || 1;
    const changeScale = d3.scaleDiverging([-span, 0, span], value => d3.interpolatePuOr(1 - value));
    const preferred = {mode: '2026', month: '03', window: '03,04,05', service: 'combined', days: 'weekday'};
    const mtaHint = 'Hover or use the arrow keys on a cell for counts and exposure. Select a cell to show its weekday in the TLC profile.';
    const tlcHint = 'Hover or use the arrow keys on the plot for hourly counts, eligible dates and percentages.';
    let available, lastDates, width = 0, frame, disposed = false;

    function setOptions(select, entries, value) {
      select.replaceChildren(...entries.map(([id, label, disabled = false]) => {
        const option = new Option(label, id);
        option.disabled = disabled;
        return option;
      }));
      select.value = value ?? '';
      select.disabled = value == null;
    }

    function hideTip() { tip.hidden = true; }
    function showTip(title, lines, event, target, output) {
      output.textContent = [title, ...lines].join(' · ');
      if (!event.type.startsWith('pointer')) return;
      const heading = document.createElement('strong');
      heading.textContent = title;
      tip.replaceChildren(heading, ...lines.map(line => {
        const item = document.createElement('div');
        item.textContent = line;
        return item;
      }));
      tip.hidden = false;
      const bounds = target.getBoundingClientRect(), box = tip.getBoundingClientRect();
      tip.style.left = `${Math.max(8, Math.min(window.innerWidth - box.width - 8, (event.clientX || bounds.left) + 12))}px`;
      tip.style.top = `${Math.max(8, Math.min(window.innerHeight - box.height - 8, (event.clientY || bounds.top) + 12))}px`;
    }

    function xAxis(svg, x, y) {
      const tickHours = width > 670 ? [...HOURS, 24] : [0, 5, 9, 12, 15, 18, 21, 24];
      svg.append('g').attr('transform', `translate(0,${y})`)
        .call(d3.axisBottom(x).tickValues(tickHours).tickFormat(hour => String(hour).padStart(2, '0')).tickSize(4).tickSizeOuter(0));
      svg.append('text').attr('x', (x(0) + x(24)) / 2).attr('y', y + 34).attr('text-anchor', 'middle')
        .attr('fill', '#526474').text('Hour starting, New York local time');
    }

    function tollRules(svg, x, segments) {
      svg.append('g').attr('pointer-events', 'none').selectAll('line').data(segments).join('line')
        .attr('x1', d => x(d.hour)).attr('x2', d => x(d.hour)).attr('y1', d => d.top).attr('y2', d => d.bottom)
        .attr('stroke', '#a73346').attr('stroke-width', 1.7).attr('stroke-dasharray', '3 2');
    }

    function drawMta() {
      const mode = controls.mode.value, month = controls.month.value;
      const enabled = Boolean(mode && month);
      mtaSvg.attr('hidden', enabled ? null : true).selectAll('*').remove();
      mtaLegend.replaceChildren();
      reading('mta').textContent = enabled ? mtaHint : '';
      if (!enabled) {
        text('mta').textContent = 'No whole MTA calendar month is inside the Q1 selection.';
        return;
      }
      const difference = mode === 'difference', year = difference ? 2026 : Number(mode);
      const cells = mtaCells(data, mode, month);
      const scale = difference ? changeScale : observedScale;
      const swatches = d3.range(9).map(index => scale(difference ? -span + index * span / 4 : index * observedScale.domain()[1] / 8));
      const metric = difference ? `${signed(-span)} to ${signed(span)} entries/day · zero at center` : `0 to ${integer(observedScale.domain()[1])} entries/day`;
      mtaLegend.innerHTML = `<span class="q2-scale" style="background:linear-gradient(to right,${swatches.join(',')})" aria-hidden="true"></span><span>${metric}</span><span><i class="q2-swatch"></i>Unavailable</span><span><i style="border-top:2px dashed #a73346"></i>Toll boundary</span>`;
      text('mta').textContent = difference
        ? `${monthName(month)} 2026 minus ${monthName(month)} 2025. The reference is the matched month in 2025. ${cells.filter(cell => cell.value !== null).length}/168 comparable bins.`
        : `${monthName(month)} ${year}. ${cells.filter(cell => cell.value !== null).length}/168 observed bins. Exposure varies by weekday and whether a local hour existed.`;

      const left = width < 510 ? 36 : 79, right = width - 15, top = 10, rowHeight = 24, bottom = top + 7 * rowHeight;
      const x = d3.scaleLinear([0, 24], [left, right]);
      const y = day => top + (day - 1) * rowHeight;
      mtaSvg.attr('viewBox', `0 0 ${width} ${bottom + 43}`);
      const pattern = mtaSvg.append('defs').append('pattern').attr('id', 'q2-no-observation')
        .attr('width', 5).attr('height', 5).attr('patternUnits', 'userSpaceOnUse').attr('patternTransform', 'rotate(45)');
      pattern.append('rect').attr('width', 5).attr('height', 5).attr('fill', '#eef1f4');
      pattern.append('line').attr('y2', 5).attr('stroke', '#a9b7c2').attr('stroke-width', 2);
      const selectDay = day => {
        if (controls.days.disabled) return;
        preferred.days = String(day);
        controls.days.value = preferred.days;
        hideTip();
        drawTlc();
      };
      mtaSvg.append('g').selectAll('text').data(DAYS).join('text').attr('class', 'q2-day')
        .attr('x', left - 7).attr('y', day => y(day) + rowHeight / 2).attr('dy', '.35em').attr('text-anchor', 'end')
        .text(day => width < 510 ? WEEKDAYS[day - 1].slice(0, 3) : WEEKDAYS[day - 1])
        .on('click', (_, day) => selectDay(day));
      const marks = mtaSvg.append('g').selectAll('rect').data(cells).join('rect')
        .attr('class', 'q2-cell')
        .attr('x', cell => x(cell.hour)).attr('y', cell => y(cell.day))
        .attr('width', x(1) - x(0)).attr('height', rowHeight).attr('stroke', '#fff').attr('stroke-width', 0.6)
        .attr('fill', cell => cell.value === null ? 'url(#q2-no-observation)' : scale(cell.value))
        .attr('role', 'button').attr('tabindex', (_, index) => index === 0 ? 0 : -1)
        .attr('aria-label', cell => `${WEEKDAYS[cell.day - 1]}, ${hourRange(cell.hour)}, ${cell.toll}`);
      function inspect(event, cell) {
        const cellDetails = (row, rowYear) => {
          if (!row) return `${rowYear} observation unavailable`;
          const value = row.avg_entries_per_day === null ? 'average unavailable' : `${mean(row.avg_entries_per_day)} entries/day`;
          const occurrences = row.observed_hour_occurrences !== row.n_days ? ` · ${row.observed_hour_occurrences} wall-hour occurrences` : '';
          return `${rowYear} · ${value} · ${row.n_days}/${row.expected_days} observed/eligible dates${occurrences}`;
        };
        const lines = [cellDetails(cell.row, year)];
        if (difference) {
          lines.push(cellDetails(cell.ref, 2025));
          lines.push(cell.value === null ? 'Difference unavailable' : `Difference ${signed(cell.value)} entries/day`);
        } else if (cell.row?.quality_status === 'partial') lines.push('Partial source coverage');
        showTip(`${WEEKDAYS[cell.day - 1]} · ${hourRange(cell.hour)} · ${cell.toll}`, lines, event, this, reading('mta'));
      }
      const nodes = marks.nodes();
      marks.on('pointermove', inspect).on('pointerleave', hideTip)
        .on('focus', function(event, cell) {
          marks.attr('tabindex', row => row === cell ? 0 : -1);
          inspect.call(this, event, cell);
        })
        .on('click', (_, cell) => selectDay(cell.day))
        .on('keydown', function(event, cell) {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            selectDay(cell.day);
            return;
          }
          const offset = {ArrowLeft: -1, ArrowRight: 1, ArrowUp: -24, ArrowDown: 24}[event.key];
          if (offset === undefined) return;
          event.preventDefault();
          nodes[Math.max(0, Math.min(cells.length - 1, cells.indexOf(cell) + offset))].focus();
        });
      tollRules(mtaSvg, x, [
        {hour: 5, top, bottom: y(6)}, {hour: 9, top: y(6), bottom}, {hour: 21, top, bottom}
      ]);
      xAxis(mtaSvg, x, bottom);
    }

    function drawTlc() {
      const windowId = controls.window.value;
      const period = available.tlc.find(option => option.window === windowId);
      tlcSvg.attr('hidden', period ? null : true).selectAll('*').remove();
      tlcLegend.replaceChildren();
      reading('tlc').textContent = period ? tlcHint : '';
      if (!period) {
        text('tlc').textContent = 'No whole March–May TLC window is inside the Q1 selection for 2025 or 2026.';
        return;
      }

      const group = controls.days.value, service = controls.service.value;
      const profiles = [2024, ...period.years].map(year => tlcProfile(data, windowId, service, year, group));
      const eligible = profiles.filter(profile => profile.peak > 0);
      const status = profiles.filter(profile => !(profile.peak > 0)).map(profile => `${profile.year} ${profile.peak === 0 ? 'has a zero peak' : 'has incomplete exposure'}`);
      text('tlc').textContent = `${periodName(windowId)} · ${SERVICES[service]} · ${daysLabel(group)}. Post years inside Q1 selection: ${period.years.join(', ')}. Reference: the same months in 2024.${status.length ? ' Normalization unavailable: ' + status.join('; ') + '.' : ''}`;
      tlcLegend.innerHTML = eligible.map(({year}) => {
        const {color, dash, label} = SERIES[year];
        return `<span><i style="border-top:3px ${dash ? year === 2024 ? 'dashed' : 'dotted' : 'solid'} ${color}"></i>${label}</span>`;
      }).join('');
      const left = 45, right = width - 15, top = 28, bottom = 190;
      const x = d3.scaleLinear([0, 24], [left, right]);
      const y = d3.scaleLinear([0, 100], [bottom, top]);
      const start = peakStart(DAY_GROUPS[group][0]);
      tlcSvg.attr('viewBox', `0 0 ${width} ${bottom + 43}`);
      tlcSvg.append('rect').attr('x', x(start)).attr('y', top).attr('width', x(21) - x(start))
        .attr('height', bottom - top).attr('fill', '#f7edf0');
      tlcSvg.append('g').attr('transform', `translate(${left},0)`).call(d3.axisLeft(y)
        .tickValues([0, 25, 50, 75, 100]).tickFormat(value => value + '%').tickSize(-(right - left)).tickSizeOuter(0))
        .call(axis => axis.selectAll('.tick line').attr('stroke-opacity', 0.4));
      tlcSvg.append('text').attr('x', left).attr('y', 13).attr('fill', '#526474').text('% of each line’s own peak');
      tlcSvg.append('text').attr('x', right).attr('y', 13).attr('text-anchor', 'end').attr('fill', '#a73346')
        .text(`${hourLabel(start)}–21:00 peak window`);
      tollRules(tlcSvg, x, [{hour: start, top, bottom}, {hour: 21, top, bottom}]);
      xAxis(tlcSvg, x, bottom);
      if (!eligible.length) tlcSvg.append('text').attr('x', (left + right) / 2).attr('y', (top + bottom) / 2)
        .attr('text-anchor', 'middle').text('No normalized profiles available');
      const line = d3.line().x(row => x(row.hour + 0.5)).y(row => y(row.normalized));
      tlcSvg.append('g').selectAll('path').data(eligible).join('path').attr('data-year', profile => profile.year)
        .attr('fill', 'none').attr('stroke', profile => SERIES[profile.year].color).attr('stroke-width', 2.3)
        .attr('stroke-dasharray', profile => SERIES[profile.year].dash).attr('d', profile => line(profile.rows));

      const cursor = tlcSvg.append('line').attr('y1', top).attr('y2', bottom).attr('stroke', '#536878')
        .attr('stroke-dasharray', '2 2').attr('display', 'none').attr('pointer-events', 'none');
      let hour = 0;
      function inspect(event) {
        const lines = profiles.map(profile => {
          const row = profile.rows[hour];
          const value = row.count === null ? 'Trips unavailable' : `${integer(row.count)} trips`;
          const avg = row.average === null ? 'mean unavailable' : `${mean(row.average)} trips/day`;
          const pct = row.normalized === null ? 'normalized value unavailable' : `${mean(row.normalized)}% of own peak`;
          return `${profile.year} · ${value} · ${row.nDays}/${row.expectedDays ?? 'unknown'} observed/eligible dates · ${avg} · ${pct}`;
        });
        cursor.attr('display', null).attr('x1', x(hour + 0.5)).attr('x2', x(hour + 0.5));
        showTip(`${daysLabel(group)} · ${hourRange(hour)} · ${SERVICES[service]}`, lines, event, this, reading('tlc'));
      }
      tlcSvg.append('rect').attr('x', left).attr('y', top).attr('width', right - left).attr('height', bottom - top)
        .attr('fill', 'transparent').attr('tabindex', 0).attr('role', 'group').attr('aria-label', 'Inspect TLC hours with arrow keys')
        .on('pointermove', function(event) {
          hour = Math.max(0, Math.min(23, Math.floor(x.invert(d3.pointer(event, tlcSvg.node())[0]))));
          inspect.call(this, event);
        })
        .on('pointerleave', () => { hideTip(); cursor.attr('display', 'none'); })
        .on('focus', inspect).on('blur', () => cursor.attr('display', 'none'))
        .on('keydown', function(event) {
          if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
          event.preventDefault();
          hour = event.key === 'Home' ? 0 : event.key === 'End' ? 23 :
            Math.max(0, Math.min(23, hour + (event.key === 'ArrowRight' ? 1 : -1)));
          inspect.call(this, event);
        });
    }

    function render() {
      if (disposed) return;
      hideTip();
      width = Math.max(290, Math.min(mtaSvg.node().getBoundingClientRect().width || root.getBoundingClientRect().width - 26 || 900, 1074));
      if (width === 290 && !root.isConnected) width = 900;
      const context = sharedDates.monthlyContext();
      lastDates = `${context.start}/${context.end}`;
      available = q2Windows(data, context.completeMonths);
      text('brush').textContent = `Q1 selection ${context.start} through ${context.end}. Q2 uses only whole calendar months inside these dates. Partial months are skipped.`;
      const modes = Object.keys(MODES).filter(mode => available.mta[mode].length);
      const mode = modes.includes(preferred.mode) ? preferred.mode : modes[0];
      const months = available.mta[mode] ?? [];
      const month = months.includes(preferred.month) ? preferred.month : months[0];
      const windows = available.tlc.map(period => period.window).sort((a, b) => b.length - a.length || a.localeCompare(b));
      const windowId = windows.includes(preferred.window) ? preferred.window : windows[0];
      setOptions(controls.mode, Object.entries(MODES).map(([id, label]) => [id, label, !modes.includes(id)]), mode);
      setOptions(controls.month, months.map(id => [id, monthName(id)]), month);
      setOptions(controls.window, windows.map(id => [id, periodName(id)]), windowId);
      controls.service.disabled = controls.days.disabled = !windowId;
      drawMta();
      drawTlc();
    }

    setOptions(controls.service, Object.entries(SERVICES), preferred.service);
    setOptions(controls.days, ['weekday', 'weekend', ...DAYS.map(String)].map(id => [id, daysLabel(id)]), preferred.days);
    for (const [name, select] of Object.entries(controls)) {
      select.addEventListener('change', () => {
        preferred[name] = select.value;
        hideTip();
        if (name === 'service' || name === 'days' || name === 'window') drawTlc();
        else if (name === 'month') drawMta();
        else render();
      });
    }

    const examples = q2Examples(data);
    const arrow = values => values.map(value => integer(Math.round(value))).join(' → ');
    const example = root.querySelector('.q2-analysis div');
    if ([...examples.weekdayOpening, ...examples.weekendOpening, ...examples.weekdayClosing].every(value => value !== null) &&
        examples.tlcWeekdayPeaks.every(Boolean)) {
      const peak = hourLabel(examples.tlcWeekdayPeaks[0].hour);
      example.innerHTML = `<p>In March 2026, MTA weekday entries per observed day rose at the 05:00 peak boundary (<strong>${arrow(examples.weekdayOpening)}</strong>). The weekend increase at 09:00 was smaller (${arrow(examples.weekendOpening)}). Weekday entries also rose at 21:00 (${arrow(examples.weekdayClosing)}). These are adjacent hourly averages. They cannot isolate a toll effect or detect shifts within an hour.</p><p>In the combined March–May TLC profiles, weekdays peaked at <strong>${peak}</strong> in all three years, including 2024. The corresponding hourly means were ${examples.tlcWeekdayPeaks.map(row => `${mean(row.average)} in ${row.year}`).join(', ')} trips per eligible weekday. These fixed-window examples describe recorded drop-off patterns. The 2024 line uses the same calendar months and the post-launch clock boundaries as a visual guide.</p>`;
    }

    const unsubscribe = sharedDates.subscribe(state => {
      if (`${state.start}/${state.end}` !== lastDates) render();
    });
    const resized = () => {
      const next = Math.max(290, Math.min(root.getBoundingClientRect().width - 26, 1074));
      if (Math.abs(next - width) < 1) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    };
    const observer = new ResizeObserver(resized);
    observer.observe(root);
    render();

    return {node: root, destroy() {
      disposed = true;
      unsubscribe();
      observer.disconnect();
      cancelAnimationFrame(frame);
      hideTip();
    }};
  }
  return {createQ2};
}
;

const _19 = function q3Mta(loadAttachment,FileAttachment){return(
loadAttachment(
  () => FileAttachment("q3_mta_weekly_crossing_class.json").json()
)
)};

const _20 = function q3Module(Option,ResizeObserver)
{
  // Display the approved weekly crossing/class output without recomputing indices.
  const DAY = 86_400_000;
  const WEEK = 7 * DAY;
  const dayAtMidnight = date => new Date(date + 'T00:00:00Z');
  const iso = timestamp => new Date(timestamp).toISOString().slice(0, 10);
  const LAUNCH_WEEKS = ['2025-01-06', '2025-01-13', '2025-01-20', '2025-01-27'];
  const LAUNCH_END = '2025-02-02';
  const KINDS = ['crz', 'excluded'];
  const VEHICLE_CLASSES = [
    {id: '1 - Cars, Pickups and Vans', label: 'Cars, pickups and vans', color: '#176783', dash: null},
    {id: '2 - Single-Unit Trucks', label: 'Single-unit trucks', color: '#b34b0c', dash: '7 3'},
    {id: '3 - Multi-Unit Trucks', label: 'Multi-unit trucks', color: '#67569a', dash: '3 2'},
    {id: '4 - Buses', label: 'Buses', color: '#14694d', dash: '8 2 2 2'},
    {id: '5 - Motorcycles', label: 'Motorcycles', color: '#a13463', dash: '1 3'},
    {id: 'TLC Taxi/FHV', label: 'TLC taxi / for-hire vehicles', color: '#525b6b', dash: '5 2 1 2 1 2'}
  ];
  const CLASS_BY_ID = new Map(VEHICLE_CLASSES.map(item => [item.id, item]));
  const SORTS = [
    ['name', 'Crossing name'],
    ['absolute', 'Largest absolute change'],
    ['increase', 'Highest change'],
    ['decrease', 'Lowest change']
  ];
  const FLAGS = {
    class_2_3_historical_revision: 'MTA historical revision for truck classes',
    midtown_equipment_issue_2025_04_07_to_05_08: 'Queens Midtown Tunnel equipment issue (Apr 7–May 8, 2025)'
  };
  const MIDTOWN_FLAG = 'midtown_equipment_issue_2025_04_07_to_05_08';
  const rowKey = (kind, crossing, vehicleClass, week) => JSON.stringify([kind, crossing, vehicleClass, week]);
  const getRow = (data, kind, crossing, vehicleClass, week) => data.rows.get(rowKey(kind, crossing, vehicleClass, week));
  function isComplete(row) {
    return row?.n_complete_days === 7 && !row.missing_reason && Number.isSafeInteger(row.entries) && row.entries >= 0;
  }

  function buildQ3Data(rows) {
    if (!rows.length) throw new Error('Missing Q3 weekly aggregates');
    const data = {rows: new Map(), crossings: {crz: [], excluded: []}, weeks: []};
    const groups = new Map(KINDS.map(kind => [kind, new Set()]));
    const complete = new Set();
    let firstWeek = rows[0].week_start, lastWeek = firstWeek;

    for (const row of rows) {
      const start = dayAtMidnight(row.week_start);
      const key = rowKey(row.count_kind, row.crossing, row.vehicle_class, row.week_start);
      if (!groups.has(row.count_kind) || !CLASS_BY_ID.has(row.vehicle_class) ||
          start.getUTCDay() !== 1 || iso(+start) !== row.week_start || iso(+start + 6 * DAY) !== row.week_end) {
        throw new Error('Unsupported Q3 category or weekly dates: ' + key);
      }
      if (data.rows.has(key)) throw new Error('Duplicate Q3 weekly row: ' + key);
      if (row.index_vs_launch !== null && (!isComplete(row) || row.baseline_week_count !== 4 ||
          row.baseline_status !== 'complete_reference' || !(row.baseline_avg_weekly_entries > 0) ||
          !Number.isFinite(row.index_vs_launch) || row.index_vs_launch < 0)) {
        throw new Error('Invalid Q3 launch index support: ' + key);
      }
      data.rows.set(key, row);
      if (row.count_kind === 'crz' || (isComplete(row) && row.entries > 0)) groups.get(row.count_kind).add(row.crossing);
      if (row.count_kind === 'crz' && isComplete(row)) complete.add(row.week_start);
      if (row.week_start < firstWeek) firstWeek = row.week_start;
      if (row.week_start > lastWeek) lastWeek = row.week_start;
    }

    for (let time = +dayAtMidnight(firstWeek); time <= +dayAtMidnight(lastWeek); time += WEEK) {
      const start = iso(time);
      data.weeks.push({start, end: iso(time + 6 * DAY), time: new Date(time), observed: complete.has(start)});
    }
    for (const kind of KINDS) data.crossings[kind] = [...groups.get(kind)].sort((a, b) => a.localeCompare(b));
    return data;
  }

  function selectQ3Weeks(data, {start, end}) {
    const overlapping = data.weeks.filter(week => week.end >= start && week.start <= end);
    const weeks = overlapping.filter(week => week.start >= start && week.end <= end);
    return {weeks, skippedEdges: overlapping.length - weeks.length};
  }

  function q3WeekTicks(weeks, maximum) {
    if (weeks.length <= maximum) return weeks.map(week => week.time);
    return Array.from({length: maximum}, (_, i) => weeks[Math.round(i * (weeks.length - 1) / (maximum - 1))].time);
  }

  function indexedSeries(data, kind, crossing, vehicleClass, weeks) {
    return weeks.map(week => {
      const row = getRow(data, kind, crossing, vehicleClass, week.start);
      return {week, row, index: isComplete(row) ? row.index_vs_launch : null};
    });
  }

  function orderCrossings(data, kind, vehicleClass, week, order) {
    const crossings = data.crossings[kind].map(crossing => {
      const row = getRow(data, kind, crossing, vehicleClass, week);
      const change = isComplete(row) && row.index_vs_launch !== null ? row.index_vs_launch - 100 : null;
      return {crossing, change};
    });
    if (vehicleClass === 'all' || order === 'name') return crossings;
    return crossings.sort((a, b) => {
      if (a.change === null) return b.change === null ? a.crossing.localeCompare(b.crossing) : 1;
      if (b.change === null) return -1;
      const difference = order === 'absolute' ? Math.abs(b.change) - Math.abs(a.change) :
        order === 'increase' ? b.change - a.change : a.change - b.change;
      return difference || a.crossing.localeCompare(b.crossing);
    });
  }

  function q3Examples(data) {
    const week = data.weeks.findLast(week => data.crossings.crz.every(crossing =>
      VEHICLE_CLASSES.every(vehicle => isComplete(getRow(data, 'crz', crossing, vehicle.id, week.start)))));
    if (!week) return null;
    const cars = VEHICLE_CLASSES[0].id;
    const ranking = orderCrossings(data, 'crz', cars, week.start, 'absolute');
    const largest = getRow(data, 'crz', ranking[0].crossing, cars, week.start);
    const lincoln = VEHICLE_CLASSES.slice(0, 4).map(vehicle => getRow(data, 'crz', 'Lincoln Tunnel', vehicle.id, week.start));
    return {week, largest, lincoln};
  }

  function createQ3(d3, rows, sharedDates) {
    const data = buildQ3Data(rows);
    const root = document.createElement('section');
    root.className = 'q3-app';
    root.setAttribute('aria-label', 'Question 3 crossings and vehicle classes');
    root.innerHTML = `<style>
  .q3-app{font:14px/1.5 system-ui,-apple-system,sans-serif;color:#172b3a;max-width:1100px;width:100%;box-sizing:border-box}
  .q3-app *{box-sizing:border-box}.q3-app h3{font-size:17px;margin:14px 0 4px}.q3-card h4{font-size:13px;line-height:1.35;margin:0}.q3-subtitle,.q3-status,.q3-reading{font-size:12px;color:#526474;margin:6px 0}
  .q3-controls{display:flex;flex-wrap:wrap;gap:10px 17px;align-items:center;padding:10px;background:#f3f6f8;border:1px solid #d9e2e8;border-radius:6px;margin:10px 0}
  .q3-controls label{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.q3-controls select{font:inherit;min-height:34px;border:1px solid #879aa8;border-radius:4px;padding:4px 6px;background:white;color:#172b3a;max-width:100%}
  .q3-controls input[type=checkbox]{accent-color:#176783}.q3-app :focus-visible{outline:2px solid #316fb7;outline-offset:2px}.q3-app [hidden]{display:none!important}
  .q3-legend{display:flex;flex-wrap:wrap;align-items:center;gap:6px 15px;font-size:12px;margin:8px 0}.q3-legend span{display:inline-flex;gap:5px;align-items:center}.q3-legend svg{display:block}
  .q3-flag-swatch{width:18px;height:9px;background:#f4dfbf;border:1px solid #c49a60}
  .q3-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr));gap:10px;align-items:stretch}
  .q3-card{min-width:0;background:#fff;border:1px solid #d9e2e8;border-radius:7px;padding:9px 9px 5px}
  .q3-context .q3-card{background:#f4f6f7}.q3-card header{min-height:40px}.q3-card header p{font-size:11px;color:#526474;margin:1px 0}
  .q3-card svg{display:block;width:100%;height:auto;overflow:visible;font:11px system-ui,sans-serif}.q3-card .tick text{fill:#526474}.q3-card .tick line,.q3-card .domain{stroke:#b1bfc8}
  .q3-tip{position:fixed;z-index:10000;max-width:min(390px,calc(100vw - 16px));padding:10px 12px;border-radius:6px;background:#152b3b;color:#fff;font:12px/1.5 system-ui,sans-serif;pointer-events:none;box-shadow:0 4px 18px #0003}
  .q3-tip strong{display:block;margin-bottom:4px}.q3-tip div{margin:3px 0}.q3-analysis{border-left:3px solid #176783;padding-left:14px;margin:20px 0}.q3-analysis p{margin:7px 0}
  </style>
  <div class="q3-controls">
    <label>Vehicle class <select name="vehicle"></select></label>
    <label>Sort crossings <select name="sort"></select></label>
    <label><input type="checkbox" name="context"> Show excluded-roadway context</label>
  </div>
  <p class="q3-status" data-status="scope" aria-live="polite"></p>
  <p class="q3-status" data-status="ranking"></p>
  <div class="q3-legend" aria-label="Vehicle classes and reference"></div>
  <section data-kind="crz">
    <h3>CRZ entries by crossing</h3>
    <p class="q3-subtitle">Index · weekly entries relative to the mean of Jan 6–Feb 2, 2025 (100). All panels in this grid share a scale.</p>
    <div class="q3-grid"></div>
  </section>
  <section class="q3-context" data-kind="excluded" hidden>
    <h3>Excluded-roadway events by detection group</h3>
    <p class="q3-subtitle">Context for groups with observed excluded events. Each series uses its own excluded-event baseline. This grid has a separate shared scale.</p>
    <div class="q3-grid"></div>
  </section>
  <p class="q3-reading" aria-live="polite"></p>
  <article class="q3-analysis"><h3>What the observed data shows</h3><div></div></article>
  <div class="q3-tip" role="tooltip" hidden></div>`;

    const vehicle = root.querySelector('[name=vehicle]');
    const sort = root.querySelector('[name=sort]');
    const context = root.querySelector('[name=context]');
    const legend = root.querySelector('.q3-legend');
    const reading = root.querySelector('.q3-reading');
    const tip = root.querySelector('.q3-tip');
    const count = d3.format(',d'), value = d3.format(',.1f'), change = d3.format('+.1f');
    const shortDate = d3.utcFormat('%b %-d');
    const fullDate = d3.utcFormat('%b %-d, %Y');
    const weekLabel = week => `${fullDate(week.time)} – ${fullDate(dayAtMidnight(week.end))}`;
    const shares = row => row.share_of_class_pct === null ? 'share unavailable' : `${value(row.share_of_class_pct)}% of the class`;
    const hint = 'Hover over a chart or focus it and use the arrow keys to inspect a week. Share is the crossing’s portion of that class across all groups for the same week and measure.';
    vehicle.append(new Option('All classes', 'all'), ...VEHICLE_CLASSES.map(item => new Option(item.label, item.id)));
    sort.append(...SORTS.map(([id, label]) => new Option(label, id)));
    sort.value = 'absolute';
    let lastDates, frame, rootWidth = 0, disposed = false;

    function hideTip() { tip.hidden = true; }

    function drawLegend(classes) {
      legend.replaceChildren();
      const items = [...classes, {label: 'Launch baseline (100)', color: '#657a88', dash: '4 3'}];
      for (const item of items) {
        const entry = d3.select(legend).append('span');
        entry.append('svg').attr('width', 23).attr('height', 10).attr('aria-hidden', 'true').append('line')
          .attr('x1', 0).attr('x2', 23).attr('y1', 5).attr('y2', 5)
          .attr('stroke', item.color).attr('stroke-width', 2).attr('stroke-dasharray', item.dash);
        entry.append('span').text(item.label);
      }
      const issue = d3.select(legend).append('span');
      issue.append('i').attr('class', 'q3-flag-swatch').attr('aria-hidden', 'true');
      issue.append('span').text('Midtown detector issue');
    }

    function showDetails(title, lines, event) {
      reading.textContent = [title, ...lines].join(' · ');
      if (event.type !== 'pointermove') {
        hideTip();
        return;
      }
      const heading = document.createElement('strong');
      heading.textContent = title;
      tip.replaceChildren(heading, ...lines.map(line => {
        const detail = document.createElement('div');
        detail.textContent = line;
        return detail;
      }));
      tip.hidden = false;
      const box = tip.getBoundingClientRect();
      tip.style.left = `${Math.max(8, Math.min(window.innerWidth - box.width - 8, event.clientX + 12))}px`;
      tip.style.top = `${Math.max(8, Math.min(window.innerHeight - box.height - 8, event.clientY + 12))}px`;
    }

    function drawChart(card, kind, crossing, classes, weeks, maximum) {
      const series = classes.map(vehicleClass => ({
        ...vehicleClass, values: indexedSeries(data, kind, crossing, vehicleClass.id, weeks)
      }));
      const width = Math.max(220, card.node().clientWidth - 18 || 318);
      const height = 152, left = 34, right = width - 13, top = 8, bottom = 114;
      const first = +weeks[0].time, end = +weeks.at(-1).time + WEEK;
      const x = d3.scaleUtc([first, end], [left, right]);
      const y = d3.scaleLinear([0, maximum], [bottom, top]).nice(5);
      const svg = card.append('svg').attr('viewBox', `0 0 ${width} ${height}`)
        .attr('role', 'group').attr('aria-label', crossing + ' weekly index');
      const issues = weeks.filter((_, i) => series.some(item => item.values[i].row?.quality_flags?.includes(MIDTOWN_FLAG)));
      svg.append('g').selectAll('rect').data(issues).join('rect')
        .attr('x', week => x(week.time)).attr('width', x(first + WEEK) - x(first))
        .attr('y', top).attr('height', bottom - top).attr('fill', '#f4dfbf');
      const ticks = [...new Set([...y.ticks(4), 100])]
        .filter(tick => tick === 100 || Math.abs(y(tick) - y(100)) > 12)
        .sort((a, b) => a - b);
      svg.append('g').attr('transform', `translate(${left},0)`)
        .call(d3.axisLeft(y).tickValues(ticks).tickFormat(count).tickSize(-(right - left)).tickSizeOuter(0))
        .call(axis => axis.selectAll('.tick line').attr('stroke-opacity', 0.35));
      const dateFormat = end - first > 140 * DAY ? d3.utcFormat('%b %Y') : shortDate;
      const dateTicks = q3WeekTicks(weeks, width < 300 ? 3 : 4);
      svg.append('g').attr('transform', `translate(0,${bottom})`)
        .call(d3.axisBottom(x).tickValues(dateTicks).tickFormat(dateFormat).tickSize(4).tickSizeOuter(0))
        .call(axis => axis.selectAll('.tick text').filter((_, i) => i > 0 && i === dateTicks.length - 1).attr('text-anchor', 'end'));
      svg.append('line').attr('x1', left).attr('x2', right).attr('y1', y(100)).attr('y2', y(100))
        .attr('stroke', '#657a88').attr('stroke-dasharray', '4 3');
      const line = d3.line().defined(point => point.index !== null)
        .x(point => x(point.week.time)).y(point => y(point.index));
      svg.append('g').selectAll('path').data(series).join('path').attr('data-class', item => item.id)
        .attr('d', item => line(item.values)).attr('fill', 'none')
        .attr('stroke', item => item.color).attr('stroke-dasharray', item => item.dash).attr('stroke-width', 1.7);
      const dots = series.flatMap(item => item.values.flatMap((point, i) =>
        point.index !== null && item.values[i - 1]?.index == null && item.values[i + 1]?.index == null ? [{point, color: item.color}] : []));
      svg.append('g').selectAll('circle').data(dots).join('circle')
        .attr('cx', item => x(item.point.week.time)).attr('cy', item => y(item.point.index))
        .attr('r', 2.5).attr('fill', item => item.color);
      if (series.every(item => item.values.every(point => point.index === null))) {
        svg.append('text').attr('x', (left + right) / 2).attr('y', (top + bottom) / 2 - 8)
          .attr('text-anchor', 'middle').attr('fill', '#526474').text('Index unavailable for these weeks');
      }

      const marker = svg.append('line').attr('y1', top).attr('y2', bottom)
        .attr('stroke', '#263e50').attr('stroke-dasharray', '2 2').attr('display', 'none').attr('pointer-events', 'none');
      let position = 0;
      function inspect(event) {
        const week = weeks[position];
        const lines = [];
        const flags = new Set();
        for (const item of series) {
          const {row, index} = item.values[position];
          for (const flag of row?.quality_flags ?? []) flags.add(FLAGS[flag] ?? flag);
          if (!isComplete(row)) {
            lines.push(row ? `${item.label} · incomplete week (${row.n_complete_days}/7 days) · index and share unavailable` :
              `${item.label} · no observation`);
            continue;
          }
          const indexed = index === null ?
            `index unavailable (${row.baseline_status === 'zero_baseline' ? 'zero launch baseline' : 'reference unavailable'})` :
            `index ${value(index)}`;
          lines.push(`${item.label} · ${count(row.entries)} entries · ${indexed} · ${shares(row)}`);
        }
        marker.attr('display', null).attr('x1', x(week.time)).attr('x2', x(week.time));
        showDetails(`${crossing} · ${weekLabel(week)} · ${kind === 'crz' ? 'CRZ entries' : 'Excluded-roadway events'}`,
          [...lines, ...flags], event);
      }
      function clear() { hideTip(); marker.attr('display', 'none'); }
      svg.append('rect').attr('x', left).attr('y', top).attr('width', right - left).attr('height', bottom - top)
        .attr('fill', 'transparent').attr('tabindex', 0).attr('role', 'group').attr('aria-label', crossing + ' inspect weeks with arrow keys')
        .on('pointermove', event => {
          const elapsed = +x.invert(d3.pointer(event, svg.node())[0]) - first;
          position = Math.max(0, Math.min(weeks.length - 1, Math.floor(elapsed / WEEK)));
          inspect(event);
        })
        .on('pointerleave', clear).on('focus', inspect).on('blur', clear)
        .on('keydown', event => {
          if (!['ArrowLeft', 'ArrowRight', 'Home', 'End', 'Escape'].includes(event.key)) return;
          event.preventDefault();
          if (event.key === 'Escape') { clear(); return; }
          position = event.key === 'Home' ? 0 : event.key === 'End' ? weeks.length - 1 :
            Math.max(0, Math.min(weeks.length - 1, position + (event.key === 'ArrowRight' ? 1 : -1)));
          inspect(event);
        });
    }

    function drawGrid(kind, classes, weeks) {
      const section = root.querySelector(`[data-kind="${kind}"]`);
      const show = weeks.length > 0 && (kind === 'crz' || context.checked);
      section.hidden = !show;
      const grid = d3.select(section.querySelector('.q3-grid'));
      grid.selectAll('*').remove();
      if (!show) return;
      const order = kind === 'crz' ? sort.value : 'name';
      const panels = orderCrossings(data, kind, vehicle.value, weeks.at(-1).start, order);
      // Keep the shared scale stable while brushing. Each class can use a tighter scale.
      let maximum = 100;
      for (const {crossing} of panels) for (const item of classes) {
        for (const point of indexedSeries(data, kind, crossing, item.id, data.weeks)) {
          if (point.index !== null) maximum = Math.max(maximum, point.index);
        }
      }
      const cards = grid.selectAll('.q3-card').data(panels).join('section').attr('class', 'q3-card');
      const headers = cards.append('header');
      headers.append('h4').text(panel => panel.crossing);
      if (vehicle.value !== 'all') headers.append('p').text(({change: delta}) =>
        delta === null ? 'Final-week change unavailable' : `${change(delta)} index points vs. launch baseline`);
      cards.each(function({crossing}) { drawChart(d3.select(this), kind, crossing, classes, weeks, maximum); });
    }

    function render() {
      if (disposed) return;
      hideTip();
      const dates = sharedDates.get();
      lastDates = `${dates.start}/${dates.end}`;
      rootWidth = root.getBoundingClientRect().width;
      const {weeks, skippedEdges} = selectQ3Weeks(data, dates);
      const classes = vehicle.value === 'all' ? VEHICLE_CLASSES : [CLASS_BY_ID.get(vehicle.value)];
      const visibleDates = weeks.length ? `${fullDate(weeks[0].time)} – ${fullDate(dayAtMidnight(weeks.at(-1).end))}` : '';
      const gaps = weeks.filter(week => !week.observed).length;
      const scope = weeks.length ? `${weeks.length} whole Monday–Sunday weeks in the Q1 selection (${visibleDates}).` :
        'No whole Monday–Sunday week fits inside the Q1 selection.';
      root.querySelector('[data-status=scope]').textContent = scope +
        (skippedEdges ? ` Skipped ${skippedEdges} week${skippedEdges === 1 ? '' : 's'} cut by the date selection.` : '') +
        (gaps ? ` ${gaps} selected weeks have no complete CRZ observations.` : '');
      sort.disabled = vehicle.value === 'all' || !weeks.length;
      root.querySelector('[data-status=ranking]').textContent = weeks.length && vehicle.value !== 'all'
        ? `Change uses the final selected week (${weekLabel(weeks.at(-1))}) against 100. Unavailable values are unranked.`
        : weeks.length ? 'Choose one class to rank crossings by change from the launch baseline.' : '';
      legend.hidden = !weeks.length;
      reading.textContent = weeks.length ? hint : '';
      drawLegend(classes);
      drawGrid('crz', classes, weeks);
      drawGrid('excluded', classes, weeks);
    }

    for (const control of [vehicle, sort, context]) control.addEventListener('change', render);
    const examples = q3Examples(data);
    if (examples?.largest?.index_vs_launch != null && examples.lincoln.every(row => row?.index_vs_launch != null)) {
      const {week, largest, lincoln} = examples;
      const [cars, single, multi, buses] = lincoln;
      root.querySelector('.q3-analysis div').innerHTML = `<p>In the last complete source week (${weekLabel(week)}), <strong>${largest.crossing}</strong> had the largest absolute index change among cars, pickups and vans (${value(largest.index_vs_launch)}). It recorded ${count(largest.entries)} of the class’s entries, a ${value(largest.share_of_class_pct)}% share. At the Lincoln Tunnel, cars, pickups and vans indexed at ${value(cars.index_vs_launch)}, single-unit trucks at ${value(single.index_vs_launch)}, multi-unit trucks at ${value(multi.index_vs_launch)}, and buses at ${value(buses.index_vs_launch)}. Lincoln recorded ${count(buses.entries)} bus entries that week.</p><p>Each series uses its own average across Jan 6, 13, 20 and 27 launch weeks, through ${fullDate(dayAtMidnight(LAUNCH_END))}. Seasonal changes, small counts, MTA’s historical truck-class revisions, and the Queens Midtown Tunnel detector issue can affect comparisons. The dataset begins on Jan 5, 2025. The charts describe post-launch changes and do not estimate pre-toll traffic or the effect of the toll.</p>`;
    }
    const unsubscribe = sharedDates.subscribe(state => {
      if (`${state.start}/${state.end}` !== lastDates) render();
    });
    const observer = new ResizeObserver(() => {
      if (Math.abs(root.getBoundingClientRect().width - rootWidth) < 1) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    });
    observer.observe(root);
    render();

    return {node: root, destroy() {
      disposed = true;
      unsubscribe();
      observer.disconnect();
      cancelAnimationFrame(frame);
      hideTip();
    }};
  }
  return {createQ3};
}
;

const _24 = function q4Csv(loadAttachment,FileAttachment){return(
loadAttachment(
  () => FileAttachment("q4_tlc_zone_change.csv").text()
)
)};

const _25 = function q4Geometry(loadAttachment,FileAttachment){return(
loadAttachment(
  () => FileAttachment("q4_taxi_zones.geojson").json()
)
)};

const _26 = function q4Mapping(loadAttachment,FileAttachment){return(
loadAttachment(
  () => FileAttachment("q4_zone_mapping.json").json()
)
)};

const _27 = function q4Geofence(loadAttachment,FileAttachment){return(
loadAttachment(
  () => FileAttachment("q4_crz_boundary.geojson").json()
)
)};

const _28 = function q4Module(Option)
{
  // Q4 reads published month windows and the frozen TLC/MTA geography.
  const SERVICES = {combined: 'Both combined', yellow: 'Yellow taxi', fhvhv: 'HVFHV (Uber/Lyft category)'};
  const METRICS = {pickup: 'Pickups', dropoff: 'Drop-offs'};
  const YEARS = [2025, 2026];
  const MONTHS = {'03': 'March', '04': 'April', '05': 'May'};
  const WINDOWS = ['03,04,05', '03,04', '04,05', '03', '04', '05'];
  const COMPLETE = 'complete_approved_sources';
  const RULE = 'same_calendar_months_reference_2024';
  const SHAPES = {
    low: {label: 'Low baseline volume', color: '#667784', background: '#eef1f3', path: 'M-1,1L1,-1M0,7L7,0M6,8L8,6'},
    zero: {label: 'Zero baseline', color: '#536778', background: '#eef0f4'},
    missing: {label: 'Missing data', color: '#506171', background: '#dce2e7', path: 'M0,0L7,7M0,7L7,0'},
    incomplete: {label: 'Incomplete coverage', color: '#786683', background: '#f0e8f3', path: 'M1,2H5M3,5H7'}
  };
  const GROUP_KEY = (year, service, metric, window) => [year, service, metric, window].join('/');
  const FORMAT_FIELDS = [
    'post_year', 'reference_year', 'requested_months', 'matched_months', 'base_trips', 'post_trips',
    'abs_change', 'avg_base_trips_per_month', 'pct_change', 'LocationID', 'threshold'
  ];
  const TEXT_FIELDS = [
    'window_id', 'post_start', 'post_end', 'reference_start', 'reference_end', 'coverage_status',
    'period_coverage_status', 'comparison_status', 'comparison_rule', 'missing_reason', 'baseline_status',
    'post_status', 'service', 'metric', 'zone_status', 'zone', 'borough', 'zone_group'
  ];
  const periodLabel = period => {
    const months = period.split(',');
    return months.length === 1 ? MONTHS[months[0]] : `${MONTHS[months[0]]}–${MONTHS[months.at(-1)]}`;
  };

  function parseQ4Row(row) {
    const result = {};
    for (const field of FORMAT_FIELDS) {
      const value = row[field] === '' ? null : Number(row[field]);
      if (value !== null && !Number.isFinite(value)) throw new Error('Invalid Q4 number in ' + field);
      result[field] = value;
    }
    for (const field of TEXT_FIELDS) result[field] = row[field] || null;
    if (!['', 'true', 'false'].includes(row.low_volume)) throw new Error('Invalid Q4 low-volume field');
    result.low_volume = row.low_volume === '' ? null : row.low_volume === 'true';
    return result;
  }

  function buildQ4Data(rows, geometry, zoneMapping) {
    const zones = new Map();
    const groups = new Map();
    const mapping = new Map(zoneMapping.map(zone => [zone.LocationID, zone]));
    if (mapping.size !== zoneMapping.length || geometry.type !== 'FeatureCollection') throw new Error('Invalid Q4 geography');

    for (const shape of geometry.features) {
      const id = shape.properties.LocationID;
      const official = mapping.get(id);
      if (!Number.isInteger(id) || id < 1 || id > 263 || shape.id !== id || zones.has(id) || !official ||
          official.zone !== shape.properties.zone || official.borough !== shape.properties.borough ||
          official.official_cbd_member !== shape.properties.official_cbd_member) {
        throw new Error('Q4 geometry/lookup mismatch for LocationID ' + id);
      }
      zones.set(id, official);
    }
    for (const id of mapping.keys()) {
      if (id <= 263 && !zones.has(id)) throw new Error('Q4 spatial zone has no shape: ' + id);
    }
    for (const row of rows) {
      const {LocationID: id, window_id, service, metric, post_year, reference_year} = row;
      const window = WINDOWS.find(candidate => candidate === window_id);
      if (!window || !YEARS.includes(post_year) || !Object.hasOwn(SERVICES, service) || !Object.hasOwn(METRICS, metric) ||
          reference_year !== 2024 || row.comparison_rule !== RULE || row.requested_months !== window.split(',').length) {
        throw new Error('Unsupported Q4 window or reference');
      }
      const official = mapping.get(id);
      if (id !== null && (!official || row.zone !== official.zone || row.borough !== official.borough ||
          row.zone_status !== (zones.has(id) ? 'spatial' : 'nonspatial') ||
          (zones.has(id) && (row.zone_group === 'inside') !== official.official_cbd_member))) {
        throw new Error('Q4 count/lookup mismatch for LocationID ' + id);
      }
      if (id === null && !['missing', 'invalid'].includes(row.zone_status)) throw new Error('Invalid Q4 nonspatial row');
      const key = GROUP_KEY(post_year, service, metric, window_id);
      if (!groups.has(key)) groups.set(key, new Map());
      const group = groups.get(key);
      const zoneKey = id ?? row.zone_status;
      if (group.has(zoneKey)) throw new Error('Duplicate Q4 zone key ' + key + '/' + zoneKey);
      group.set(zoneKey, row);
    }
    if (!groups.size || !zones.size) throw new Error('Missing Q4 counts or spatial features');
    return {zones, groups, features: geometry.features};
  }

  function q4ComparisonWindows(data, completeMonths, service, metric, year) {
    const selected = new Set(completeMonths);
    const published = WINDOWS.filter(window => data.groups.has(GROUP_KEY(year, service, metric, window)));
    const eligible = published.filter(window => window.split(',').every(month => selected.has(`${year}-${month}`)));
    return {published, eligible};
  }

  const q4Group = (data, year, service, metric, window) => data.groups.get(GROUP_KEY(year, service, metric, window));

  function q4ZoneValue(row, mode) {
    if (!row || row.base_trips == null || row.post_trips == null ||
        ['missing_baseline', 'missing_post_period'].includes(row.comparison_status)) {
      return {status: 'missing', value: null};
    }
    if (row.period_coverage_status !== COMPLETE || row.coverage_status !== COMPLETE ||
        row.matched_months !== row.requested_months || row.comparison_status === 'partial_coverage') {
      return {status: 'incomplete', value: null};
    }
    const absolute = mode === 'absolute' && Number.isFinite(row.abs_change) ? row.abs_change : null;
    if (row.base_trips === 0 || row.comparison_status === 'zero_baseline') return {status: 'zero', value: absolute};
    if (row.low_volume || row.comparison_status === 'low_volume') return {status: 'low', value: absolute};
    if (row.comparison_status !== 'valid' || !Number.isFinite(row.pct_change)) return {status: 'missing', value: null};
    return {status: 'valid', value: mode === 'absolute' ? absolute : row.pct_change};
  }

  // The geofence is supplied with polygon winding that D3 would fill as a complement.
  // Drawing the source rings as lines preserves exact boundary geometry and holes.
  function q4BoundaryLines(geofence) {
    if (geofence.type !== 'FeatureCollection') throw new Error('Invalid Q4 advisory geofence');
    return {
      type: 'MultiLineString',
      coordinates: geofence.features.flatMap(({geometry}) => {
        if (geometry.type === 'Polygon') return geometry.coordinates;
        if (geometry.type === 'MultiPolygon') return geometry.coordinates.flat();
        throw new Error('Unsupported Q4 advisory geofence geometry');
      })
    };
  }

  function q4MonthlyDetail(data, year, service, metric, window, id) {
    return window.split(',').map(month => ({
      month, row: q4Group(data, year, service, metric, month)?.get(id)
    }));
  }

  function q4Examples(data) {
    const focus = (service, metric) => [...(q4Group(data, 2026, service, metric, '03,04,05')?.values() ?? [])]
      .filter(row => data.zones.has(row.LocationID) && q4ZoneValue(row, 'percent').status === 'valid');
    const extrema = (service, metric) => {
      const sorted = focus(service, metric).sort((a, b) => b.pct_change - a.pct_change);
      return {gain: sorted[0], loss: sorted.at(-1)};
    };
    const airport = service => focus(service, 'pickup').find(row => row.LocationID === 138);
    return {
      combinedPickups: extrema('combined', 'pickup'),
      combinedDropoffs: extrema('combined', 'dropoff'),
      yellowPickups: extrema('yellow', 'pickup'),
      fhvhvPickups: extrema('fhvhv', 'pickup'),
      yellowAirport: airport('yellow'),
      fhvhvAirport: airport('fhvhv')
    };
  }

  function createQ4(d3, csv, geometry, mapping, geofence, sharedDates) {
    const data = buildQ4Data(d3.csvParse(csv, parseQ4Row), geometry, mapping);
    const root = document.createElement('section');
    root.className = 'q4-app';
    root.setAttribute('aria-label', 'Question 4 taxi and ride-hail activity by zone');
    root.innerHTML = `<style>
  .q4-app{font:14px/1.5 system-ui,-apple-system,sans-serif;color:#172b3a;max-width:1100px;width:100%;box-sizing:border-box}.q4-app *{box-sizing:border-box}
  .q4-app [hidden]{display:none!important}.q4-app :focus-visible{outline:2px solid #316fb7;outline-offset:2px}
  .q4-controls{display:flex;flex-wrap:wrap;gap:8px 15px;padding:10px;background:#f3f6f8;border:1px solid #d9e2e8;border-radius:6px}
  .q4-app label{display:flex;flex-wrap:wrap;gap:5px;align-items:center}.q4-app select{font:inherit;min-width:0;min-height:34px;border:1px solid #879aa8;border-radius:4px;padding:4px 6px;background:white;color:#172b3a;max-width:100%}
  .q4-scope,.q4-note{font-size:12px;color:#526474;margin:7px 0}.q4-notice{border-left:3px solid #9f6737;padding:8px 12px;margin:10px 0;background:#f7f2ea}
  .q4-date-action{font:inherit;cursor:pointer;background:#fff;color:#172b3a;border:1px solid #879aa8;border-radius:4px;padding:5px 8px}
  .q4-content{display:flex;flex-wrap:wrap;align-items:flex-start;gap:12px;margin-top:12px}
  .q4-map-block{flex:1 1 470px;min-width:0;margin:0}.q4-map{width:100%;height:auto;display:block;background:#eef4f7;border:1px solid #d9e2e8;border-radius:7px}
  .q4-zone{cursor:pointer;stroke:#718593;stroke-width:.45;vector-effect:non-scaling-stroke}.q4-zone:hover,.q4-zone:focus{stroke:#172b3a;stroke-width:1.3}
  .q4-map-legend{font-size:12px;margin:8px 0}.q4-gradient{height:11px;border:1px solid #aebbc4;border-radius:2px;margin-top:3px}
  .q4-ticks{position:relative;height:20px;color:#344b5b}.q4-ticks span{position:absolute;transform:translateX(-50%);white-space:nowrap}.q4-ticks span:first-child{transform:none}.q4-ticks span:last-child{transform:translateX(-100%)}
  .q4-keys{display:flex;flex-wrap:wrap;gap:4px 13px;margin-top:4px}.q4-keys span{display:inline-flex;align-items:center;gap:4px}.q4-keys svg{flex:none}
  .q4-detail{flex:1 1 265px;min-width:0;padding:12px;background:white;border:1px solid #d9e2e8;border-radius:7px}
  .q4-detail label{display:block;font-size:12px}.q4-detail select{display:block;width:100%;margin:4px 0 10px}
  .q4-detail h3,.q4-analysis h3{font-size:16px;line-height:1.35;margin:0 0 5px}.q4-detail p{margin:4px 0}.q4-detail dl,.q4-tip dl{display:grid;grid-template-columns:auto auto;gap:3px 10px;margin:7px 0}.q4-detail dd,.q4-tip dd{margin:0;text-align:right;font-variant-numeric:tabular-nums}
  .q4-months{width:100%;height:auto;display:block}.q4-month-legend{display:flex;flex-wrap:wrap;gap:10px;font-size:12px;color:#526474}.q4-month-legend span::before{display:inline-block;width:9px;height:9px;margin-right:4px;content:'';background:#93a5b1}.q4-month-legend span:nth-child(2)::before{background:#176783}
  .q4-detail ul{font-size:12px;line-height:1.45;margin:6px 0;padding-left:18px}.q4-analysis{border-left:3px solid #176783;padding-left:14px;margin:20px 0}.q4-analysis p{margin:6px 0}
  .q4-tip{position:fixed;z-index:10000;min-width:min(235px,calc(100vw - 16px));max-width:min(340px,calc(100vw - 16px));padding:10px 12px;border-radius:6px;background:#152b3b;color:white;font:12px/1.5 system-ui,sans-serif;pointer-events:none;box-shadow:0 4px 18px #0003}
  .q4-tip p{margin:3px 0}
  </style>
  <div class="q4-controls">
    <label>TLC service <select name="service"></select></label>
    <label>Event <select name="metric"></select></label>
    <label>Comparison year <select name="year"></select></label>
    <label>Matched months <select name="window"></select></label>
    <label>Map color <select name="mode"></select></label>
  </div>
  <p class="q4-scope" aria-live="polite"></p>
  <div class="q4-notice" hidden>
    <span role="status"></span>
    <button type="button" class="q4-date-action" hidden></button>
  </div>
  <div class="q4-content">
    <figure class="q4-map-block">
      <svg class="q4-map" viewBox="0 0 620 500" role="group" aria-label="NYC taxi zones and the advisory Congestion Relief Zone outline"></svg>
      <figcaption class="q4-map-legend"></figcaption>
    </figure>
    <aside class="q4-detail" aria-label="Selected zone comparison">
      <label>Taxi zone <select name="zone"></select></label>
      <div class="q4-selected" aria-live="polite"></div>
      <div class="q4-monthly"></div>
    </aside>
  </div>
  <article class="q4-analysis"><h3>What the observed data shows</h3><div></div></article>
  <div class="q4-tip" role="tooltip" hidden></div>`;

    const controls = Object.fromEntries([...root.querySelectorAll('select')].map(select => [select.name, select]));
    const scope = root.querySelector('.q4-scope');
    const notice = root.querySelector('.q4-notice');
    const noticeText = notice.querySelector('[role=status]');
    const dateAction = notice.querySelector('button');
    let suggestedDates;
    dateAction.addEventListener('click', () => {
      if (!suggestedDates) return;
      sharedDates.set(suggestedDates);
      controls.year.focus();
    });
    const content = root.querySelector('.q4-content');
    const legend = root.querySelector('.q4-map-legend');
    const selected = root.querySelector('.q4-selected');
    const monthly = root.querySelector('.q4-monthly');
    const tooltip = root.querySelector('.q4-tip');
    const count = d3.format(',d');
    const signedCount = d3.format('+,d'), signedPercent = d3.format('+.1f');
    const unavailable = 'Unavailable';
    const dateRange = row => `${row.post_start} through ${row.post_end}`;
    const sequence = (a, b) => d3.interpolateRgb(a, b);
    const negative = sequence('#a14514', '#faf8f3'), positive = sequence('#faf8f3', '#145985');
    const interpolate = fraction => fraction < 0.5 ? negative(fraction * 2) : positive(fraction * 2 - 1);
    let preferredYear = '2026', year = preferredYear;
    const preferredWindows = new Map();
    const projection = d3.geoMercator().fitExtent([[13, 13], [607, 487]], geometry);
    const path = d3.geoPath(projection);
    const svg = d3.select(root.querySelector('.q4-map'));
    const definitions = svg.append('defs');
    let active, dateKey;

    function setOptions(select, options, value) {
      select.replaceChildren(...options.map(([id, label, disabled]) => {
        const option = new Option(label, id);
        option.disabled = Boolean(disabled);
        return option;
      }));
      select.value = value ?? '';
      select.disabled = value == null;
    }

    for (const [state, style] of Object.entries(SHAPES)) {
      const pattern = definitions.append('pattern').attr('id', 'q4-' + state)
        .attr('patternUnits', 'userSpaceOnUse').attr('width', 7).attr('height', 7);
      if (state === 'missing' || state === 'incomplete') {
        pattern.append('rect').attr('width', 7).attr('height', 7).attr('fill', style.background);
      }
      if (style.path) pattern.append('path').attr('d', style.path).attr('stroke', style.color).attr('stroke-width', 1.1);
      else pattern.append('circle').attr('cx', 3.5).attr('cy', 3.5).attr('r', 1.2).attr('fill', style.color);
    }

    const mapZones = svg.append('g').selectAll('path').data(data.features).join('path')
      .attr('class', 'q4-zone').attr('d', path).attr('role', 'button').attr('tabindex', -1)
      .attr('aria-label', shape => `${shape.properties.zone}, ${shape.properties.borough}`)
      .attr('data-zone', shape => shape.id);
    const stateOverlay = svg.append('g').attr('aria-hidden', 'true').attr('pointer-events', 'none')
      .selectAll('path').data(data.features).join('path').attr('d', path);
    const boundary = path(q4BoundaryLines(geofence));
    for (const [color, width] of [['white', 3.4], ['#922947', 1.7]]) {
      svg.append('path').attr('d', boundary).attr('fill', 'none').attr('stroke', color).attr('stroke-width', width)
        .attr('vector-effect', 'non-scaling-stroke').attr('stroke-linejoin', 'round').attr('pointer-events', 'none')
        .attr('aria-hidden', 'true');
    }
    const selectedOutline = svg.append('path').attr('fill', 'none').attr('stroke', '#182e3d')
      .attr('stroke-width', 2).attr('vector-effect', 'non-scaling-stroke').attr('pointer-events', 'none').attr('aria-hidden', 'true');
    const features = new Map(data.features.map(shape => [shape.id, shape]));

    function clearTooltip() { tooltip.hidden = true; }
    function formatChange(value, mode) {
      if (value === null) return unavailable;
      if (value === 0) return mode === 'absolute' ? '0' : '0%';
      return mode === 'absolute' ? signedCount(value) : signedPercent(value) + '%';
    }
    function statusText(row) {
      const {status} = q4ZoneValue(row, 'percent');
      if (status === 'low') return 'Complete matched coverage. Percentage suppressed below 1,000 baseline trips per month.';
      if (status === 'zero') return 'Complete matched coverage. The 2024 baseline is zero.';
      if (status === 'incomplete') return `Incomplete coverage (${row.matched_months}/${row.requested_months} matched months).`;
      if (status === 'missing') {
        if (row?.base_trips == null && row?.post_trips == null) return 'Both period counts are unavailable.';
        return row?.base_trips == null ? 'The 2024 baseline count is missing.' :
          row?.post_trips == null ? 'The comparison-year count is missing.' : 'Change is unavailable.';
      }
      return 'Complete matched coverage. Baseline meets the volume threshold.';
    }
    function comparisonContent(id, row) {
      const zone = data.zones.get(id);
      const title = document.createElement('h3');
      title.textContent = zone.zone;
      const borough = document.createElement('p');
      borough.textContent = `${zone.borough} · TLC zone ${id}${zone.official_cbd_member ? ' · MTA CBD taxi zone' : ''}`;
      const fields = [
        ['2024 baseline', row?.base_trips == null ? unavailable : count(row.base_trips)],
        [active.year + ' trips', row?.post_trips == null ? unavailable : count(row.post_trips)],
        ['Trip-count change', formatChange(q4ZoneValue(row, 'absolute').value, 'absolute')],
        ['Percentage change', formatChange(q4ZoneValue(row, 'percent').value, 'percent')]
      ];
      const list = document.createElement('dl');
      for (const [label, value] of fields) {
        const term = document.createElement('dt'), detail = document.createElement('dd');
        term.textContent = label;
        detail.textContent = value;
        list.append(term, detail);
      }
      const status = document.createElement('p');
      status.className = 'q4-note';
      status.textContent = statusText(row);
      return [title, borough, list, status];
    }
    function showTooltip(event, shape) {
      if (!active) return;
      tooltip.replaceChildren(...comparisonContent(shape.id, active.rows.get(shape.id)));
      tooltip.hidden = false;
      const box = tooltip.getBoundingClientRect();
      tooltip.style.left = `${Math.max(8, Math.min(window.innerWidth - box.width - 8, event.clientX + 12))}px`;
      tooltip.style.top = `${Math.max(8, Math.min(window.innerHeight - box.height - 8, event.clientY + 12))}px`;
    }
    function drawDetail() {
      if (!active) return;
      const id = Number(controls.zone.value);
      selectedOutline.attr('d', path(features.get(id)));
      mapZones.attr('aria-pressed', shape => shape.id === id ? 'true' : 'false');
      selected.replaceChildren(...comparisonContent(id, active.rows.get(id)));
      monthly.replaceChildren();
      const series = q4MonthlyDetail(data, active.year, active.service, active.metric, active.window, id);
      const paint = d3.select(monthly);
      paint.append('h3').style('margin-top', '12px').text('Matched monthly counts');
      const keys = paint.append('div').attr('class', 'q4-month-legend');
      keys.append('span').text('2024 baseline');
      keys.append('span').text(active.year);
      const eligible = series.filter(({row}) => {
        const {status} = q4ZoneValue(row, 'absolute');
        return status !== 'missing' && status !== 'incomplete';
      });
      const rangeMax = d3.max(eligible, ({row}) => Math.max(row.base_trips, row.post_trips)) || 1;
      const scale = d3.scaleLinear([0, rangeMax], [0, 217]);
      const chart = paint.append('svg').attr('class', 'q4-months').attr('viewBox', `0 0 280 ${series.length * 30 + 3}`)
        .attr('role', 'img').attr('aria-label', 'Paired trip counts by selected month. Exact values follow.');
      const bands = chart.selectAll('g').data(series).join('g').attr('transform', (_, i) => `translate(0,${i * 30 + 3})`);
      bands.append('text').attr('x', 0).attr('y', 16).attr('fill', '#526474').attr('font-size', 11)
        .text(({month}) => MONTHS[month]);
      for (const [field, y, fill] of [['base_trips', 2, '#93a5b1'], ['post_trips', 13, '#176783']]) {
        bands.filter(item => eligible.includes(item)).append('rect').attr('x', 58).attr('y', y).attr('height', 8)
          .attr('width', ({row}) => scale(row[field])).attr('fill', fill);
      }
      bands.filter(item => !eligible.includes(item)).append('text').attr('x', 58).attr('y', 16).attr('font-size', 11)
        .attr('fill', '#526474').text('Counts unavailable for comparison');
      paint.append('ul').selectAll('li').data(series).join('li').text(({month, row}) => {
        const base = row?.base_trips == null ? unavailable : count(row.base_trips);
        const post = row?.post_trips == null ? unavailable : count(row.post_trips);
        const pct = q4ZoneValue(row, 'percent');
        return `${MONTHS[month]} · ${base} → ${post} · ${pct.status === 'valid' ? formatChange(pct.value, 'percent') : SHAPES[pct.status].label}`;
      });
    }
    function selectFeature(id) {
      controls.zone.value = String(id);
      clearTooltip();
      drawDetail();
    }
    mapZones.on('pointermove', showTooltip).on('pointerleave', clearTooltip)
      .on('click', (_, shape) => selectFeature(shape.id))
      .on('keydown', (event, shape) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectFeature(shape.id);
        }
      });

    function drawLegend(palette, position, mode, limit, counts) {
      const levels = [-limit, -limit / 4, 0, limit / 4, limit];
      const samples = d3.range(17).map(i => palette(position.invert(i * 6.25)));
      const ends = mode === 'absolute' ? 'trip-count change' : 'percentage change';
      const labels = levels.map((level, i) => {
        const sign = i === 0 ? '≤' : i === levels.length - 1 ? '≥' : '';
        const display = mode === 'absolute' ? (level === 0 ? '0' : signedCount(level)) : (level === 0 ? '0%' : d3.format('+d')(level) + '%');
        return `<span style="left:${position(level)}%">${sign}${display}</span>`;
      }).join('');
      const keys = Object.entries(SHAPES).map(([state, style]) =>
        `<span><svg width="19" height="12" aria-hidden="true"><rect width="19" height="12" fill="${style.background}"/><rect width="19" height="12" fill="url(#q4-${state})" stroke="#7e8d98" stroke-width=".7"/></svg>${style.label} (${counts[state] ?? 0})</span>`).join('');
      legend.innerHTML = `<strong>2024 to ${active.year} ${ends}</strong><div class="q4-gradient" style="background:linear-gradient(to right,${samples.join(',')})"></div><div class="q4-ticks">${labels}</div><div class="q4-keys">${keys}<span><svg width="19" height="12" aria-hidden="true"><path d="M0 6H19" stroke="#922947" stroke-width="2"/></svg>Advisory CRZ boundary</span></div><p class="q4-note">Orange indicates a decrease. Blue indicates an increase. Colors saturate at the labeled ends.${mode === 'absolute' ? ' Low-volume and zero-baseline patterns overlay valid count changes.' : ''}</p>`;
    }
    function render() {
      clearTooltip();
      const {start, end, completeMonths} = sharedDates.monthlyContext();
      const nextDateKey = start + '/' + end;
      const service = controls.service.value, metric = controls.metric.value, mode = controls.mode.value;
      const choices = new Map(YEARS.map(option => [String(option),
        q4ComparisonWindows(data, completeMonths, service, metric, option)]));
      if (dateKey !== nextDateKey) {
        const eligibleYears = [...choices.keys()].filter(option => choices.get(option).eligible.length);
        year = eligibleYears.includes(preferredYear) ? preferredYear : eligibleYears.at(-1) ?? preferredYear;
      }
      dateKey = nextDateKey;
      const {published, eligible} = choices.get(year);
      const preferredWindow = preferredWindows.get(year);
      const selectedWindow = eligible.includes(preferredWindow) ? preferredWindow : eligible[0];
      controls.year.value = year;
      setOptions(controls.window, eligible.map(windowId => [windowId, periodLabel(windowId)]), selectedWindow);
      const records = q4Group(data, year, service, metric, selectedWindow);
      active = records ? {year, service, metric, mode, window: selectedWindow, rows: records} : null;
      notice.hidden = Boolean(active);
      content.hidden = !active;
      const unavailableYears = [...choices.keys()].filter(option => !choices.get(option).eligible.length);
      scope.textContent = `Q1 selection ${start} through ${end}. Q4 uses whole, published March–May windows only.`;
      suggestedDates = undefined;
      dateAction.hidden = true;
      if (!active) {
        if (!published.length) {
          noticeText.textContent = `No ${year} comparison was published for ${SERVICES[service]} ${METRICS[metric].toLowerCase()}.`;
          return;
        }
        const suggestion = q4Group(data, year, service, metric, published[0]).values().next().value;
        suggestedDates = {start: suggestion.post_start, end: suggestion.post_end};
        noticeText.textContent = `The Q1 dates include no full supported month for the ${year} comparison. Include a whole month within March–May ${year}.`;
        dateAction.textContent = `Set shared Q1 dates to ${periodLabel(published[0])} ${year}`;
        dateAction.hidden = false;
        return;
      }
      if (unavailableYears.length) {
        const other = unavailableYears[0];
        notice.hidden = false;
        noticeText.textContent = choices.get(other).published.length
          ? `${other} requires a full supported month within the Q1 dates. Choose ${other} above to see how to include it.`
          : `No ${other} comparison was published for this service and event.`;
      }
      const first = records.values().next().value;
      const exact = first.post_start === start && first.post_end === end;
      scope.textContent += ` Showing ${SERVICES[service]} ${METRICS[metric].toLowerCase()} for ${dateRange(first)}, compared with ${first.reference_start} through ${first.reference_end}.` +
        (exact ? '' : ' Dates outside this matched window are excluded.');
      const limit = mode === 'absolute' ? 16000 * first.requested_months : 80;
      const color = d3.scaleDivergingSymlog([-limit, 0, limit], interpolate).constant(limit / 8).clamp(true);
      const position = d3.scaleSymlog([-limit, limit], [0, 100]).constant(limit / 8);
      const styles = new Map(data.features.map(shape => [shape.id, q4ZoneValue(records.get(shape.id), mode)]));
      const counts = {};
      for (const style of styles.values()) counts[style.status] = (counts[style.status] ?? 0) + 1;
      mapZones.attr('fill', shape => {
        const {status, value} = styles.get(shape.id);
        return value !== null ? color(value) : SHAPES[status]?.background ?? SHAPES.missing.background;
      });
      stateOverlay.attr('fill', shape => {
        const {status} = styles.get(shape.id);
        return status === 'valid' ? 'none' : `url(#q4-${status})`;
      });
      drawLegend(color, position, mode, limit, counts);
      drawDetail();
    }

    setOptions(controls.year, YEARS.map(option => [String(option), String(option)]), year);
    setOptions(controls.service, Object.entries(SERVICES), 'combined');
    setOptions(controls.metric, Object.entries(METRICS), 'dropoff');
    setOptions(controls.mode, [['percent', 'Percentage change'], ['absolute', 'Absolute trip-count change']], 'percent');
    const orderedZones = [...data.zones.values()].sort((a, b) => a.borough.localeCompare(b.borough) || a.zone.localeCompare(b.zone));
    setOptions(controls.zone, orderedZones.map(zone => [String(zone.LocationID), `${zone.zone} · ${zone.borough} (${zone.LocationID})`]), '161');
    for (const [name, control] of Object.entries(controls)) control.addEventListener('change', () => {
      if (name === 'zone') selectFeature(control.value);
      else {
        if (name === 'year') preferredYear = year = control.value;
        if (name === 'window') preferredWindows.set(year, control.value);
        render();
      }
    });

    const e = q4Examples(data);
    const percent = row => formatChange(row.pct_change, 'percent');
    const named = row => `${row.zone} (${row.borough})`;
    const analysis = d3.select(root.querySelector('.q4-analysis div'));
    if (e.combinedDropoffs.gain && e.combinedPickups.gain) {
      const {gain, loss} = e.combinedDropoffs;
      analysis.append('p').text(`Across March–May 2026 versus the same months in 2024, ${named(gain)} had the largest valid combined drop-off increase (${percent(gain)}, ${count(gain.base_trips)} to ${count(gain.post_trips)} trips). ${named(loss)} had the largest decrease (${percent(loss)}). For combined pickups, the largest increase was ${named(e.combinedPickups.gain)} (${percent(e.combinedPickups.gain)}) and the largest decrease was ${named(e.combinedPickups.loss)} (${percent(e.combinedPickups.loss)}).`);
    }
    if (e.yellowPickups.gain && e.fhvhvPickups.gain && e.yellowAirport && e.fhvhvAirport) {
      analysis.append('p').text(`The largest valid pickup gain for yellow taxi was ${named(e.yellowPickups.gain)} (${percent(e.yellowPickups.gain)}, from ${count(e.yellowPickups.gain.base_trips)} trips). The largest HVFHV gain was ${named(e.fhvhvPickups.gain)} (${percent(e.fhvhvPickups.gain)}). At LaGuardia, the yellow taxi pickup change was ${percent(e.yellowAirport)} and the HVFHV change was ${percent(e.fhvhvAirport)}. These are recorded endpoint counts. They cannot identify individual mode switching or the effect of the toll.`);
    }
    const unsubscribe = sharedDates.subscribe(state => {
      if (state.start + '/' + state.end !== dateKey) render();
    });
    render();
    return {node: root, destroy() { unsubscribe(); clearTooltip(); }};
  }
  return {createQ4, q4BoundaryLines};
}
;

const _32 = function q5Tlc(loadAttachment,FileAttachment){return(
loadAttachment(
  () => FileAttachment("q5_tlc_zone_group.json").json()
)
)};

const _33 = function q5Geography(loadAttachment,FileAttachment){return(
loadAttachment(
  () => FileAttachment("q5_geography_status.json").json()
)
)};

const _34 = function q5Module(Option,ResizeObserver)
{
  // Q5 uses the published group totals and geography ledger. The views only read them.
  const SERVICES = {combined: 'Both combined', yellow: 'Yellow taxi', fhvhv: 'HVFHV (Uber/Lyft category)'};
  const METRICS = {dropoff: 'Drop-offs', pickup: 'Pickups'};
  const YEARS = [2025, 2026];
  const MONTHS = {'03': 'March', '04': 'April', '05': 'May'};
  const WINDOWS = ['03,04,05', '03,04', '04,05', '03', '04', '05'];
  const COMPLETE = 'complete_approved_sources';
  const groupKey = (year, service, metric, window) => [year, service, metric, window].join('/');
  const DISPLAY = [
    {id: 'inside', name: 'Inside CRZ', lines: ['Inside', 'CRZ'], fill: '#8dbed2', stroke: '#285774', dash: null},
    {id: 'north', name: 'Adjacent north of 60th Street', lines: ['North of', '60th St'], fill: '#e3ad77', stroke: '#8b441a', dash: null},
    {id: 'river', name: 'Adjacent across the East River', lines: ['Across the', 'East River'], fill: '#92c7a6', stroke: '#236242', dash: null},
    {id: 'outside', name: 'Other outside zones', lines: ['Other', 'outside'], fill: '#e0e5e9', stroke: '#586977', dash: null},
    {id: 'unresolved', name: 'Unresolved classification', lines: ['Unresolved'], fill: '#e5d3ec', stroke: '#734d85', dash: null}
  ];
  const OFF_MAP = {nonspatial: 'Nonspatial IDs', missing: 'Missing zone ID', invalid: 'Invalid zone ID'};
  const DISPLAY_BY_ID = new Map(DISPLAY.map(group => [group.id, group]));
  const periodLabel = window => {
    const months = window.split(',');
    return months.length === 1 ? MONTHS[months[0]] : `${MONTHS[months[0]]}–${MONTHS[months.at(-1)]}`;
  };

  function buildQ5Data(rows, geometry, mapping, ledger) {
    const assignments = new Map();
    const lists = {
      inside: ledger.verified_inside_ids, north: ledger.north_adjacent_ids,
      river: ledger.east_river_adjacent_ids, outside: ledger.ordinary_outside_ids,
      unresolved: ledger.adjacency_unresolved_ids
    };
    const unresolvedIds = [...lists.unresolved].sort((a, b) => a - b).join();
    for (const [group, ids] of Object.entries(lists)) for (const id of ids) {
      if (assignments.has(id)) throw new Error('Q5 geography groups overlap at ' + id);
      assignments.set(id, group);
    }
    const official = new Map(mapping.map(zone => [zone.LocationID, zone]));
    if (geometry.type !== 'FeatureCollection' || official.size !== mapping.length || geometry.features.length !== assignments.size) {
      throw new Error('Q5 geography does not match the group ledger');
    }
    const zones = new Map();
    const features = geometry.features.map(shape => {
      const id = shape.properties.LocationID;
      const zone = official.get(id), group = assignments.get(id);
      if (!zone || !group || zones.has(id) || shape.id !== id || zone.zone !== shape.properties.zone ||
          zone.borough !== shape.properties.borough || zone.official_cbd_member !== (group === 'inside') ||
          zone.official_cbd_member !== shape.properties.official_cbd_member) {
        throw new Error('Q5 zone and group mismatch for LocationID ' + id);
      }
      zones.set(id, {name: zone.zone, borough: zone.borough, group});
      return {shape, id, group, name: zone.zone, borough: zone.borough};
    });

    const groups = new Map();
    for (const row of rows) {
      const id = row.zone_group, ids = lists[id];
      if (!WINDOWS.includes(row.window_id) || !YEARS.includes(row.post_year) || !Object.hasOwn(SERVICES, row.service) ||
          !Object.hasOwn(METRICS, row.metric) || row.reference_year !== 2024 ||
          row.comparison_rule !== 'same_calendar_months_reference_2024' || row.geography_version !== ledger.version ||
          (!ids && !Object.hasOwn(OFF_MAP, id))) throw new Error('Unsupported Q5 group/window/reference');
      if ((ids && row.n_zones !== ids.length) || (id === 'unresolved' &&
          (row.classification_status !== 'unresolved_boundary_or_adjacency' || [...row.unresolved_zone_ids].sort((a, b) => a - b).join() !== unresolvedIds))) {
        throw new Error('Q5 group totals and geography differ for ' + id);
      }
      const key = groupKey(row.post_year, row.service, row.metric, row.window_id);
      if (!groups.has(key)) groups.set(key, new Map());
      if (groups.get(key).has(id)) throw new Error('Duplicate Q5 group ' + key + '/' + id);
      groups.get(key).set(id, row);
    }
    if (!groups.size) throw new Error('Missing Q5 group totals');
    return {groups, zones, features, lists};
  }

  const q5Groups = (data, year, service, metric, window) => data.groups.get(groupKey(year, service, metric, window));
  function q5AvailableWindows(data, completeMonths, service, metric) {
    const dates = new Set(completeMonths);
    return Object.fromEntries(YEARS.map(year => [year, WINDOWS.filter(window =>
      q5Groups(data, year, service, metric, window) && window.split(',').every(month => dates.has(`${year}-${month}`)))]));
  }

  function q5Comparison(row) {
    if (!row || row.base_trips == null || row.post_trips == null ||
        ['missing_baseline', 'missing_post_period'].includes(row.comparison_status)) {
      return {status: 'Unavailable', base: null, post: null, percent: null};
    }
    if (row.coverage_status !== COMPLETE || row.period_coverage_status !== COMPLETE ||
        row.matched_months !== row.requested_months || row.comparison_status === 'partial_coverage') {
      return {status: 'Incomplete', base: null, post: null, percent: null};
    }
    if (row.base_trips === 0 && row.comparison_status === 'zero_baseline') {
      return {status: 'Zero baseline', base: row.base_trips, post: row.post_trips, percent: null};
    }
    if (row.base_trips > 0 && row.comparison_status === 'valid' && Number.isFinite(row.pct_change)) {
      return {status: 'Complete', base: row.base_trips, post: row.post_trips, percent: row.pct_change};
    }
    return {status: 'Unavailable', base: null, post: null, percent: null};
  }

  function createQ5(d3, rows, geometry, mapping, ledger, boundary, sharedDates) {
    const data = buildQ5Data(rows, geometry, mapping, ledger);
    const root = document.createElement('section');
    root.className = 'q5-app';
    root.setAttribute('aria-label', 'Question 5 activity just outside the congestion zone');
    root.innerHTML = `<style>
  .q5-app{font:14px/1.5 system-ui,-apple-system,sans-serif;color:#172b3a;max-width:1100px;width:100%;box-sizing:border-box}.q5-app *{box-sizing:border-box}
  .q5-app [hidden]{display:none!important}.q5-app :focus-visible{outline:2px solid #316fb7;outline-offset:2px}
  .q5-controls{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;padding:10px;background:#f3f6f8;border:1px solid #d9e2e8;border-radius:7px}
  .q5-controls label{display:flex;flex-wrap:wrap;align-items:center;gap:5px}.q5-app select,.q5-app button{font:inherit;min-height:32px;background:#fff;color:#172b3a;border:1px solid #879aa8;border-radius:4px;padding:3px 7px}
  .q5-app h3{font-size:16px;line-height:1.35;margin:0 0 4px}.q5-note,.q5-scope,.q5-reading{font-size:12px;color:#526474;margin:6px 0}.q5-message{padding:8px 11px;background:#f7f2ea;border-left:3px solid #9f6737;margin:8px 0}
  .q5-layout{display:flex;flex-wrap:wrap;align-items:flex-start;gap:12px;margin:10px 0}.q5-panel{flex:1 1 340px;min-width:0;border:1px solid #d9e2e8;border-radius:7px;padding:10px;background:#fff}
  .q5-svg{width:100%;height:auto;display:block;font:12px system-ui,sans-serif}.q5-map{background:#eef4f7;border-radius:5px;border:1px solid #d9e2e8}
  .q5-zone{cursor:pointer;vector-effect:non-scaling-stroke}.q5-zone:hover{stroke:#142b3a!important;stroke-width:1.7!important}
  .q5-keys{display:flex;flex-wrap:wrap;align-items:center;gap:5px 9px;margin-top:8px;font-size:12px}
  .q5-keys button,.q5-keys span{display:inline-flex;gap:5px;align-items:center}.q5-keys svg{display:block;flex:none}
  .q5-keys button{font-size:12px;cursor:pointer;min-height:28px;border-color:#adbbc5}.q5-keys button[aria-pressed=true]{border:2px solid #203e50;padding:2px 6px;background:#e7f0f4}
  .q5-keys [aria-disabled=true]{color:#536575}.q5-clear{margin-left:auto;cursor:pointer}.q5-app button:disabled{opacity:.55;cursor:default}
  .q5-bars .tick text,.q5-bars .domain{color:#526474}.q5-bar-target{cursor:pointer}
  .q5-detail{padding:9px 11px;border:1px solid #d9e2e8;border-radius:7px;margin:9px 0}.q5-detail p{margin:3px 0}
  .q5-detail ul{margin:5px 0;padding-left:19px;font-size:12px}.q5-detail details{margin-top:8px;font-size:12px}
  .q5-analysis{border-left:3px solid #176783;padding-left:14px;margin:18px 0}.q5-analysis p{margin:6px 0}
  </style>
  <div class="q5-controls">
    <label>TLC service <select name="service"></select></label>
    <label>Event <select name="metric"></select></label>
    <label>Comparison year <select name="year"></select></label>
    <label>Matched months <select name="window"></select></label>
    <label>Map extent <select name="extent"></select></label>
    <button class="q5-clear" type="button">Clear highlight</button>
  </div>
  <p class="q5-scope" aria-live="polite"></p>
  <p class="q5-message" hidden></p>
  <div class="q5-layout">
    <section class="q5-panel">
      <h3>A · Taxi-zone groups</h3>
      <p class="q5-note">Select a zone, or use a group key below the map.</p>
      <svg class="q5-svg q5-map" viewBox="0 0 500 395" role="group" aria-label="Taxi-zone groups around the advisory CRZ boundary"></svg>
      <div class="q5-keys q5-map-keys"></div>
    </section>
    <section class="q5-panel">
      <h3>B · Trips by zone group</h3>
      <p class="q5-note">Hover or focus a bar pair to highlight its zones. Select a pair to keep it highlighted.</p>
      <div class="q5-keys q5-bar-keys"></div>
      <svg class="q5-svg q5-bars" role="group" aria-label="2024 and post-period trip counts by taxi-zone group"></svg>
      <p class="q5-note">Percent labels compare published group totals. Dashed placeholders indicate unavailable comparisons.</p>
    </section>
  </div>
  <section class="q5-detail" aria-label="Group comparison detail">
    <div class="q5-current" aria-live="polite"></div>
    <details><summary>Records without mapped zones</summary><ul class="q5-off-map"></ul></details>
  </section>
  <article class="q5-analysis"><h3>What the observed data shows</h3><div></div></article>`;

    const controls = Object.fromEntries([...root.querySelectorAll('select')].map(select => [select.name, select]));
    const scope = root.querySelector('.q5-scope'), message = root.querySelector('.q5-message');
    const mapKey = root.querySelector('.q5-map-keys'), barKey = root.querySelector('.q5-bar-keys');
    const clear = root.querySelector('.q5-clear');
    const current = root.querySelector('.q5-current');
    const count = d3.format(',d'), signed = d3.format('+.1f');
    const percentage = value => value === 0 ? '0.0%' : signed(value) + '%';
    const preferred = {year: '2026', window: '03,04,05'};
    let active, pinned, preview, selectedZone, dateKey, barWidth, frame;
    const width = 500, height = 395;
    const map = d3.select(root.querySelector('.q5-map'));
    const bars = d3.select(root.querySelector('.q5-bars'));
    let barTargets;

    function options(select, entries, value) {
      select.replaceChildren(...entries.map(([id, label, disabled]) => {
        const option = new Option(label, id);
        option.disabled = Boolean(disabled);
        return option;
      }));
      select.value = value ?? '';
      select.disabled = value == null;
    }

    const definitions = map.append('defs');
    const pattern = definitions.append('pattern').attr('id', 'q5-unresolved')
      .attr('patternUnits', 'userSpaceOnUse').attr('width', 7).attr('height', 7);
    pattern.append('rect').attr('width', 7).attr('height', 7).attr('fill', DISPLAY_BY_ID.get('unresolved').fill);
    pattern.append('path').attr('d', 'M-1,1L1,-1M0,7L7,0M6,8L8,6')
      .attr('stroke', '#734d85').attr('stroke-width', 1);
    const groupFill = group => group.id === 'unresolved' ? 'url(#q5-unresolved)' : group.fill;
    function pin(group, zone = null) {
      pinned = group;
      preview = null;
      selectedZone = zone;
      applyHighlight();
    }
    const shapes = map.append('g').selectAll('path').data(data.features).join('path')
      .attr('class', 'q5-zone').attr('role', 'button').attr('tabindex', -1)
      .attr('aria-label', item => `${item.name}, ${item.borough}, zone ${item.id}. ${DISPLAY_BY_ID.get(item.group).name}`)
      .attr('fill', item => groupFill(DISPLAY_BY_ID.get(item.group)))
      .on('click', (_, item) => pin(item.group, item.id))
      .on('keydown', (event, item) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          pin(item.group, item.id);
        }
      });
    const linework = map.append('g').attr('pointer-events', 'none').attr('aria-hidden', 'true').selectAll('path')
      .data([{color: '#fff', width: 3.6}, {color: '#922947', width: 1.8}]).join('path')
      .attr('fill', 'none').attr('stroke', item => item.color).attr('stroke-width', item => item.width)
      .attr('vector-effect', 'non-scaling-stroke').attr('stroke-linejoin', 'round');
    function drawMap() {
      const inset = [[10, 10], [width - 10, height - 10]];
      // The vicinity framing affects the camera only. Group membership comes from the ledger.
      const viewpoint = {type: 'MultiPoint', coordinates: [[-74.044, 40.682], [-73.931, 40.791]]};
      const view = controls.extent.value === 'city' ? geometry : viewpoint;
      const path = d3.geoPath(d3.geoMercator().fitExtent(inset, view).clipExtent([[0, 0], [width, height]]));
      shapes.attr('d', item => path(item.shape));
      linework.attr('d', path(boundary));
    }
    const swatch = group => `<svg width="18" height="12" aria-hidden="true"><rect x="1" y="1" width="16" height="10" fill="${groupFill(group)}" stroke="${group.stroke}"${group.dash ? ' stroke-dasharray="' + group.dash + '"' : ''}/></svg>`;
    mapKey.innerHTML = DISPLAY.map(group =>
      `<button type="button" data-group="${group.id}" aria-pressed="false">${swatch(group)}${group.name} (${data.lists[group.id].length})</button>`
    ).join('') + '<span><svg width="18" height="12" aria-hidden="true"><path d="M0 6H18" stroke="#922947" stroke-width="2"/></svg>Advisory CRZ boundary</span>';
    for (const button of mapKey.querySelectorAll('button')) button.addEventListener('click', () => pin(button.dataset.group));

    function applyHighlight() {
      const group = preview ?? pinned;
      shapes.attr('opacity', item => group && item.group !== group ? 0.36 : 1)
        .attr('stroke', item => group === item.group ? '#20364a' : DISPLAY_BY_ID.get(item.group).stroke)
        .attr('stroke-width', item => item.id === selectedZone ? 2 : group === item.group ? 0.95 : item.group === 'outside' ? 0.4 : 0.65)
        .attr('aria-pressed', item => item.group === pinned ? 'true' : 'false');
      barTargets?.attr('aria-pressed', item => item.group.id === pinned ? 'true' : 'false')
        .select('.q5-highlight').attr('fill', item => item.group.id === group ? '#e6f0f4' : 'transparent')
        .attr('stroke', item => item.group.id === group ? '#315a78' : 'transparent');
      for (const button of mapKey.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(button.dataset.group === group));
      }
      clear.disabled = !pinned && !preview;
      drawDetail(group);
    }

    function controlPreview(group) {
      preview = group;
      applyHighlight();
    }
    function drawDetail(group) {
      current.replaceChildren();
      const detail = d3.select(current);
      if (!group) {
        detail.append('p').attr('class', 'q5-note').text('Select a bar pair or zone to inspect a group’s matched counts.');
        return;
      }
      const info = DISPLAY_BY_ID.get(group);
      const zone = selectedZone && !preview ? data.zones.get(selectedZone) : null;
      detail.append('h3').text(info.name + ' · ' + data.lists[group].length + ' zones');
      if (zone) detail.append('p').text(`Selected zone: ${zone.name}, ${zone.borough} (${selectedZone}). The bars show its group total.`);
      if (group === 'unresolved') {
        const cases = ledger.reviewed_boundary_zones.filter(item => item.group === group &&
          (!zone || item.LocationID === selectedZone));
        detail.append('ul').selectAll('li').data(cases).join('li')
          .text(item => `${item.zone} (${item.LocationID}). ${item.reason}`);
      }
      const result = q5Comparison(active?.groups.get(group));
      detail.append('p').text(result.base === null ? 'Comparison ' + result.status.toLowerCase() + '.' :
        `2024: ${count(result.base)} · ${active.year}: ${count(result.post)} · ${result.percent === null ? result.status : percentage(result.percent)}`);
      if (active && active.window.includes(',')) {
        detail.append('ul').selectAll('li').data(active.window.split(',')).join('li').text(month => {
          const values = q5Comparison(q5Groups(data, active.year, active.service, active.metric, month)?.get(group));
          return values.base === null ? `${MONTHS[month]} · ${values.status}` :
            `${MONTHS[month]} · ${count(values.base)} → ${count(values.post)} · ${values.percent === null ? values.status : percentage(values.percent)}`;
        });
      }
    }

    function drawBars() {
      const items = DISPLAY.map(group => ({group, ...q5Comparison(active?.groups.get(group.id))}));
      bars.selectAll('*').remove();
      barTargets = undefined;
      barWidth = Math.max(305, Math.round(bars.node().getBoundingClientRect().width) || 495);
      const h = 340, left = 45, top = 20, bottom = 280, right = barWidth - 8;
      bars.attr('viewBox', `0 0 ${barWidth} ${h}`);
      const horizontal = d3.scaleBand(DISPLAY.map(group => group.id), [left, right]).paddingInner(0.13);
      const max = d3.max(items, item => Math.max(item.base ?? 0, item.post ?? 0)) || 1;
      const y = d3.scaleLinear([0, max * 1.16], [bottom, top]).nice(5);
      bars.append('g').attr('transform', `translate(${left},0)`)
        .call(d3.axisLeft(y).ticks(5).tickFormat(d3.format('~s')).tickSize(-(right - left)).tickSizeOuter(0))
        .call(axis => axis.selectAll('.tick line').attr('stroke-opacity', 0.25));
      bars.append('text').attr('x', left).attr('y', 13).attr('fill', '#526474')
        .text(active?.metric === 'pickup' ? 'Pickups' : 'Trips ending in group');
      const groups = bars.append('g').selectAll('g').data(items).join('g')
        .attr('transform', item => `translate(${horizontal(item.group.id)},0)`);
      const band = horizontal.bandwidth();
      barTargets = groups
        .attr('role', 'button').attr('tabindex', 0).attr('class', 'q5-bar-target')
        .attr('aria-label', item => `${item.group.name}. ${item.base === null ? item.status :
          `2024 ${count(item.base)} trips, ${active.year} ${count(item.post)} trips, ${item.percent === null ? item.status : percentage(item.percent)}`}`)
        .on('pointerenter', (_, item) => controlPreview(item.group.id)).on('pointerleave', () => controlPreview(null))
        .on('focus', (_, item) => controlPreview(item.group.id)).on('blur', () => controlPreview(null))
        .on('click', (_, item) => pin(item.group.id))
        .on('keydown', (event, item) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            pin(item.group.id);
          }
        });
      barTargets.append('rect').attr('class', 'q5-highlight').attr('x', -2).attr('y', top)
        .attr('width', band + 4).attr('height', bottom - top + 51).attr('rx', 3);
      const barSize = Math.min(25, band * 0.34), gap = Math.min(4, band * 0.09);
      const painted = groups.filter(item => item.base !== null);
      for (const [field, x] of [['base', band / 2 - barSize - gap / 2], ['post', band / 2 + gap / 2]]) {
        painted.append('rect').attr('x', x).attr('width', barSize)
          .attr('y', item => item[field] === 0 ? bottom - 1 : y(item[field]))
          .attr('height', item => item[field] === 0 ? 1 : bottom - y(item[field]))
          .attr('fill', item => field === 'base' ? '#bcc7ce' : groupFill(item.group))
          .attr('stroke', item => field === 'base' ? '#7a8e9b' : item.group.stroke).attr('stroke-width', 0.7);
      }
      painted.append('text').attr('x', band / 2).attr('y', item => y(Math.max(item.base, item.post)) - 7)
        .attr('text-anchor', 'middle').attr('font-size', 11).attr('font-weight', 650).attr('fill', '#20394d')
        .text(item => item.percent === null ? item.status : percentage(item.percent));
      const gaps = groups.filter(item => item.base === null);
      gaps.append('rect').attr('x', 1).attr('width', Math.max(0, band - 2)).attr('y', bottom - 23).attr('height', 19)
        .attr('fill', 'none').attr('stroke', '#7e8f9c').attr('stroke-dasharray', '3 2');
      gaps.append('text').attr('x', band / 2).attr('y', bottom - 10).attr('text-anchor', 'middle').attr('fill', '#526474')
        .attr('font-size', band < 58 ? 8 : 10).text(item => item.status);
      groups.append('text').attr('x', band / 2).attr('y', bottom + 17).attr('text-anchor', 'middle').attr('font-size', 11)
        .attr('fill', '#344b5b').selectAll('tspan').data(item => item.group.lines).join('tspan')
        .attr('x', band / 2).attr('dy', (_, index) => index ? 13 : 0).text(label => label);
      barKey.innerHTML = `<span><svg width="18" height="12" aria-hidden="true"><rect x="1" y="1" width="16" height="10" fill="#bcc7ce" stroke="#7a8e9b"/></svg>2024 baseline</span>
      <span>${swatch(DISPLAY_BY_ID.get('inside'))}${active?.year ?? 'Post-period'} (group colors)</span>`;
    }

    function drawOffMap() {
      d3.select(root.querySelector('.q5-off-map')).selectAll('li').data(Object.entries(OFF_MAP)).join('li')
        .text(([id, label]) => {
          const item = q5Comparison(active?.groups.get(id));
          return item.base === null ? `${label} · ${item.status}` :
            `${label} · 2024: ${count(item.base)} · ${active.year}: ${count(item.post)} · ${item.percent === null ? item.status : percentage(item.percent)}`;
        });
    }
    function render() {
      const context = sharedDates.monthlyContext();
      dateKey = context.start + '/' + context.end;
      const service = controls.service.value, metric = controls.metric.value;
      const choices = q5AvailableWindows(data, context.completeMonths, service, metric);
      const years = YEARS.map(String).filter(year => choices[year].length);
      const year = years.includes(preferred.year) ? preferred.year : years.at(-1);
      const windows = choices[year] ?? [];
      const window = windows.includes(preferred.window) ? preferred.window : windows[0];
      options(controls.year, YEARS.map(year => [String(year), String(year), !choices[year].length]), year);
      options(controls.window, windows.map(window => [window, periodLabel(window)]), window);
      const groups = q5Groups(data, year, service, metric, window);
      active = groups ? {groups, year, service, metric, window} : null;
      const row = groups?.values().next().value;
      scope.textContent = `Q1 selection ${context.start} through ${context.end}. Q5 uses published whole March–May windows.` + (active ?
        ` Showing ${SERVICES[service]} ${METRICS[metric].toLowerCase()} for ${row.post_start} through ${row.post_end}, compared with the same months of 2024.` : '');
      message.hidden = Boolean(active);
      message.textContent = 'No complete supported March–May window fits the Q1 dates. Group counts are unavailable for this selection.';
      preview = null;
      drawBars();
      drawOffMap();
      applyHighlight();
    }

    options(controls.service, Object.entries(SERVICES), 'combined');
    options(controls.metric, Object.entries(METRICS), 'dropoff');
    options(controls.extent, [['vicinity', 'CRZ vicinity'], ['city', 'All taxi zones']], 'vicinity');
    for (const [name, control] of Object.entries(controls)) control.addEventListener('change', () => {
      if (name === 'extent') drawMap();
      else {
        if (name === 'year' || name === 'window') preferred[name] = control.value;
        render();
      }
    });
    clear.addEventListener('click', () => pin(null));
    const example = q5Groups(data, 2026, 'combined', 'dropoff', '03,04,05');
    const inside = q5Comparison(example?.get('inside'));
    const north = q5Comparison(example?.get('north'));
    const river = q5Comparison(example?.get('river'));
    const outside = q5Comparison(example?.get('outside'));
    const analysis = d3.select(root.querySelector('.q5-analysis div'));
    if ([inside, north, river, outside].every(group => group.percent !== null)) {
      analysis.append('p').text(
        `In March–May 2026 versus the same months in 2024, combined drop-offs changed ${percentage(inside.percent)} inside the CRZ (${count(inside.base)} to ${count(inside.post)}), ${percentage(north.percent)} along the north edge (${count(north.base)} to ${count(north.post)}), and ${percentage(river.percent)} in the East River group (${count(river.base)} to ${count(river.post)}). Other outside zones changed ${percentage(outside.percent)} over the same period.`
      );
    }
    analysis.append('p').text('The groups cover whole taxi zones and differ in size. These recorded endpoints do not reveal trip routes or establish that pricing displaced trips.');
    const unsubscribe = sharedDates.subscribe(state => {
      if (state.start + '/' + state.end !== dateKey) render();
    });
    const observer = new ResizeObserver(() => {
      const nextWidth = Math.max(305, Math.round(bars.node().getBoundingClientRect().width) || 495);
      if (nextWidth === barWidth) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => { drawBars(); applyHighlight(); });
    });
    observer.observe(bars.node());
    drawMap();
    render();
    return {node: root, destroy() { unsubscribe(); observer.disconnect(); cancelAnimationFrame(frame); }};
  }
  return {createQ5};
}
;

const _38 = function q6Growth(loadAttachment,FileAttachment){return(
loadAttachment(
  () => FileAttachment("q6_citibike_group_growth.json").json()
)
)};

const _39 = function q6Stations(loadAttachment,FileAttachment){return(
loadAttachment(
  () => FileAttachment("q6_citibike_station_change.json").json()
)
)};

const _40 = function q6Mix(loadAttachment,FileAttachment){return(
loadAttachment(
  () => FileAttachment("q6_citibike_group_mix.json").json()
)
)};

const _41 = function q6Module(Option,ResizeObserver)
{
  // Render the frozen May-only Citi Bike tables with the original geography and identity limitations.
  const YEARS = [2025, 2026];
  const GROUPS = [
    {id: 'inside', label: 'Inside CRZ', lines: ['Inside', 'CRZ']},
    {id: 'adjacent_north', label: 'North adjacency (provisional)', lines: ['North', 'provisional'], provisional: true},
    {id: 'adjacent_across_river', label: 'Across-river adjacency (provisional)', lines: ['Across river', 'provisional'], provisional: true},
    {id: 'outside', label: 'Other outside zones', lines: ['Other', 'outside']},
    {id: 'ambiguous_central_park', label: 'Central Park (ambiguous)', lines: ['Central Park', 'ambiguous'], provisional: true},
    {id: 'unmatched', label: 'Unmatched geography', lines: ['Unmatched']}
  ];
  const GROUP = new Map(GROUPS.map(group => [group.id, group]));
  const MODES = {
    bike: {field: 'rideable_type', categories: ['classic_bike', 'electric_bike', 'unknown']},
    rider: {field: 'rider_type', categories: ['member', 'casual', 'unknown']}
  };
  const MIX_LABELS = {classic_bike: 'Classic', electric_bike: 'Electric', member: 'Member', casual: 'Casual', unknown: 'Unknown'};
  const CANDIDATE = 'operational_same_ID_location_candidate';
  const GEO_VERSION = '1.0.0-review';
  const INCREASE = '#14638f', DECREASE = '#a84a22';
  const key = (...parts) => parts.join('/');
  const groupLabel = id => GROUP.get(id)?.label ?? 'Group unavailable';

  function q6Count(input) {
    if (input === null) return null;
    const value = typeof input === 'string' && /^\d+$/.test(input) ? Number(input) : input;
    if (!Number.isSafeInteger(value) || value < 0) throw new Error('Invalid Q6 ride count: ' + input);
    return value;
  }

  function buildQ6Data(growth, stations, mix, zoneMapping) {
    const groups = new Map(), stationYears = new Map(YEARS.map(year => [year, new Map()])), mixByGroup = new Map();
    const zones = new Map(zoneMapping.map(row => [row.LocationID, row]));
    let maximum = 0;
    for (const row of growth) {
      const id = key(row.post_year, row.zone_group);
      if (row.window_id !== 'May' || !YEARS.includes(row.post_year) || row.reference_year !== 2024 ||
          row.geography_version !== GEO_VERSION || !GROUP.has(row.zone_group) || groups.has(id)) {
        throw new Error('Invalid Q6 growth row: ' + id);
      }
      groups.set(id, {...row, base_rides: q6Count(row.base_rides), post_rides: q6Count(row.post_rides)});
    }
    for (const row of stations) {
      const year = stationYears.get(row.post_year);
      const id = row.station_key;
      if (!year || row.window_id !== 'May' || row.reference_year !== 2024 || row.geography_version !== GEO_VERSION ||
          typeof id !== 'string' || id !== row.station_id || year.has(id)) throw new Error('Invalid Q6 station row: ' + id);
      if (row.LocationID !== null && zones.get(row.LocationID)?.zone_group !== row.zone_group) {
        throw new Error('Q6 station geography mismatch: ' + id);
      }
      year.set(id, row);
      maximum = Math.max(maximum, q6StationMark(row).magnitude ?? 0);
    }
    const jointKeys = new Set();
    for (const row of mix) {
      const id = key(row.year, row.zone_group);
      const joint = key(id, row.rideable_type, row.rider_type);
      if (![2024, ...YEARS].includes(row.year) || row.window_id !== 'May' || row.geography_version !== GEO_VERSION ||
          !GROUP.has(row.zone_group) || jointKeys.has(joint)) throw new Error('Invalid Q6 mix row: ' + joint);
      jointKeys.add(joint);
      const total = q6Count(row.group_total);
      if (!mixByGroup.has(id)) mixByGroup.set(id, {total, rows: []});
      const source = mixByGroup.get(id);
      if (source.total !== total) throw new Error('Conflicting Q6 composition denominators: ' + id);
      source.rows.push({...row, rides: q6Count(row.rides)});
    }
    for (const [id, group] of mixByGroup) {
      if (group.total !== null && group.rows.every(row => row.rides !== null) &&
          group.rows.reduce((sum, row) => sum + row.rides, 0) !== group.total) throw new Error('Q6 mix does not reconcile: ' + id);
    }
    if (!groups.size || !mixByGroup.size || ![...stationYears.values()].some(year => year.size)) throw new Error('Missing Q6 inputs');
    return {groups, stationYears, mixByGroup, maximum};
  }

  function q6AvailableYears(data, months) {
    return YEARS.filter(year => months.includes(year + '-05') && data.stationYears.get(year)?.size &&
      GROUPS.some(group => data.groups.has(key(year, group.id))));
  }

  function q6StationMark(row) {
    const located = Number.isFinite(row.lat) && Number.isFinite(row.lng) &&
      Math.abs(row.lat) <= 90 && Math.abs(row.lng) <= 180 && row.post_rides != null;
    const condition = row.station_identity_status === CANDIDATE &&
      row.new_station_confirmed !== true && row.location_status === 'consistent_zone' &&
      ['valid', 'low_volume', 'zero_baseline'].includes(row.comparison_status) &&
      row.base_rides != null && row.post_rides != null && Number.isFinite(row.abs_change);
    const status = row.new_station_confirmed === true ? 'new' :
      row.post_rides == null ? 'missing_post' :
        row.base_rides == null ? 'missing_baseline' :
          !condition ? 'uncertain' : row.low_volume ? 'low' : 'candidate';
    return {
      located, status, magnitude: condition ? Math.abs(row.abs_change) : null,
      direction: condition ? Math.sign(row.abs_change) : null,
      geographyUnresolved: Boolean(GROUP.get(row.zone_group)?.provisional) ||
        row.zone_group === 'unmatched' || (located && row.location_status !== 'consistent_zone'),
      percent: condition && row.comparison_status === 'valid' && row.low_volume === false &&
        row.base_rides > 0 && Number.isFinite(row.pct_change) ? row.pct_change : null
    };
  }

  function q6CircleRadius(magnitude, maximum, maxRadius = 10) {
    return !Number.isFinite(magnitude) || magnitude < 0 || !(maximum > 0) ? null : maxRadius * Math.sqrt(magnitude / maximum);
  }

  function q6Composition(data, group, year, mode) {
    const result = data.mixByGroup.get(key(year, group));
    const {categories, field} = MODES[mode];
    if (!result || result.total === null || result.rows.some(row => row.rides === null)) return null;
    const counts = new Map(categories.map(category => [category, 0]));
    for (const row of result.rows) {
      const category = counts.has(row[field]) ? row[field] : 'unknown';
      counts.set(category, counts.get(category) + row.rides);
    }
    return {
      total: result.total,
      segments: categories.filter(category => category !== 'unknown' || counts.get(category) > 0).map(category => ({
        category, rides: counts.get(category),
        share: result.total > 0 ? 100 * counts.get(category) / result.total : null
      }))
    };
  }

  function createQ6(d3, growth, stations, mix, geometry, mapping, boundary, sharedDates) {
    const data = buildQ6Data(growth, stations, mix, mapping);
    const root = document.createElement('section');
    root.className = 'q6-app';
    root.setAttribute('aria-label', 'Question 6 Citi Bike ridership');
    root.innerHTML = `<style>
  .q6-app{font:14px/1.5 system-ui,-apple-system,sans-serif;color:#172b3a;max-width:1100px;width:100%;box-sizing:border-box}.q6-app *{box-sizing:border-box}
  .q6-app [hidden]{display:none!important}.q6-app :focus-visible{outline:2px solid #316fb7;outline-offset:2px}
  .q6-controls{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;padding:10px;background:#f3f6f8;border:1px solid #d9e2e8;border-radius:7px}
  .q6-app label{display:flex;flex-wrap:wrap;align-items:center;gap:5px}.q6-app select{font:inherit;min-width:0;min-height:32px;background:#fff;color:#172b3a;border:1px solid #879aa8;border-radius:4px;padding:3px 6px;max-width:100%}
  .q6-note,.q6-scope{font-size:12px;color:#526474;margin:6px 0}.q6-message{padding:8px 11px;background:#f7f2ea;border-left:3px solid #9f6737;margin:8px 0}
  .q6-panel{border:1px solid #d9e2e8;border-radius:7px;padding:12px;margin:12px 0;background:#fff}.q6-panel h3,.q6-analysis h3{font-size:16px;line-height:1.35;margin:0 0 4px}.q6-panel h4{font-size:14px;margin:3px 0}
  .q6-map-layout{display:flex;flex-wrap:wrap;align-items:flex-start;gap:12px;margin-top:8px}.q6-map-wrap{flex:1 1 450px;min-width:0}.q6-inspector{flex:1 1 245px;min-width:0;padding:9px 11px;border:1px solid #d9e2e8;border-radius:5px}
  .q6-inspector label{display:block;font-size:12px}.q6-inspector select{display:block;width:100%;margin:4px 0 10px}.q6-inspector p{margin:5px 0}
  .q6-svg{width:100%;height:auto;display:block;font:12px system-ui,sans-serif}.q6-map{background:#e0edf3;border:1px solid #d9e2e8;border-radius:5px;overflow:hidden;cursor:grab;touch-action:none}.q6-map:active{cursor:grabbing}.q6-station,.q6-segment{cursor:pointer}
  .q6-map-actions{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 5px}.q6-map-actions button{font:inherit;color:#172b3a;background:white;border:1px solid #879aa8;border-radius:4px;padding:4px 8px;cursor:pointer}.q6-map-actions button:disabled{opacity:.55;cursor:default}
  .q6-symbol{transform:scale(var(--q6-marker-scale, 1));transform-origin:0 0}
  .q6-station-ring{visibility:hidden;pointer-events:none}.q6-station:hover,.q6-station[aria-pressed=true]{opacity:1}.q6-station:hover .q6-station-ring,.q6-station[aria-pressed=true] .q6-station-ring{visibility:visible}
  .q6-segment:hover,.q6-segment:focus{stroke:#142b3a;stroke-width:2;opacity:1}
  .q6-keys{display:flex;flex-wrap:wrap;gap:5px 12px;align-items:center;margin:8px 0 4px;font-size:12px}.q6-keys span{display:inline-flex;align-items:center;gap:4px}.q6-keys svg{flex:none}
  .q6-bars .tick text,.q6-bars .domain{color:#526474}.q6-analysis{border-left:3px solid #176783;padding-left:14px;margin:18px 0}.q6-analysis p{margin:6px 0}
  .q6-result,.q6-tooltip dl{display:grid;grid-template-columns:auto auto;gap:2px 9px;margin:6px 0}.q6-result dd,.q6-tooltip dd{margin:0;text-align:right;font-variant-numeric:tabular-nums}
  .q6-tooltip{position:fixed;z-index:10000;max-width:min(340px,calc(100vw - 16px));padding:9px 11px;border-radius:6px;background:#152b3b;color:white;font:12px/1.5 system-ui,sans-serif;pointer-events:none;box-shadow:0 4px 18px #0003}
  .q6-tooltip h4,.q6-tooltip p{margin:4px 0}.q6-summary{padding:7px 9px;border:1px solid #d9e2e8;border-radius:5px;margin-top:6px}
  </style>
  <div class="q6-controls">
    <label>Geographic group <select name="group"></select></label>
    <label>Comparison year <select name="year"></select></label>
    <label>Station map extent <select name="extent"></select></label>
  </div>
  <p class="q6-scope" aria-live="polite"></p>
  <p class="q6-message" hidden>No complete May 2025 or May 2026 fits the Q1 date selection. Extend the selection to include May 1–31.</p>
  <div class="q6-content">
    <section class="q6-panel">
      <h3>A · May ride starts by station</h3>
      <p class="q6-note">Circle area shows the magnitude of the ride-count difference for conditional same-ID and location matches. Color shows direction.</p>
      <div class="q6-map-layout">
        <div class="q6-map-wrap">
          <div class="q6-map-actions" role="group" aria-label="Station map zoom">
            <button type="button" data-map="in">Zoom in</button>
            <button type="button" data-map="out">Zoom out</button>
            <button type="button" data-map="reset">Reset map</button>
          </div>
          <p class="q6-note">Drag the map or focus it and use arrow keys to pan. Use the station menu to select overlapping records by name or ID.</p>
          <svg class="q6-svg q6-map" viewBox="0 0 620 470" tabindex="0" role="group" aria-label="Citi Bike stations with recorded post-May coordinates"></svg>
          <div class="q6-keys q6-map-keys"></div>
          <p class="q6-note q6-map-coverage"></p>
        </div>
        <aside class="q6-inspector">
          <label>Inspect a station <select name="station"></select></label>
          <div class="q6-station-detail" aria-live="polite"></div>
        </aside>
      </div>
    </section>
    <section class="q6-panel">
      <h3>B · Ride composition by group</h3>
      <p class="q6-note">Select a segment to focus both views on its geographic group. Hover or focus a segment to read its rides and share.</p>
      <div class="q6-controls">
        <label>Composition <select name="composition"></select></label>
        <label>Bar scale <select name="units"></select></label>
      </div>
      <div class="q6-keys q6-mix-keys"></div>
      <svg class="q6-svg q6-bars" role="group" aria-label="Stacked Citi Bike comparison bars by geographic group and year"></svg>
      <p class="q6-note q6-mix-detail" aria-live="polite"></p>
      <div class="q6-summary"></div>
    </section>
  </div>
  <article class="q6-analysis"><h3>What the May data shows</h3><div></div></article>
  <div class="q6-tooltip" role="tooltip" hidden></div>`;

    const controls = Object.fromEntries([...root.querySelectorAll('select')].map(select => [select.name, select]));
    const scope = root.querySelector('.q6-scope'), content = root.querySelector('.q6-content');
    const message = root.querySelector('.q6-message'), stationDetail = root.querySelector('.q6-station-detail');
    const mixDetail = root.querySelector('.q6-mix-detail'), tooltip = root.querySelector('.q6-tooltip');
    const count = d3.format(',d'), signed = d3.format('+,d'), percent = d3.format('.1f');
    const change = value => value === 0 ? '0.0%' : d3.format('+.1f')(value) + '%';
    const name = row => row.station_name ?? (row.station_id === '__missing_station__' ? 'Missing station ID' : row.station_id);
    const mapsvg = d3.select(root.querySelector('.q6-map'));
    const bars = d3.select(root.querySelector('.q6-bars'));
    const selectable = new Map();
    const width = 620, height = 470;
    const viewport = [[0, 0], [width, height]];
    const zoomButtons = Object.fromEntries([...root.querySelectorAll('[data-map]')].map(button => [button.dataset.map, button]));
    const mapCoverage = root.querySelector('.q6-map-coverage');
    let plotted = [], withoutCoordinates = 0;
    let projection, activeYear, stationKey, dateKey, barWidth, frame;
    let preferredYear = 2026;

    function options(control, entries, value) {
      control.replaceChildren(...entries.map(([id, label, disabled]) => {
        const option = new Option(label, id);
        option.disabled = Boolean(disabled);
        return option;
      }));
      control.value = value ?? '';
      control.disabled = value == null;
    }
    function hideTooltip() { tooltip.hidden = true; }
    function showTooltip(nodes, event) {
      tooltip.replaceChildren(...nodes);
      tooltip.hidden = false;
      const box = tooltip.getBoundingClientRect();
      tooltip.style.left = `${Math.max(8, Math.min(window.innerWidth - box.width - 8, event.clientX + 12))}px`;
      tooltip.style.top = `${Math.max(8, Math.min(window.innerHeight - box.height - 8, event.clientY + 12))}px`;
    }

    const mapLayer = mapsvg.append('g');
    const baseMap = mapLayer.append('g').attr('aria-hidden', 'true');
    const polygons = baseMap.selectAll('path').data(geometry.features).join('path')
      .attr('fill', '#fcfcfb').attr('stroke', '#aebfc9').attr('stroke-width', 0.55)
      .attr('vector-effect', 'non-scaling-stroke');
    const outline = mapLayer.append('g').attr('aria-hidden', 'true').attr('pointer-events', 'none').selectAll('path')
      .data([{stroke: '#fff', width: 3.4}, {stroke: '#922947', width: 1.65}]).join('path')
      .attr('fill', 'none').attr('stroke', item => item.stroke).attr('stroke-width', item => item.width)
      .attr('vector-effect', 'non-scaling-stroke');
    const marks = mapLayer.append('g');

    function updateMapCoverage(transform) {
      const inView = plotted.filter(({point: [x, y]}) =>
        transform.applyX(x) >= 0 && transform.applyX(x) <= width &&
        transform.applyY(y) >= 0 && transform.applyY(y) <= height).length;
      const text = `${count(inView)} station records in view. ${count(withoutCoordinates)} records lack post-May coordinates and are available in the station menu.`;
      if (mapCoverage.textContent !== text) mapCoverage.textContent = text;
    }

    const maxZoom = 24;
    const zoom = d3.zoom().extent(viewport).scaleExtent([1, maxZoom]).on('zoom', ({transform}) => {
      hideTooltip();
      mapLayer.attr('transform', transform);
      marks.style('--q6-marker-scale', 1 / transform.k);
      zoomButtons.in.disabled = transform.k >= maxZoom;
      zoomButtons.out.disabled = transform.k <= 1;
      updateMapCoverage(transform);
    });
    mapsvg.call(zoom).on('wheel.zoom', null).on('keydown.q6', event => {
      const offsets = {ArrowLeft: [50, 0], ArrowRight: [-50, 0], ArrowUp: [0, 50], ArrowDown: [0, -50]};
      if (!Object.hasOwn(offsets, event.key)) return;
      event.preventDefault();
      const k = d3.zoomTransform(mapsvg.node()).k;
      const [dx, dy] = offsets[event.key];
      mapsvg.call(zoom.translateBy, dx / k, dy / k);
    });
    zoomButtons.in.addEventListener('click', () => mapsvg.call(zoom.scaleBy, 1.6));
    zoomButtons.out.addEventListener('click', () => mapsvg.call(zoom.scaleBy, 1 / 1.6));
    zoomButtons.reset.addEventListener('click', () => mapsvg.call(zoom.transform, d3.zoomIdentity));

    function drawBaseMap() {
      const vicinity = {type: 'MultiPoint', coordinates: [[-74.045, 40.683], [-73.930, 40.793]]};
      const extent = controls.extent.value === 'vicinity' ? vicinity : geometry;
      projection = d3.geoMercator().fitExtent([[14, 14], [width - 14, height - 14]], extent);
      const path = d3.geoPath(projection);
      const [[x0, y0], [x1, y1]] = path.bounds(geometry);
      zoom.translateExtent([[Math.min(0, x0 - 30), Math.min(0, y0 - 30)],
        [Math.max(width, x1 + 30), Math.max(height, y1 + 30)]]);
      polygons.attr('d', path);
      outline.attr('d', path(boundary));
      mapsvg.call(zoom.transform, d3.zoomIdentity);
    }

    function stationContent(row) {
      const mark = q6StationMark(row);
      const title = document.createElement('h4');
      title.textContent = name(row);
      const location = document.createElement('p');
      location.textContent = `${groupLabel(row.zone_group)} · ID ${row.station_id}`;
      const info = {
        missing_baseline: 'May 2024 observation unavailable. Opening status is unverified.',
        missing_post: 'Post-period observation and coordinates are unavailable.',
        new: 'Confirmed opening.',
        uncertain: 'Historical identity or location is unresolved. Change is unavailable.',
        low: 'Conditional same-ID and location match. Percentage withheld below 100 baseline rides.',
        candidate: 'Conditional same-ID and location match. Historical identity is unverified.'
      };
      const fields = [
        ['May 2024 rides', row.base_rides == null ? 'Unavailable' : count(row.base_rides)],
        [`May ${activeYear} rides`, row.post_rides == null ? 'Unavailable' : count(row.post_rides)],
        ['Ride-count change', mark.magnitude !== null ? signed(row.abs_change) : 'Unavailable'],
        ['Percentage change', mark.percent === null ? 'Unavailable' : change(mark.percent)],
        ['Post-period e-bike share', row.ebike_share_pct == null ? 'Unavailable' :
          `${percent(row.ebike_share_pct)}% (${count(row.ebike_rides)}/${count(row.type_known_rides)})`]
      ];
      const list = document.createElement('dl');
      list.className = 'q6-result';
      for (const [label, value] of fields) {
        const term = document.createElement('dt'), detail = document.createElement('dd');
        term.textContent = label;
        detail.textContent = value;
        list.append(term, detail);
      }
      const status = document.createElement('p');
      status.textContent = info[mark.status] + (mark.geographyUnresolved ? ' Geographic classification is provisional or unresolved.' : '');
      return [title, location, list, status];
    }

    function selectStation(id, reveal = false) {
      stationKey = id || null;
      controls.station.value = id || '';
      const row = selectable.get(id);
      if (row) stationDetail.replaceChildren(...stationContent(row));
      else stationDetail.textContent = 'Hover over a map symbol or choose a station record.';
      marks.selectAll('.q6-station').attr('aria-pressed', item => item.row.station_key === stationKey ? 'true' : 'false')
        .filter(item => item.row.station_key === stationKey).raise();
      if (reveal && row && q6StationMark(row).located) {
        const [x, y] = projection([row.lng, row.lat]);
        mapsvg.call(zoom.translateTo, x, y);
      }
    }

    const glyph = status => ({
      missing_baseline: 'M-3.2,-3.2H3.2V3.2H-3.2Z', uncertain: 'M0,-4.5L4.5,0L0,4.5L-4.5,0Z',
      new: 'M0,-5L4.5,3.5H-4.5Z', zero: 'M-3,0H3M0,-3V3'
    })[status];

    function drawStations() {
      const groupId = controls.group.value;
      const source = [...data.stationYears.get(activeYear).values()].filter(row => groupId === 'all' || row.zone_group === groupId);
      selectable.clear();
      for (const row of source) selectable.set(row.station_key, row);
      const located = source.map(row => ({row, mark: q6StationMark(row)})).filter(item => item.mark.located);
      plotted = located.map(item => ({...item, point: projection([item.row.lng, item.row.lat])}))
        .sort((a, b) => (b.mark.magnitude ?? -1) - (a.mark.magnitude ?? -1));
      withoutCoordinates = source.length - located.length;
      marks.selectAll('*').remove();
      const points = marks.selectAll('g').data(plotted, item => item.row.station_key).join('g')
        .attr('class', 'q6-station').attr('transform', item => `translate(${item.point})`)
        .attr('role', 'button').attr('tabindex', -1).attr('opacity', 0.78)
        .attr('aria-label', ({row}) => `${name(row)}, ID ${row.station_id}`)
        .on('pointermove', (event, {row}) => {
          if (!event.buttons) showTooltip(stationContent(row), event);
        }).on('pointerleave', hideTooltip)
        .on('click', (_, {row}) => { hideTooltip(); selectStation(row.station_key); });
      const symbols = points.append('g').attr('class', 'q6-symbol');
      const radius = ({mark}) => q6CircleRadius(mark.magnitude, data.maximum) ?? 4.5;
      symbols.append('circle').attr('r', item => Math.max(5, radius(item))).attr('fill', 'transparent');
      symbols.filter(({mark}) => mark.magnitude > 0).append('circle')
        .attr('r', radius)
        .attr('fill', ({mark}) => mark.status === 'low' ? '#fff' : mark.direction > 0 ? INCREASE : DECREASE)
        .attr('stroke', ({mark}) => mark.direction > 0 ? INCREASE : DECREASE).attr('stroke-width', ({mark}) => mark.status === 'low' ? 1.2 : 0.35);
      symbols.filter(({mark}) => mark.magnitude === null || mark.magnitude === 0).append('path')
        .attr('d', ({mark}) => glyph(mark.magnitude === 0 ? 'zero' : mark.status))
        .attr('fill', ({mark}) => mark.status === 'new' ? '#7c5c8c' : '#fff')
        .attr('stroke', '#4e6474').attr('stroke-width', 1.1);
      symbols.filter(({mark}) => mark.geographyUnresolved).append('circle')
        .attr('r', ({mark}) => (q6CircleRadius(mark.magnitude, data.maximum) ?? 3.8) + 2)
        .attr('fill', 'none').attr('stroke', '#795386').attr('stroke-width', 0.9).attr('stroke-dasharray', '2 2');
      symbols.append('circle').attr('class', 'q6-station-ring').attr('r', item => radius(item) + 3.5)
        .attr('fill', 'none').attr('stroke', '#142b3a').attr('stroke-width', 1.5);
      updateMapCoverage(d3.zoomTransform(mapsvg.node()));
      const ids = source.sort((a, b) => name(a).localeCompare(name(b)) || a.station_id.localeCompare(b.station_id));
      options(controls.station, [['', 'Choose a station'], ...ids.map(row => [
        row.station_key, `${name(row)} (${row.station_id})`
      ])], selectable.has(stationKey) ? stationKey : '');
      controls.station.disabled = !ids.length;
      selectStation(controls.station.value);
    }

    const svgKey = (mark, label) => `<span><svg width="17" height="15" viewBox="-8 -7 16 14" aria-hidden="true">${mark}</svg>${label}</span>`;
    root.querySelector('.q6-map-keys').innerHTML = [
      svgKey(`<circle r="4" fill="${INCREASE}"/>`, 'Increase'),
      svgKey(`<circle r="4" fill="${DECREASE}"/>`, 'Decrease'),
      svgKey(`<circle r="4" fill="white" stroke="${INCREASE}"/>`, 'Low volume, under 100 baseline rides'),
      svgKey(`<path d="${glyph('zero')}" stroke="#4e6474"/>`, 'Zero count change'),
      svgKey(`<path d="${glyph('missing_baseline')}" fill="white" stroke="#4e6474"/>`, 'Missing baseline'),
      svgKey(`<path d="${glyph('uncertain')}" fill="white" stroke="#4e6474"/>`, 'Unresolved identity'),
      svgKey('<circle r="5" fill="none" stroke="#795386" stroke-dasharray="2 2"/>', 'Provisional or unresolved geography'),
      svgKey('<path d="M-7 0H7" stroke="#922947" stroke-width="2"/>', 'Advisory CRZ boundary')
    ].join('');
    for (const example of [500, 2500].filter(value => value <= data.maximum)) {
      const radius = q6CircleRadius(example, data.maximum);
      root.querySelector('.q6-map-keys').insertAdjacentHTML('beforeend',
        svgKey(`<circle r="${radius}" fill="none" stroke="#4e6474"/>`, `${count(example)} rides of change`));
    }
    if ([...data.stationYears.values()].some(year => [...year.values()].some(row => row.new_station_confirmed === true))) {
      root.querySelector('.q6-map-keys').insertAdjacentHTML('beforeend',
        svgKey(`<path d="${glyph('new')}" fill="#7c5c8c" stroke="#4e6474"/>`, 'Confirmed new station'));
    }

    function drawMix() {
      const group = controls.group.value;
      const groups = GROUPS.filter(item => group === 'all' || item.id === group);
      const mode = controls.composition.value, shares = controls.units.value === 'shares';
      const pairs = groups.flatMap(g => [2024, activeYear].map(year => ({
        group: g, year, composition: q6Composition(data, g.id, year, mode)
      })));
      bars.selectAll('*').remove();
      barWidth = Math.max(330, Math.round(bars.node().getBoundingClientRect().width) || 800);
      const h = 305, left = 48, right = barWidth - 10, top = 20, bottom = 228;
      bars.attr('viewBox', `0 0 ${barWidth} ${h}`);
      const x = d3.scaleBand(groups.map(item => item.id), [left, right]).paddingInner(0.12);
      const y = d3.scaleLinear([0, shares ? 100 : (d3.max(pairs, pair => pair.composition?.total) || 1) * 1.12], [bottom, top]).nice(5);
      bars.append('g').attr('transform', `translate(${left},0)`)
        .call(d3.axisLeft(y).ticks(5).tickFormat(shares ? value => value + '%' : d3.format('~s'))
          .tickSize(-(right - left)).tickSizeOuter(0))
        .call(axis => axis.selectAll('.tick line').attr('stroke-opacity', 0.25));
      bars.append('text').attr('x', left).attr('y', 13).attr('fill', '#526474')
        .text(shares ? 'Share of group rides' : 'Ride starts');
      const neutral = '#c8d4dc', emphasis = '#176783', unknown = '#927c9e';
      const [plain, colored] = MODES[mode].categories;
      const fill = new Map([[plain, neutral], [colored, emphasis], ['unknown', unknown]]);
      const legend = root.querySelector('.q6-mix-keys');
      legend.innerHTML = [...fill].filter(([category]) =>
        category !== 'unknown' || pairs.some(pair => pair.composition?.segments.some(item => item.category === category)))
        .map(([category, color]) => svgKey(`<rect x="-7" y="-4" width="14" height="8" fill="${color}"/>`, MIX_LABELS[category])).join('');
      const pairWidth = x.bandwidth();
      const barSize = Math.min(43, pairWidth * 0.39);
      const positions = pairs.map(pair => ({...pair, x: x(pair.group.id) + pairWidth / 2 +
        (pair.year === 2024 ? -barSize - 2 : 2)}));
      for (const pair of positions) {
        bars.append('text').attr('x', pair.x + barSize / 2).attr('y', bottom + 14).attr('text-anchor', 'middle').attr('font-size', 10)
          .attr('fill', '#344b5b').text(barWidth < 540 ? String(pair.year).slice(2) : pair.year);
        if (!pair.composition || (shares && pair.composition.total === 0)) {
          bars.append('rect').attr('x', pair.x).attr('y', bottom - 13).attr('width', barSize).attr('height', 11)
            .attr('fill', 'none').attr('stroke', '#7e8f9c').attr('stroke-dasharray', '2 2')
            .append('title').text(pair.composition ? 'Zero rides. Share unavailable.' : 'Comparison unavailable.');
          continue;
        }
        let running = 0;
        for (const segment of pair.composition.segments) {
          const amount = shares ? segment.share : segment.rides;
          if (!amount) continue;
          const text = `May ${pair.year} · ${pair.group.label} · ${MIX_LABELS[segment.category]} · ${count(segment.rides)} rides · ${percent(segment.share)}% of ${count(pair.composition.total)} group rides`;
          bars.append('rect').attr('class', 'q6-segment').attr('x', pair.x).attr('y', y(running + amount))
            .attr('width', barSize).attr('height', y(running) - y(running + amount))
            .attr('fill', fill.get(segment.category)).attr('stroke', '#fff').attr('stroke-width', 0.6)
            .attr('role', 'button').attr('tabindex', 0).attr('aria-label', text)
            .on('pointermove', event => { const caption = document.createElement('p'); caption.textContent = text; showTooltip([caption], event); })
            .on('pointerleave', hideTooltip).on('focus', () => { mixDetail.textContent = text; })
            .on('click', () => focusGroup(pair.group.id)).on('keydown', event => {
              if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); focusGroup(pair.group.id); }
            });
          running += amount;
        }
      }
      bars.append('g').selectAll('text').data(groups).join('text')
        .attr('x', group => x(group.id) + pairWidth / 2).attr('y', bottom + 29).attr('text-anchor', 'middle')
        .attr('font-size', barWidth < 540 ? 9 : 11).attr('fill', '#344b5b').selectAll('tspan').data(group => group.lines.map(line => ({id: group.id, line})))
        .join('tspan').attr('x', item => x(item.id) + pairWidth / 2).attr('dy', (_, i) => i ? 13 : 0).text(item => item.line);
      mixDetail.textContent = 'Each share uses all rides in the group and year. Dashed boxes mark unavailable shares or counts.';
      const summary = d3.select(root.querySelector('.q6-summary'));
      summary.selectAll('*').remove();
      summary.selectAll('p').data(groups).join('p').attr('class', 'q6-note').text(g => {
        const row = data.groups.get(key(activeYear, g.id));
        return row?.base_rides != null && row.post_rides != null && row.comparison_status === 'valid_observed_archive_population'
          ? `${g.label} · ${count(row.base_rides)} → ${count(row.post_rides)} rides · ${change(row.pct_change)}`
          : `${g.label} · Group growth comparison unavailable`;
      });
    }

    function focusGroup(id) {
      if (controls.group.value !== id) {
        controls.group.value = id;
        render();
        controls.group.focus();
      }
    }

    function render() {
      hideTooltip();
      const dates = sharedDates.monthlyContext();
      dateKey = dates.start + '/' + dates.end;
      const years = q6AvailableYears(data, dates.completeMonths);
      activeYear = years.includes(preferredYear) ? preferredYear : years.at(-1);
      options(controls.year, YEARS.map(year => [String(year), `May ${year} vs 2024`, !years.includes(year)]), activeYear?.toString());
      content.hidden = !activeYear;
      message.hidden = Boolean(activeYear);
      scope.textContent = `Q1 selection ${dates.start} through ${dates.end}. Q6 supports whole May windows only.` +
        (activeYear ? ` Showing May 2024 and May ${activeYear}.` : '');
      if (!activeYear) return;
      drawStations();
      drawMix();
    }

    options(controls.group, [['all', 'All groups'], ...GROUPS.map(group => [group.id, group.label])], 'all');
    options(controls.extent, [['vicinity', 'CRZ vicinity'], ['city', 'Citywide']], 'vicinity');
    options(controls.composition, [['bike', 'Classic vs electric'], ['rider', 'Member vs casual']], 'bike');
    options(controls.units, [['rides', 'Ride counts'], ['shares', 'Percentage shares']], 'rides');
    for (const [control, node] of Object.entries(controls)) node.addEventListener('change', () => {
      hideTooltip();
      if (control === 'station') selectStation(node.value, true);
      else if (control === 'extent') { drawBaseMap(); if (activeYear) drawStations(); }
      else if (control === 'composition' || control === 'units') { if (activeYear) drawMix(); }
      else {
        if (control === 'year') preferredYear = Number(node.value);
        render();
      }
    });

    const analysis = d3.select(root.querySelector('.q6-analysis div'));
    const inside = data.groups.get(key(2026, 'inside')), outside = data.groups.get(key(2026, 'outside'));
    const north = data.groups.get(key(2026, 'adjacent_north')), river = data.groups.get(key(2026, 'adjacent_across_river'));
    const insideBike = year => q6Composition(data, 'inside', year, 'bike')?.segments.find(item => item.category === 'electric_bike');
    const insideCasual = year => q6Composition(data, 'inside', year, 'rider')?.segments.find(item => item.category === 'casual');
    if (inside && outside && [2024, 2026].every(year => insideBike(year) && insideCasual(year))) {
      analysis.append('p').text(`May ride starts inside the CRZ rose from ${count(inside.base_rides)} in 2024 to ${count(inside.post_rides)} in 2026 (${change(inside.pct_change)}). Other outside zones rose ${change(outside.pct_change)}. Inside the CRZ, the electric share increased from ${percent(insideBike(2024).share)}% to ${percent(insideBike(2026).share)}%, and the casual share fell from ${percent(insideCasual(2024).share)}% to ${percent(insideCasual(2026).share)}%.`);
    }
    if (north && river) analysis.append('p').text(`For the provisional near-zone groups, ride starts rose ${change(north.pct_change)} north of the CRZ and ${change(river.pct_change)} across the river. Both results depend on the working geographic assignments.`);
    analysis.append('p').text('These are May-only snapshots of recorded ride starts. Network expansion, station moves, and changed station IDs can influence the results. Both adjacency groups use provisional rules, and Central Park remains ambiguous. These data provide no evidence about whether drivers switched to bicycles.');

    const unsubscribe = sharedDates.subscribe(state => {
      if (state.start + '/' + state.end !== dateKey) render();
    });
    const observer = new ResizeObserver(() => {
      const next = Math.max(330, Math.round(bars.node().getBoundingClientRect().width) || 800);
      if (!activeYear || next === barWidth) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(drawMix);
    });
    observer.observe(bars.node());
    drawBaseMap();
    render();
    return {node: root, destroy() { unsubscribe(); observer.disconnect(); cancelAnimationFrame(frame); mapsvg.on('.zoom', null).on('.q6', null); hideTooltip(); }};
  }
  return {createQ6};
}
;

const _45 = function q7Mta(loadAttachment,FileAttachment){return(
loadAttachment(
  () => FileAttachment("q7_mta_region_month.json").json()
)
)};

const _46 = function q7Tlc(loadAttachment,FileAttachment){return(
loadAttachment(
  () => FileAttachment("q7_tlc_origin_borough.json").json()
)
)};

const _47 = function q7Module(ResizeObserver)
{
  const mtaRule = 'same_calendar_month_2026_vs_2025_daily_mean';
  const tlcRule = 'same_calendar_months_reference_2024';
  const covered = 'complete_approved_sources';

  const regionNames = new Set(['Brooklyn', 'East 60th St', 'FDR Drive', 'New Jersey', 'Queens', 'West 60th St', 'West Side Highway']);
  const pickupLabels = {
    Bronx: 'Bronx', Brooklyn: 'Brooklyn', Manhattan: 'Manhattan', Queens: 'Queens',
    'Staten Island': 'Staten Island', EWR: 'Newark Airport'
  };
  const originLabels = {
    missing: 'Missing pickup zone', invalid: 'Invalid pickup zone',
    nonspatial_264: 'Nonspatial zone 264', nonspatial_265: 'Nonspatial zone 265'
  };
  const services = {combined: 'Yellow taxi + HVFHV', yellow: 'Yellow taxi', fhvhv: 'HVFHV (ride-hail)'};
  const windows = new Set(['03', '04', '05', '03,04', '04,05', '03,04,05']);
  const monthFormat = new Intl.DateTimeFormat('en-US', {month: 'long', timeZone: 'UTC'});
  const monthName = month => monthFormat.format(new Date(`2000-${month}-01T00:00:00Z`));
  const daysIn = month => new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5)), 0)).getUTCDate();
  const monthLabel = month => `${monthName(month.slice(5))} ${month.slice(0, 4)}`;
  const finite = value => Number.isFinite(value);
  const count = value => Number.isSafeInteger(value) && value >= 0;

  function q7WindowLabel(window) {
    const months = window.split(',');
    return months.length === 1 ? monthName(months[0]) : `${monthName(months[0])}–${monthName(months.at(-1))}`;
  }

  function q7MtaComplete(row) {
    return row.quality_status === 'observed' && row.n_complete_days === row.expected_calendar_days
      && row.expected_calendar_days === daysIn(row.month) && count(row.entries) && finite(row.avg_daily_entries);
  }

  function q7TlcComplete(row) {
    const size = row.window_id.split(',').length;
    return row.quality_status === 'observed' && row.period_coverage_status === covered
      && row.coverage_status === covered && row.matched_months === size && row.requested_months === size
      && row.n_months === size;
  }

  function buildQ7Data(mtaRows, tlcRows) {
    const regionsByMonth = new Map();
    for (const row of mtaRows) {
      if (row.count_kind === 'excluded') continue;
      if (row.count_kind !== 'crz' || !regionNames.has(row.detector_region) || row.comparison_rule !== mtaRule
          || !/^202[56]-(0[1-9]|1[0-2])$/.test(row.month)) throw new Error('Unexpected Q7 MTA schema or detector label.');
      if (!regionsByMonth.has(row.month)) regionsByMonth.set(row.month, new Map());
      const regions = regionsByMonth.get(row.month);
      if (regions.has(row.detector_region)) throw new Error('Duplicate Q7 detector-month.');
      regions.set(row.detector_region, row);
    }

    const pickupsByPeriod = new Map();
    for (const row of tlcRows) {
      const known = Object.hasOwn(pickupLabels, row.borough);
      const expectedStatus = known ? 'known_source_borough_category' : 'unclassified_origin_excluded_from_entering';
      if (!Object.hasOwn(services, row.service) || (!known && !Object.hasOwn(originLabels, row.borough))
          || row.origin_status !== expectedStatus || ![2025, 2026].includes(row.post_year) || row.reference_year !== 2024
          || !windows.has(row.window_id) || row.comparison_rule !== tlcRule) throw new Error('Unexpected Q7 TLC schema or pickup category.');
      const months = row.window_id.split(',');
      for (const [year, start, end] of [[row.post_year, row.post_start, row.post_end], [2024, row.reference_start, row.reference_end]]) {
        const last = `${year}-${months.at(-1)}`;
        if (start !== `${year}-${months[0]}-01` || end !== `${last}-${daysIn(last)}`) throw new Error('Mismatched Q7 TLC calendar windows.');
      }
      const key = `${row.post_year}/${row.window_id}/${row.service}`;
      if (!pickupsByPeriod.has(key)) pickupsByPeriod.set(key, new Map());
      const pickups = pickupsByPeriod.get(key);
      if (pickups.has(row.borough)) throw new Error('Duplicate Q7 pickup-category, service and period.');
      pickups.set(row.borough, row);
    }
    return {regionsByMonth, pickupsByPeriod};
  }

  function q7MtaMonths(data, completeMonths) {
    const selected = new Set(completeMonths);
    return [...data.regionsByMonth.keys()].filter(month => {
      const regions = data.regionsByMonth.get(month);
      return selected.has(month) && regions.size === regionNames.size && [...regions.values()].every(q7MtaComplete);
    }).sort();
  }

  function q7TlcWindows(data, completeMonths, year, service) {
    const selected = new Set(completeMonths);
    return [...windows].filter(window => window.split(',').every(month => selected.has(`${year}-${month}`))
      && data.pickupsByPeriod.get(`${year}/${window}/${service}`)?.size === Object.keys(pickupLabels).length + Object.keys(originLabels).length);
  }

  function q7MtaSeries(data, month, sort = 'volume') {
    const regions = data.regionsByMonth.get(month);
    if (!regions) return [];
    return [...regions.values()].map(row => {
      const reference = data.regionsByMonth.get(row.reference_month)?.get(row.detector_region);
      const value = q7MtaComplete(row) ? row.avg_daily_entries : null;
      const matched = value !== null && month.startsWith('2026-') && row.reference_year === 2025
        && row.reference_month === `2025-${month.slice(5)}` && reference && q7MtaComplete(reference)
        && finite(row.reference_avg_daily_entries);
      const baseline = matched ? row.reference_avg_daily_entries : null;
      return {
        id: row.detector_region, label: row.detector_region, row, reference, value, baseline,
        delta: baseline === null ? null : value - baseline,
        percent: baseline > 0 && row.comparison_status === 'comparable' && finite(row.yoy_pct) ? row.yoy_pct : null
      };
    }).sort((a, b) => {
      if (sort === 'change') {
        const byChange = (b.delta === null ? -1 : Math.abs(b.delta)) - (a.delta === null ? -1 : Math.abs(a.delta));
        if (byChange) return byChange;
      }
      return (b.value ?? -1) - (a.value ?? -1) || a.label.localeCompare(b.label);
    });
  }

  function q7TlcSeries(data, year, window, service) {
    const pickups = data.pickupsByPeriod.get(`${year}/${window}/${service}`);
    const items = Object.entries(pickupLabels).map(([id, label]) => {
      const row = pickups?.get(id);
      const baseline = count(row?.base_trips) ? row.base_trips : null;
      const value = count(row?.post_trips) ? row.post_trips : null;
      const complete = Boolean(row && q7TlcComplete(row) && baseline !== null && value !== null);
      return {
        id, label, row, baseline, value, complete,
        delta: complete && finite(row.abs_change) ? row.abs_change : null,
        percent: complete && baseline > 0 && row.comparison_status === 'valid' && finite(row.pct_change) ? row.pct_change : null
      };
    }).sort((a, b) => (b.value ?? -1) - (a.value ?? -1) || a.label.localeCompare(b.label));

    const unknown = Object.entries(originLabels).map(([id, label]) => {
      const row = pickups?.get(id);
      return {label, baseline: row?.base_unknown_origin_trips ?? null, value: row?.unknown_origin_trips ?? null};
    });
    return {items, unknown};
  }

  const number = new Intl.NumberFormat('en-US');
  const daily = new Intl.NumberFormat('en-US', {maximumFractionDigits: 1});
  const signed = new Intl.NumberFormat('en-US', {signDisplay: 'exceptZero', maximumFractionDigits: 1});
  const format = (value, formatter = number) => value === null ? 'Unavailable' : formatter.format(value);
  const percentage = value => value === null ? '—' : `${signed.format(value)}%`;

  function detailsFor(item, config) {
    const {label, row, value, baseline, percent, delta} = item;
    if (config.mta) {
      const reference = baseline === null ? config.referenceMessage : `${monthLabel(row.reference_month)}: ${format(baseline, daily)} entries/day (${item.reference.n_complete_days} days)`;
      return [label, `${config.currentLabel}: ${format(value, daily)} entries/day`,
        `${format(row.entries)} entries over ${row.n_complete_days} of ${row.expected_calendar_days} calendar days`, reference,
        ...(delta === null ? [] : [`Change: ${format(delta, signed)} entries/day · ${percent === null ? 'percentage unavailable' : percentage(percent)}`])];
    }
    const status = !item.complete ? 'Incomplete or missing coverage. Comparison unavailable.'
      : baseline === 0 ? 'Zero 2024 baseline. Percentage unavailable.' : `Change: ${format(delta, signed)} trips · ${percentage(percent)}`;
    return [label, services[config.service], `${config.referenceLabel}: ${format(baseline)} trips`, `${config.currentLabel}: ${format(value)} trips`, status];
  }

  function selectField(d3, container, label) {
    return container.append('label').text(label).append('select').attr('aria-label', label);
  }

  function choices(select, options, value) {
    select.selectAll('option').data(options, d => d[0]).join('option').attr('value', d => d[0]).text(d => d[1]);
    select.property('disabled', !options.length).property('value', String(value ?? ''));
  }

  function panel(d3, parent, heading) {
    const card = parent.append('section').attr('class', 'q7-card');
    card.append('h3').text(heading);
    const controls = card.append('div').attr('class', 'q7-controls');
    const context = card.append('p').attr('class', 'q7-context').attr('role', 'status');
    const legend = card.append('div').attr('class', 'q7-legend');
    const figure = card.append('div').attr('class', 'q7-figure');
    const svg = figure.append('svg').attr('role', 'group');
    const tooltip = figure.append('div').attr('class', 'q7-tooltip').attr('aria-hidden', 'true').attr('hidden', true);
    const detail = card.append('p').attr('class', 'q7-detail').attr('aria-live', 'polite');
    return {card, controls, context, legend, figure, svg, tooltip, detail, selected: null};
  }

  function draw(d3, view, items, config) {
    const {legend, figure, svg, tooltip, detail} = view;
    tooltip.attr('hidden', true);
    const keys = items.length ? [[config.currentLabel, config.color, false]] : [];
    if (items.some(item => item.baseline !== null)) keys.push([config.referenceLabel, config.color, true]);
    const entries = legend.selectAll('span.q7-key').data(keys).join(enter => {
      const key = enter.append('span').attr('class', 'q7-key');
      key.append('i').attr('aria-hidden', 'true');
      key.append('span');
      return key;
    });
    entries.select('i').style('border-color', d => d[1]).style('border-style', d => d[2] ? 'dashed' : 'solid')
      .style('background', d => d[2] ? 'transparent' : d[1]);
    entries.select('span').text(d => d[0]);
    figure.attr('hidden', items.length ? null : true);
    detail.attr('hidden', items.length ? null : true);
    svg.selectAll('*').remove();
    if (!items.length) return;

    const width = Math.max(260, Math.floor(figure.node().getBoundingClientRect().width) || 750);
    const left = width < 430 ? 107 : 144;
    const right = 57;
    const step = 39;
    const top = 27;
    const bottom = top + items.length * step;
    const x = d3.scaleLinear().domain([0, d3.max(items, item => Math.max(item.value ?? 0, item.baseline ?? 0)) || 1])
      .nice().range([left, width - right]);
    svg.attr('viewBox', `0 0 ${width} ${bottom + 48}`).attr('aria-label', config.ariaLabel);
    svg.append('text').attr('x', width - 2).attr('y', 15).attr('text-anchor', 'end').attr('class', 'q7-axis-label').text('% change');
    const axis = d3.axisBottom(x).ticks(width < 430 ? 3 : 7, '~s').tickSize(bottom - top).tickSizeOuter(0);
    const grid = svg.append('g').attr('class', 'q7-grid').attr('transform', `translate(0,${top})`).call(axis);
    grid.select('.domain').remove();
    svg.append('text').attr('class', 'q7-axis-label').attr('x', (left + width - right) / 2).attr('y', bottom + 38)
      .attr('text-anchor', 'middle').text(config.units);

    const rows = svg.selectAll('g.q7-row').data(items, item => item.id).join('g').attr('class', 'q7-row')
      .attr('transform', (_, index) => `translate(0,${top + index * step})`)
      .attr('tabindex', 0).attr('role', 'button').attr('aria-label', item => detailsFor(item, config).join('. '));
    rows.append('rect').attr('class', 'q7-hit').attr('width', width).attr('height', step);
    const labels = rows.append('text').attr('font-size', 12).attr('x', left - 8).attr('text-anchor', 'end');
    labels.each(function(item) {
      const lines = width < 430 && item.label === 'West Side Highway' ? ['West Side', 'Highway'] : [item.label];
      d3.select(this).selectAll('tspan').data(lines).join('tspan')
        .attr('x', left - 8).attr('y', (_, index) => lines.length === 1 ? 23 : 16 + 14 * index).text(d => d);
    });
    for (const [field, y] of [['baseline', 23], ['value', 10]]) {
      rows.filter(item => item[field] !== null).append('rect')
        .attr('x', left).attr('y', y).attr('height', 9).attr('rx', 1)
        .attr('width', item => x(item[field]) - x(0))
        .attr('fill', field === 'value' ? config.color : 'none')
        .attr('stroke', config.color).attr('stroke-dasharray', field === 'baseline' ? '3 2' : null)
        .attr('stroke-opacity', item => item[field] === 0 ? 0 : 1);
    }
    rows.append('text').attr('class', 'q7-change').attr('x', width - 2).attr('y', 23).attr('text-anchor', 'end')
      .attr('fill', item => item.percent === null ? '#4c5d66' : item.percent < 0 ? '#a83b12' : '#176783')
      .text(item => percentage(item.percent));

    function select(item) {
      view.selected = item.id;
      rows.classed('q7-selected', row => row.id === item.id).attr('aria-pressed', row => String(row.id === item.id));
      detail.text(detailsFor(item, config).join(' · '));
    }

    function hover(event, item) {
      tooltip.selectAll('div').data(detailsFor(item, config)).join('div').text(d => d);
      tooltip.attr('hidden', null);
      const [px, py] = d3.pointer(event, figure.node());
      const box = tooltip.node().getBoundingClientRect();
      tooltip.style('left', `${Math.max(0, Math.min(px + 14, width - box.width))}px`)
        .style('top', `${Math.max(0, py + box.height + 14 > figure.node().clientHeight ? py - box.height - 8 : py + 14)}px`);
    }

    rows.on('pointerenter.q7 pointermove.q7', hover)
      .on('pointerleave.q7', () => tooltip.attr('hidden', true))
      .on('click.q7 focus.q7', (_, item) => select(item))
      .on('keydown.q7', (event, item) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          select(item);
        }
      });
    select(items.find(item => item.id === view.selected) ?? items[0]);
  }

  const styles = `
  .q7-viz { font: 14px/1.45 system-ui, sans-serif; color: #172b3a; display: grid; gap: 1rem; max-width: 940px; }
  .q7-viz .q7-card { padding: clamp(0.6rem, 2vw, 1.15rem); min-width: 0; border: 1px solid #cdd8df; border-radius: 10px; background: #fff; }
  .q7-viz h3 { margin: 0 0 0.65rem; font-size: 18px; }
  .q7-controls, .q7-legend { display: flex; flex-wrap: wrap; align-items: end; gap: 0.45rem 1rem; }
  .q7-controls label { display: grid; gap: 0.25rem; font-size: 12px; font-weight: 600; }
  .q7-controls select { font: inherit; color: #172b3a; background: #fff; border: 1px solid #8a9da9; border-radius: 4px; padding: 0.3rem; }
  .q7-context, .q7-detail, .q7-unclassified { font-size: 13px; margin: 0.7rem 0 0; }
  .q7-context { color: #425761; }
  .q7-detail { border-left: 3px solid #9fb3bf; background: #f4f7f8; padding: 0.45rem 0.6rem; }
  .q7-legend { margin: 0.6rem 0 0.2rem; font-size: 12px; }
  .q7-key { display: inline-flex; flex-wrap: nowrap; align-items: center; gap: 0.35rem; }
  .q7-key i { width: 1.1rem; height: 0.45rem; border: 1px solid; border-radius: 1px; }
  .q7-figure { position: relative; }
  .q7-figure svg { display: block; width: 100%; height: auto; overflow: visible; }
  .q7-figure .q7-grid { color: #445865; }
  .q7-figure .q7-grid line { stroke: #dce4e9; }
  .q7-figure .q7-axis-label, .q7-figure .q7-change { font-size: 11px; font-weight: 600; }
  .q7-row { cursor: pointer; outline: none; }
  .q7-hit { fill: transparent; }
  .q7-selected .q7-hit { fill: #c6d8e0; fill-opacity: 0.27; }
  .q7-row:hover .q7-hit, .q7-row:focus-visible .q7-hit { stroke: #66838f; stroke-width: 1px; }
  .q7-tooltip { pointer-events: none; position: absolute; z-index: 1; max-width: min(300px, 100%); box-sizing: border-box; padding: 0.5rem 0.65rem; color: #fff; border-radius: 5px; background: #172b3a; font-size: 12px; box-shadow: 0 2px 6px #172b3a55; }
  .q7-tooltip div:first-child { font-weight: 700; margin-bottom: 0.2em; }
  .q7-viz [hidden] { display: none; }
  .q7-unclassified summary { cursor: pointer; }
  .q7-unclassified ul { margin: 0.4rem 0; padding-left: 1.25rem; font-size: 12px; }
  `;

  function createQ7(d3, mtaRows, tlcRows, selection) {
    const data = buildQ7Data(mtaRows, tlcRows);
    const root = d3.create('div').attr('class', 'q7-viz');
    root.append('style').text(styles);
    const mta = panel(d3, root, 'MTA · CRZ entries by detection region');
    const tlc = panel(d3, root, 'TLC · Entering trips by recorded pickup borough');
    const mtaYear = selectField(d3, mta.controls, 'MTA year');
    const mtaMonth = selectField(d3, mta.controls, 'MTA month');
    const mtaOrder = selectField(d3, mta.controls, 'MTA rank by');
    const tlcYear = selectField(d3, tlc.controls, 'TLC comparison year');
    const tlcWindow = selectField(d3, tlc.controls, 'TLC matched months');
    const tlcService = selectField(d3, tlc.controls, 'TLC service');
    const unknown = tlc.card.append('details').attr('class', 'q7-unclassified');
    unknown.append('summary');
    unknown.append('ul');
    const range = root.append('p').attr('class', 'q7-context').attr('role', 'status');
    const state = {mtaYear: null, month: null, order: 'volume', tlcYear: null, window: null, service: 'combined'};
    const yearChoices = years => years.map(year => [year, year]);

    function render() {
      const {completeMonths, start, end} = selection.monthlyContext();
      range.text(`Q1 selection: ${start} through ${end}. Q7 uses whole supported months within these dates. Reference periods follow each source’s comparison rule.`);
      const months = q7MtaMonths(data, completeMonths);
      const mYears = [...new Set(months.map(month => month.slice(0, 4)))];
      const my = mYears.includes(state.mtaYear) ? state.mtaYear : mYears.at(-1);
      const choicesForYear = months.filter(month => month.startsWith(my));
      const activeMonth = choicesForYear.find(month => month.slice(5) === state.month) ?? choicesForYear.at(-1);
      choices(mtaYear, yearChoices(mYears), my);
      choices(mtaMonth, choicesForYear.map(month => [month.slice(5), monthName(month.slice(5))]), activeMonth?.slice(5));
      const mtaSeries = q7MtaSeries(data, activeMonth);
      const hasReference = mtaSeries.some(item => item.baseline !== null);
      const effectiveOrder = hasReference ? state.order : 'volume';
      choices(mtaOrder, hasReference
        ? [['volume', 'Entries per day'], ['change', 'Absolute size of daily change']]
        : activeMonth ? [['volume', 'Entries per day']] : [], effectiveOrder);
      mtaOrder.property('disabled', !hasReference);
      const mtaCurrent = activeMonth ? monthLabel(activeMonth) : '';
      const mtaReference = activeMonth ? monthLabel(`2025-${activeMonth.slice(5)}`) : '';
      const referenceMessage = my === '2025' ? '2025 is the post-launch reference year.'
        : activeMonth === '2026-01' ? 'January 2025 began on January 5. A full-month reference is unavailable.'
          : 'A complete matched 2025 reference is unavailable.';
      const issue = mtaSeries.some(({row, reference}) => [row, reference].some(item =>
        item?.quality_flags.includes('midtown_equipment_issue_2025_04_07_to_05_08')));
      const mtaContext = activeMonth
        ? `${hasReference ? `${mtaCurrent} compared with ${mtaReference}.` : referenceMessage} ${issue ? 'MTA flags a Queens Midtown Tunnel equipment issue in April–May 2025.' : ''}`
        : 'No fully observed MTA calendar months in the Q1 selection. MTA offers February 2025 through October 2026 when the entire month is selected.';
      mta.context.text(mtaContext.trim());
      draw(d3, mta, effectiveOrder === 'volume' ? mtaSeries : q7MtaSeries(data, activeMonth, effectiveOrder), {
        mta: true, color: '#176783', units: 'CRZ vehicle entries per day',
        ariaLabel: 'Ranked MTA detection-region vehicle entries per day', currentLabel: mtaCurrent,
        referenceLabel: mtaReference, referenceMessage
      });

      const tYears = [2025, 2026].filter(year => q7TlcWindows(data, completeMonths, year, state.service).length);
      const ty = tYears.includes(state.tlcYear) ? state.tlcYear : tYears.at(-1);
      const periods = q7TlcWindows(data, completeMonths, ty, state.service);
      const tw = periods.includes(state.window) ? state.window : periods.at(-1);
      choices(tlcYear, yearChoices(tYears.map(String)), ty);
      choices(tlcWindow, periods.map(window => [window, q7WindowLabel(window)]), tw);
      choices(tlcService, Object.entries(services), state.service);
      const calendar = tw ? q7WindowLabel(tw) : '';
      const referenceLabel = `${calendar} 2024`;
      const currentLabel = `${calendar} ${ty}`;
      const series = tw ? q7TlcSeries(data, ty, tw, state.service) : {items: [], unknown: []};
      const tlcContext = tw ? `${currentLabel} compared with ${referenceLabel}. Counts are assigned by drop-off month. Newark Airport appears as a separate TLC category.`
        : 'No supported TLC comparison in the Q1 selection. Include at least one complete month in March–May 2025 or 2026.';
      tlc.context.text(tlcContext);
      draw(d3, tlc, series.items, {
        color: '#a74318', units: 'Entering taxi and ride-hail trips', ariaLabel: 'TLC entering-trip counts by pickup borough and period',
        currentLabel, referenceLabel, service: state.service
      });

      unknown.attr('hidden', tw ? null : true);
      if (tw) {
        const total = field => series.unknown.every(row => count(row[field])) ? d3.sum(series.unknown, row => row[field]) : null;
        unknown.select('summary').text(`Unclassified pickups excluded from entering trips: ${format(total('baseline'))} (${referenceLabel}) and ${format(total('value'))} (${currentLabel})`);
        unknown.select('ul').selectAll('li').data(series.unknown).join('li')
          .text(row => `${row.label} · 2024: ${format(row.baseline)} · ${ty}: ${format(row.value)}`);
      }
    }

    for (const [select, field] of [[mtaYear, 'mtaYear'], [mtaMonth, 'month'], [mtaOrder, 'order'], [tlcYear, 'tlcYear'],
      [tlcWindow, 'window'], [tlcService, 'service']]) {
      select.on('change', event => {
        const value = event.currentTarget.value;
        if (field === 'mtaYear') state.month = mtaMonth.property('value');
        if (field === 'month') state.mtaYear = mtaYear.property('value');
        if (field === 'tlcYear') state.window = tlcWindow.property('value');
        if (field === 'window') state.tlcYear = Number(tlcYear.property('value'));
        state[field] = field === 'tlcYear' ? Number(value) : value;
        render();
      });
    }

    const unsubscribe = selection.subscribe(render);
    let previousWidth = 0;
    const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(([entry]) => {
      const width = Math.floor(entry.contentRect.width);
      if (width === previousWidth || width === 0) return;
      previousWidth = width;
      render();
    }) : null;
    resize?.observe(root.node());
    render();
    return {node: root.node(), destroy() { unsubscribe(); resize?.disconnect(); }};
  }
  return {createQ7};
}
;

export default function define(runtime) {
  const main = runtime.module();
  const files = [
    {name: "q1_mta_daily.json", href: "./q1_mta_daily.json", mimeType: "application/json", lastModified: 1794779438352, size: 457181},
    {name: "q1_tlc_crz_daily.json", href: "./q1_tlc_crz_daily.json", mimeType: "application/json", lastModified: 1794779438353, size: 1084474},
    {name: "q2_tlc_hour_profile.json", href: "./q2_tlc_hour_profile.json", mimeType: "application/json", lastModified: 1794779450178, size: 10134734},
    {name: "q2_mta_hour_weekday.json", href: "./q2_mta_hour_weekday.json", mimeType: "application/json", lastModified: 1794779450175, size: 2762575},
    {name: "q3_mta_weekly_crossing_class.json", href: "./q3_mta_weekly_crossing_class.json", mimeType: "application/json", lastModified: 1794781112000, size: 9333337},
    {name: "q4_zone_mapping.json", href: "./q4_zone_mapping.json", mimeType: "application/json", lastModified: 1794782214499, size: 114285},
    {name: "q4_taxi_zones.geojson", href: "./q4_taxi_zones.geojson", mimeType: "application/geo+json", lastModified: 1794782214501, size: 3947233},
    {name: "q4_crz_boundary.geojson", href: "./q4_crz_boundary.geojson", mimeType: "application/geo+json", lastModified: 1794782214499, size: 7711},
    {name: "q4_tlc_zone_change.csv", href: "./q4_tlc_zone_change.csv", mimeType: "text/csv", lastModified: 1794782214508, size: 11618813},
    {name: "q5_tlc_zone_group.json", href: "./q5_tlc_zone_group.json", mimeType: "application/json", lastModified: 1795993828492, size: 797346},
    {name: "q5_geography_status.json", href: "./q5_geography_status.json", mimeType: "application/json", lastModified: 1795993828492, size: 4751},
    {name: "q6_citibike_group_growth.json", href: "./q6_citibike_group_growth.json", mimeType: "application/json", lastModified: 1794849330659, size: 5147},
    {name: "q6_citibike_group_mix.json", href: "./q6_citibike_group_mix.json", mimeType: "application/json", lastModified: 1794849330659, size: 19050},
    {name: "q6_citibike_station_change.json", href: "./q6_citibike_station_change.json", mimeType: "application/json", lastModified: 1794849330661, size: 4683104},
    {name: "q7_mta_region_month.json", href: "./q7_mta_region_month.json", mimeType: "application/json", lastModified: 1794850066093, size: 219147},
    {name: "q7_tlc_origin_borough.json", href: "./q7_tlc_origin_borough.json", mimeType: "application/json", lastModified: 1794850066093, size: 474605}
  ];
  main.builtin("FileAttachment", runtime.fileAttachments(files));
  main.define("cell 1", ["md"], _1);
  main.define("cell 2", ["md"], _2);
  main.define("loadAttachment", ["AggregateError"], _3);
  main.define("cell 4", ["md"], _4);
  main.define("cell 10", ["q1View"], _10);
  main.define("cell 11", ["md"], _11);
  main.define("cell 12", ["md"], _12);
  main.define("cell 16", ["q2Module","d3","q2Mta","q2Tlc","q1View","invalidation"], _16);
  main.define("cell 17", ["md"], _17);
  main.define("cell 18", ["md"], _18);
  main.define("cell 21", ["q3Module","d3","q3Mta","q1View","invalidation"], _21);
  main.define("cell 22", ["md"], _22);
  main.define("cell 23", ["md"], _23);
  main.define("cell 29", ["q4Module","d3","q4Csv","q4Geometry","q4Mapping","q4Geofence","q1View","invalidation"], _29);
  main.define("cell 30", ["md"], _30);
  main.define("cell 31", ["md"], _31);
  main.define("cell 35", ["q5Module","d3","q5Tlc","q4Geometry","q4Mapping","q5Geography","q4Module","q4Geofence","q1View","invalidation"], _35);
  main.define("cell 36", ["md"], _36);
  main.define("cell 37", ["md"], _37);
  main.define("cell 42", ["q6Module","d3","q6Growth","q6Stations","q6Mix","q4Geometry","q4Mapping","q4Module","q4Geofence","q1View","invalidation"], _42);
  main.define("cell 43", ["md"], _43);
  main.define("cell 44", ["md"], _44);
  main.define("cell 48", ["q7Module","d3","q7Mta","q7Tlc","q1View","invalidation"], _48);
  main.define("cell 49", ["md"], _49);
  main.define("cell 55", ["md"], _55);
  main.define("cell 56", ["md"], _56);
  main.define("cell 57", ["md"], _57);
  main.define("cell 50", ["md"], _50);
  main.define("cell 52", ["md"], _52);
  main.define("cell 54", ["md"], _54);
  main.define("q1Mta", ["loadAttachment","FileAttachment"], _5);
  main.define("q1Tlc", ["loadAttachment","FileAttachment"], _6);
  main.define("q1Module", ["Event","ResizeObserver"], _8);
  main.define("q1View", ["q1Module","d3","q1Mta","q1Tlc","invalidation"], _9);
  main.define("q2Mta", ["loadAttachment","FileAttachment"], _13);
  main.define("q2Tlc", ["loadAttachment","FileAttachment"], _14);
  main.define("q2Module", ["Option","ResizeObserver"], _15);
  main.define("q3Mta", ["loadAttachment","FileAttachment"], _19);
  main.define("q3Module", ["Option","ResizeObserver"], _20);
  main.define("q4Csv", ["loadAttachment","FileAttachment"], _24);
  main.define("q4Geometry", ["loadAttachment","FileAttachment"], _25);
  main.define("q4Mapping", ["loadAttachment","FileAttachment"], _26);
  main.define("q4Geofence", ["loadAttachment","FileAttachment"], _27);
  main.define("q4Module", ["Option"], _28);
  main.define("q5Tlc", ["loadAttachment","FileAttachment"], _32);
  main.define("q5Geography", ["loadAttachment","FileAttachment"], _33);
  main.define("q5Module", ["Option","ResizeObserver"], _34);
  main.define("q6Growth", ["loadAttachment","FileAttachment"], _38);
  main.define("q6Stations", ["loadAttachment","FileAttachment"], _39);
  main.define("q6Mix", ["loadAttachment","FileAttachment"], _40);
  main.define("q6Module", ["Option","ResizeObserver"], _41);
  main.define("q7Mta", ["loadAttachment","FileAttachment"], _45);
  main.define("q7Tlc", ["loadAttachment","FileAttachment"], _46);
  main.define("q7Module", ["ResizeObserver"], _47);
  return main;
}
