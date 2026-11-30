import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { cp, mkdir, mkdtemp, open, readFile, realpath, stat, symlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';
import { parseArgs, isDeepStrictEqual } from 'node:util';
import { mtaOutput, mtaRange, prepareMtaReplay } from './mta-snapshot.mjs';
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
  geography: 'Check the committed data/source/geography files. Run npm run setup:duckdb if Spatial is missing.',
  mta: 'Use the full-window M3 query cache or pass --mta-snapshot FILE.',
  tlc: 'Check the named source-month cache and staging report. See the TLC input and resume instructions in README.md.',
  citibike: 'Cache the three May ZIPs with npm run download:citibike. Run npm run setup:duckdb if Spatial is missing.',
  validation: 'Review the validator output above and restore the frozen files from the release if a checksum differs.'
};
const help = `Usage: npm run process:all -- [--rebuild | --stage STAGE] [--plan]
       [--mta-snapshot FILE] [--tlc-resume-from DIR]

Default: verify and reuse the frozen release in geography → MTA → TLC → Citi Bike order.
--rebuild: regenerate all four stages from local inputs in a separate workspace.
--stage: rebuild one of ${stages.join(', ')}.
--plan: show the selected stages and checks without writing files or processing data.
`;
const json = async filename => JSON.parse(await readFile(filename, 'utf8'));

async function exists(filename) {
  try { await stat(filename); return true; }
  catch (error) { if (error.code === 'ENOENT') return false; throw error; }
}

function command(program, args, cwd) {
  console.log(`  ${program === process.execPath ? 'node' : program} ${args.join(' ')}`);
  const result = spawnSync(program, args, { cwd, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${args[0]} exited with ${result.signal ?? `status ${result.status}`}`);
}
async function node(cwd, script, ...args) {
  if (cwd === root) return command(process.execPath, [script, ...args], cwd);
  const directory = path.join(cwd, 'logs');
  await mkdir(directory, { recursive: true });
  const filename = path.join(directory, script.replace(/^scripts\//, '').replaceAll('/', '-') + '.log');
  const log = await open(filename, 'a');
  console.log(`  ${script} (log: ${path.relative(cwd, filename)})`);
  try {
    const child = spawn(process.execPath, [script, ...args], { cwd, stdio: ['ignore', 'pipe', log.fd] });
    const lines = createInterface({ input: child.stdout });
    const consume = async () => {
      for await (const line of lines) {
        await log.write(line + '\n');
        if (/^(Extracting |MTA request |Reused validated stage |Verified |Processing May |\d{4} \d+ CSV members|Cached production-SQL regression)/.test(line)) {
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
      console.log('Installing locked npm dependencies; this step does not fetch research data.');
      command('npm', ['ci', '--prefer-offline'], root);
      break;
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

async function prepareSpatial(workspace) {
  const relative = path.join(tlcCache, 'extensions');
  if (await exists(path.join(workspace, relative))) return;
  if (!(await exists(path.join(root, relative)))) {
    throw new Error('Missing local DuckDB extensions. Run npm run setup:duckdb.');
  }
  await mkdir(path.join(workspace, tlcCache), { recursive: true });
  await symlink(path.join(root, relative), path.join(workspace, relative), 'dir');
}

async function prepareTlc(workspace, explicitResume) {
  const completeCache = path.join(root, tlc);
  const available = (await exists(path.join(completeCache, 'manifest.json'))) &&
    (await exists(path.join(completeCache, 'validation.json'))) &&
    (await exists(path.join(completeCache, 'sources')));
  const previous = explicitResume ? await realpath(path.resolve(root, explicitResume)) : available ? completeCache : null;
  if (explicitResume) {
    const relative = path.relative(root, previous).split(path.sep).join('/');
    const staging = /^\.cache\/(?:preprocessing\/run-[^/]+\/\.cache\/)?tlc\/runs\/[^/]+\/staging$/;
    if (!staging.test(relative)) throw new Error('--tlc-resume-from must name a local TLC run staging directory');
  }
  console.log(previous ? `  Checking reusable TLC source aggregates: ${previous}`
    : '  No reusable aggregate staging found. This explicit rebuild will scan the cached inputs.');
  for (const { service, month } of sourceTasks()) {
    const relative = path.join(tlcCache, `${service}_${month}`);
    await linkCachedFile(workspace, path.join(relative, 'normalized.parquet'));
    await cp(path.join(root, relative, 'source.json'), path.join(workspace, relative, 'source.json'));
  }
  if (!previous) return [];
  const staged = path.join(workspace, tlcCache, 'runs/reuse/staging');
  await mkdir(path.dirname(staged), { recursive: true });
  await symlink(previous, staged, 'dir');
  return ['--resume-from', staged];
}

async function rebuild(stage, workspace, options) {
  if (stage === 'geography') {
    await prepareSpatial(workspace);
    await node(workspace, 'scripts/citibike/download-geography.mjs', '--offline');
    await node(workspace, 'scripts/citibike/geography.mjs');
  } else if (stage === 'mta') {
    await prepareMtaReplay(root, workspace, options['mta-snapshot'] && path.resolve(root, options['mta-snapshot']));
    const [start, end] = mtaRange.split('_');
    await node(workspace, 'scripts/mta/process.mjs', '--start', start, '--end', end, '--page-size', '5000', '--offline');
    await node(workspace, 'scripts/validate/mta-outputs.mjs', mtaRange);
  } else if (stage === 'tlc') {
    const resume = await prepareTlc(workspace, options['tlc-resume-from']);
    await node(workspace, 'scripts/tlc/process.mjs', '--all', '--offline', ...resume);
    await node(workspace, 'scripts/validate/tlc-outputs.mjs');
  } else {
    await prepareSpatial(workspace);
    const manifest = await json(path.join(root, bike, 'manifest.json'));
    for (const { year, source } of manifest.runs) {
      await linkCachedFile(workspace, path.join(bikeCache, `${year}05.zip`));
      await writeFile(path.join(workspace, bikeCache, `${year}-manifest.json`), JSON.stringify(source));
    }
    await node(workspace, 'scripts/citibike/download.mjs', '--offline');
    await node(workspace, 'scripts/citibike/process.mjs');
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
    stage: { type: 'string' }, 'mta-snapshot': { type: 'string' }, 'tlc-resume-from': { type: 'string' }
  } });
  if (values.help) { console.log(help); return; }
  if (values.stage !== undefined && !stages.includes(values.stage)) throw new Error(`Unknown stage: ${values.stage}`);
  if (values.stage && values.rebuild) throw new Error('Choose either --stage or --rebuild.');
  const selected = values.stage ? [values.stage] : stages;
  const rebuilding = Boolean(values.stage || values.rebuild);
  if (values['mta-snapshot'] !== undefined && (!values['mta-snapshot'] || !rebuilding || !selected.includes('mta'))) {
    throw new Error('--mta-snapshot needs a filename and an MTA rebuild.');
  }
  if (values['tlc-resume-from'] !== undefined && (!values['tlc-resume-from'] || !rebuilding || !selected.includes('tlc'))) {
    throw new Error('--tlc-resume-from needs a staging directory and a TLC rebuild.');
  }
  console.log(`Plan: ${rebuilding ? 'offline rebuild in .cache/preprocessing/run-*/' : 'verify and reuse frozen outputs'}`);
  for (const [i, stage] of selected.entries()) console.log(`  ${i + 1}. ${stage} → ${outputs[stage]}`);
  console.log(rebuilding ? '  Validate each rebuilt stage and compare with the frozen release.'
    : '  Verify release checksums and MTA calculations.');
  if (values.plan) return;

  let stage = 'setup';
  let workspace;
  try {
    await ensureDependencies();
    if (!rebuilding) {
      stage = 'validation';
      await node(root, 'scripts/validate/release-data.mjs');
      await node(root, 'scripts/validate/mta-outputs.mjs', mtaRange);
      console.log('Success: verified frozen outputs reused. No regeneration or research data requests.');
      return;
    }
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
