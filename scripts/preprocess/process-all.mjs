import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { cp, mkdir, mkdtemp, open, readdir, readFile, realpath, stat, symlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';
import { parseArgs, isDeepStrictEqual } from 'node:util';
import { mtaOutput, mtaRange, prepareMtaReplay } from './mta-snapshot.mjs';
import { digest } from '../../src/mta/api.mjs';
import { sourceTasks } from '../../src/tlc/methods.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const geography = 'data/geo/v1';
const tlc = 'data/processed/tlc';
const bike = 'data/processed/citibike';
const tlcCache = '.cache/tlc';
const bikeCache = '.cache/citibike';
const stages = ['geography', 'mta', 'tlc', 'citibike'];
const outputs = { geography, mta: mtaOutput, tlc, citibike: bike };
const corrections = {
  geography: 'Check /usr/bin/unzip and access to extensions.duckdb.org. Restore any missing geography inputs from the repository, then run npm run process:all -- --stage geography.',
  mta: 'Restore the bundled archive and checksum under data/snapshots/, then run npm run rebuild:mta.',
  tlc: 'Check the named source or cache error, then run npm run process:all -- --stage tlc. If March 2026 HVFHV is blocked, pass --local-march-2026 FILE. If reused aggregates no longer match your inputs, pass --no-resume.',
  citibike: 'Check /usr/bin/unzip, disk space and access to the named archive. Restore any invalid ZIP from the frozen source, then run npm run process:all -- --stage citibike.'
};
const help = `Usage: npm run process:all -- [options]

Default: rebuild geography → MTA → TLC → Citi Bike in an isolated directory.
Missing TLC and Citi Bike inputs and DuckDB extensions are acquired as needed.
MTA replays cached responses offline from the included archive by default.
Geography and Citi Bike extraction require /usr/bin/unzip.

  --stage STAGE             Rebuild geography, mta, tlc, or citibike only.
  --offline                 Use local inputs and installed extensions only.
  --plan                    Show stage order and exit before setup or downloads.
  --local-march-2026 FILE   Import the official March 2026 HVFHV Parquet if access is blocked.
  --tlc-resume-from DIR     Use a previous local TLC staging or validated output directory.
  --no-resume               Recompute TLC aggregates from prepared source files.
  --mta-snapshot FILE       Use a different copy of the frozen MTA replay archive.
  --rebuild                 Compatibility alias for the default all-stage run.
  --help                    Show these options.

Run npm ci to install dependencies, npm run check to verify the submitted data,
or npm run rebuild:mta to rebuild only the MTA data offline.
`;
const json = async filename => JSON.parse(await readFile(filename, 'utf8'));

async function exists(filename) {
  try { await stat(filename); return true; }
  catch (error) { if (error.code === 'ENOENT') return false; throw error; }
}

async function runScript(workspace, script, args = [], cwd = workspace) {
  const directory = path.join(workspace, 'logs');
  await mkdir(directory, { recursive: true });
  const filename = path.join(directory, script.replace(/^scripts\//, '').replaceAll('/', '-') + '.log');
  const log = await open(filename, 'a');
  console.log(`  ${script} (log: ${path.relative(workspace, filename)})`);
  try {
    const child = spawn(process.execPath, [script, ...args], { cwd, stdio: ['ignore', 'pipe', log.fd] });
    const lines = createInterface({ input: child.stdout });
    const consume = async () => {
      for await (const line of lines) {
        await log.write(line + '\n');
        if (/^(Reusing |Downloading |Acquiring |Prepared local |Reused validated stage |Verified |Processing May |Cached production-SQL regression)/.test(line)) {
          console.log(`    ${line}`);
        }
      }
    };
    const [[status, signal]] = await Promise.all([once(child, 'close'), consume()]);
    if (status !== 0) {
      const tail = (await readFile(filename, 'utf8')).trim().split('\n').slice(-16).join('\n');
      throw new Error(`${script} exited with ${signal ?? `status ${status}`}\n${tail}`);
    }
  } finally {
    await log.close();
  }
}

async function ensureDependencies() {
  if (process.versions.node.split('.')[0] !== '24' || !process.release.lts) {
    throw new Error(`Node.js 24 LTS is required. Found ${process.version}.`);
  }
  const npmMajor = Number(process.env.npm_config_user_agent?.match(/npm\/(\d+)/)?.[1]);
  if (npmMajor < 11) throw new Error('npm 11 or newer is required.');
  const { dependencies } = await json(path.join(root, 'package.json'));
  for (const [name, version] of Object.entries(dependencies)) {
    const file = path.join(root, 'node_modules', name, 'package.json');
    if (!(await exists(file)) || (await json(file)).version !== version) {
      throw new Error('Locked npm dependencies are missing or out of date. Run npm ci first.');
    }
  }
}

async function workspaceForBuild() {
  const base = path.join(root, '.cache/preprocessing');
  await mkdir(base, { recursive: true });
  const workspace = await mkdtemp(path.join(base, 'run-'));
  for (const entry of ['scripts', 'src', 'data/source/geography', geography]) {
    await cp(path.join(root, entry), path.join(workspace, entry), { recursive: true });
  }
  await mkdir(path.join(workspace, 'data/processed'), { recursive: true });
  await symlink(path.join(root, 'node_modules'), path.join(workspace, 'node_modules'), 'dir');
  return workspace;
}

async function linkCachedFile(workspace, relative) {
  const source = path.join(root, relative);
  if (!(await exists(source))) throw new Error(`Missing local input: ${relative}`);
  const target = path.join(workspace, relative);
  await mkdir(path.dirname(target), { recursive: true });
  await symlink(source, target);
}

async function prepareExtension(workspace, extension, offline) {
  await runScript(workspace, 'scripts/preprocess/setup-duckdb.mjs',
    [extension, ...(offline ? ['--offline'] : [])], root);
  const target = path.join(workspace, tlcCache, 'extensions');
  if (!(await exists(target))) {
    await mkdir(path.dirname(target), { recursive: true });
    await symlink(path.join(root, tlcCache, 'extensions'), target, 'dir');
  }
}

async function findTlcResume(workspace, options) {
  if (options['tlc-resume-from']) {
    const previous = await realpath(path.resolve(root, options['tlc-resume-from']));
    const relative = path.relative(root, previous).split(path.sep).join('/');
    const staging = /^\.cache\/(?:preprocessing\/run-[^/]+\/\.cache\/)?tlc\/runs\/[^/]+\/staging$/;
    const built = /^\.cache\/preprocessing\/run-[^/]+\/data\/processed\/tlc$/;
    if (relative !== tlc && !staging.test(relative) && !built.test(relative)) {
      throw new Error('--tlc-resume-from must name a local TLC staging or validated output directory');
    }
    return previous;
  }
  if (options['no-resume']) return null;
  const runParent = path.dirname(workspace);
  const entries = await readdir(runParent, { withFileTypes: true });
  const candidates = [path.join(root, tlc), ...entries.filter(entry =>
    entry.isDirectory() && entry.name.startsWith('run-') && entry.name !== path.basename(workspace)
  ).map(entry => path.join(runParent, entry.name, tlc))];
  const available = [];
  for (const candidate of candidates) {
    if (!(await exists(path.join(candidate, 'sources'))) || !(await exists(path.join(candidate, 'manifest.json')))) continue;
    const validation = path.join(candidate, 'validation.json');
    if (!(await exists(validation))) continue;
    if ((await json(validation)).status === 'passed') {
      available.push({ candidate, time: (await stat(validation)).mtimeMs });
    }
  }
  return available.sort((a, b) => b.time - a.time)[0]?.candidate ?? null;
}

async function prepareTlc(workspace, options) {
  if (options['local-march-2026']) {
    await runScript(workspace, 'scripts/tlc/prepare-sources.mjs',
      ['--local-march-2026', path.resolve(options['local-march-2026'])], root);
  }
  const tasks = sourceTasks();
  const sources = tasks.map(({ service, month }) => path.join(tlcCache, `${service}_${month}`));
  const missing = [];
  for (const [index, directory] of sources.entries()) {
    if (!(await exists(path.join(root, directory, 'normalized.parquet'))) ||
        !(await exists(path.join(root, directory, 'source.json')))) missing.push(tasks[index]);
  }
  console.log(`  Reusing ${sources.length - missing.length}/${sources.length} prepared TLC inputs.`);
  if (missing.length) {
    const { service, month } = missing[0];
    if (options.offline) throw new Error(`Missing cached TLC source ${service} ${month}. Retry without --offline to acquire it.`);
    console.log(`  Acquiring ${missing.length} missing TLC inputs.`);
    await prepareExtension(workspace, 'httpfs', false);
    await runScript(workspace, 'scripts/tlc/prepare-sources.mjs', ['--all'], root);
  }
  for (const directory of sources) {
    await linkCachedFile(workspace, path.join(directory, 'normalized.parquet'));
    await cp(path.join(root, directory, 'source.json'), path.join(workspace, directory, 'source.json'));
  }
  const previous = await findTlcResume(workspace, options);
  if (!previous) {
    console.log('  No reusable TLC aggregates selected. Processing the prepared sources.');
    return [];
  }
  console.log(`  Checking reusable TLC aggregates at ${previous}.`);
  const staged = path.join(workspace, tlcCache, 'runs/reuse/staging');
  await mkdir(path.dirname(staged), { recursive: true });
  await symlink(previous, staged, 'dir');
  return ['--resume-from', staged];
}

async function bundledSnapshot() {
  const { source_revision: revision } = await json(path.join(root, mtaOutput, 'manifest.json'));
  const filename = `mta-t6yz-b64h-r${revision}.json.gz`;
  const filenameWithPath = path.join(root, 'data/snapshots', filename);
  const checksum = (await readFile(filenameWithPath + '.sha256', 'utf8')).trim();
  if (checksum !== `${digest(await readFile(filenameWithPath))}  ${filename}`) {
    throw new Error(`Bundled MTA archive checksum does not match: ${filename}`);
  }
  return filenameWithPath;
}

async function rebuild(stage, workspace, options) {
  if (stage === 'geography') {
    await prepareExtension(workspace, 'spatial', options.offline);
    console.log('  Reusing the frozen geography inputs included in the repository.');
    await runScript(workspace, 'scripts/citibike/download-geography.mjs', ['--offline']);
    await runScript(workspace, 'scripts/citibike/geography.mjs');
  } else if (stage === 'mta') {
    const archive = options['mta-snapshot'] ? path.resolve(options['mta-snapshot']) : await bundledSnapshot();
    console.log(`  Replaying ${path.basename(archive)} offline.`);
    await prepareMtaReplay(root, workspace, archive);
    const [start, end] = mtaRange.split('_');
    await runScript(workspace, 'scripts/mta/process.mjs', ['--start', start, '--end', end, '--page-size', '5000', '--offline']);
    await runScript(workspace, 'scripts/validate/mta-outputs.mjs', [mtaRange]);
  } else if (stage === 'tlc') {
    const resume = await prepareTlc(workspace, options);
    await runScript(workspace, 'scripts/tlc/process.mjs', ['--all', '--offline', ...resume]);
    await runScript(workspace, 'scripts/validate/tlc-outputs.mjs');
  } else {
    await prepareExtension(workspace, 'spatial', options.offline);
    const manifest = await json(path.join(root, bike, 'manifest.json'));
    await mkdir(path.join(workspace, bikeCache), { recursive: true });
    for (const { year, source } of manifest.runs) {
      await writeFile(path.join(workspace, bikeCache, `${year}-manifest.json`), JSON.stringify(source));
    }
    await runScript(workspace, 'scripts/citibike/download.mjs',
      ['--archive-dir', path.join(root, bikeCache), ...(options.offline ? ['--offline'] : [])]);
    await runScript(workspace, 'scripts/citibike/process.mjs');
    const build = await json(path.join(workspace, bike, 'manifest.json'));
    if (build.runs.length !== 3 || build.runs.some(run => !run.retained)) throw new Error('A Citi Bike May archive did not process');
  }
}

async function compare(stage, workspace) {
  const at = outputs[stage];
  const files = stage === 'geography'
    ? ['official-crz-geofence.geojson', 'taxi-zones.geojson', 'taxi-zones-d3.geojson', 'zone-groups.json', 'zone-groups.csv']
    : stage === 'mta' ? (await json(path.join(root, at, 'manifest.json'))).files.map(f => f.filename)
    : stage === 'tlc' ? (await json(path.join(root, at, 'release-manifest.json'))).files.map(f => f.path).filter(f => f.endsWith('.json'))
    : (await json(path.join(root, at, 'manifest.json'))).files.map(f => f.file).filter(f => f.startsWith('q6_'));
  const differences = [];
  const withoutRunId = rows => rows.map(({ run_id, ...row }) => row);
  for (const file of files) {
    const before = path.join(root, at, file), after = path.join(workspace, at, file);
    const equal = stage === 'tlc'
      ? isDeepStrictEqual(withoutRunId(await json(before)), withoutRunId(await json(after)))
      : (await readFile(before)).equals(await readFile(after));
    if (!equal) differences.push(file);
  }
  console.log(`  Frozen comparison: ${files.length - differences.length}/${files.length} matched${stage === 'tlc' ? ' (excluding run_id; CSV parity validated)' : ' byte-for-byte'}.`);
  if (differences.length) {
    throw new Error(`Rebuilt files differ from the frozen release: ${differences.join(', ')}. Review the isolated outputs before use.`);
  }
}

async function main() {
  const { values } = parseArgs({ options: {
    help: { type: 'boolean' }, rebuild: { type: 'boolean' }, plan: { type: 'boolean' },
    offline: { type: 'boolean' }, stage: { type: 'string' }, 'mta-snapshot': { type: 'string' },
    'tlc-resume-from': { type: 'string' }, 'no-resume': { type: 'boolean' }, 'local-march-2026': { type: 'string' }
  } });
  if (values.help) { console.log(help); return; }
  if (values.stage !== undefined && !stages.includes(values.stage)) throw new Error(`Unknown stage: ${values.stage}`);
  if (values.stage && values.rebuild) throw new Error('Choose either --stage or --rebuild.');
  const selected = values.stage ? [values.stage] : stages;
  if (values['mta-snapshot'] !== undefined && (!values['mta-snapshot'] || !selected.includes('mta'))) {
    throw new Error('--mta-snapshot needs a filename and an MTA rebuild.');
  }
  for (const option of ['tlc-resume-from', 'local-march-2026', 'no-resume']) {
    if (values[option] !== undefined && (!values[option] || !selected.includes('tlc'))) {
      throw new Error(`--${option} requires an all-stage or TLC run and a value where applicable.`);
    }
  }
  if (values['tlc-resume-from'] && values['no-resume']) throw new Error('Choose either --tlc-resume-from or --no-resume.');
  const offline = values.offline || (selected.length === 1 && selected[0] === 'mta');
  console.log(`Plan: rebuild in an isolated workspace (${offline ? 'local inputs only' : 'acquire missing inputs as needed'}).`);
  for (const [i, stage] of selected.entries()) console.log(`  ${i + 1}. ${stage} → ${outputs[stage]}`);
  if (values.plan) return;

  let stage = 'setup';
  let workspace;
  try {
    await ensureDependencies();
    workspace = await workspaceForBuild();
    console.log(`Build workspace: ${workspace}`);
    for (const [i, current] of selected.entries()) {
      stage = current;
      console.log(`[${i + 1}/${selected.length}] ${stage}: rebuilding`);
      await rebuild(stage, workspace, values);
      await compare(stage, workspace);
      console.log(`PASS ${stage}: ${path.join(workspace, outputs[stage])}`);
    }
    console.log(`Success: ${selected.join(', ')} rebuilt and checked against the frozen release.`);
  } catch (error) {
    console.error(`FAILED [${stage}]: ${error.message}\nCorrective action: ${corrections[stage] ?? 'Use Node.js 24 LTS and npm 11+, then rerun.'}`);
    if (workspace) console.error(`Run files retained at ${workspace}`);
    process.exitCode = 1;
  }
}

main().catch(error => {
  console.error(`FAILED [arguments]: ${error.message}\n${help}`);
  process.exitCode = 1;
});
