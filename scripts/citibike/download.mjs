import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream, createWriteStream } from 'node:fs';
import { mkdir, mkdtemp, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: {
  offline: { type: 'boolean' },
  'archive-dir': { type: 'string' }
} });
const root = path.resolve('.cache/citibike');
const archiveDirectory = path.resolve(values['archive-dir'] ?? root);
await mkdir(root, { recursive: true });

async function readIfPresent(file, read) {
  try {
    return await read(file);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return null;
  }
}

async function archiveDetails(file, expected, url) {
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(file)) hash.update(chunk);
  const details = { url, bytes: (await stat(file)).size, sha256: hash.digest('hex') };
  if (expected && (expected.sha256 !== details.sha256 || expected.bytes !== details.bytes)) {
    throw new Error(`Archive differs from the expected checksum or size: ${url}`, { cause: 'source_changed' });
  }
  return details;
}

async function downloadArchive(file, url, expected) {
  await mkdir(archiveDirectory, { recursive: true });
  const staging = await mkdtemp(path.join(archiveDirectory, 'download-'));
  try {
    const partial = path.join(staging, 'archive.zip');
    for (let attempt = 1; ; attempt++) {
      try {
        const response = await fetch(url, { signal: AbortSignal.timeout(240000) });
        if (!response.ok) throw new Error(`HTTP ${response.status} ${url}`);
        let bytes = 0;
        async function* bounded(stream) {
          for await (const chunk of stream) {
            bytes += chunk.length;
            if (bytes > 1_000_000_000) throw new Error(`Citi Bike archive exceeds 1 GB: ${url}`);
            yield chunk;
          }
        }
        await pipeline(bounded(Readable.fromWeb(response.body)), createWriteStream(partial));
        const details = await archiveDetails(partial, expected, url);
        await rename(partial, file);
        return details;
      } catch (error) {
        if (attempt === 3 || error.cause === 'source_changed') throw error;
        await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
      }
    }
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
}

for (const year of [2024, 2025, 2026]) {
  const file = path.join(archiveDirectory, `${year}05.zip`);
  const url = `https://s3.amazonaws.com/tripdata/${year}05-citibike-tripdata.zip`;
  const manifest = path.join(root, `${year}-manifest.json`);
  const expected = await readIfPresent(manifest, async file => JSON.parse(await readFile(file, 'utf8')));
  const cached = await readIfPresent(file, stat);
  if (!cached && values.offline) throw new Error(`Missing cached Citi Bike archive: ${file}`);

  console.log(`${cached ? 'Reusing' : 'Downloading'} Citi Bike May ${year} archive.`);
  const details = cached ? await archiveDetails(file, expected, url) : await downloadArchive(file, url, expected);
  const members = execFileSync('/usr/bin/unzip', ['-Z1', file], { encoding: 'utf8' }).trim().split('\n')
    .filter(name => name.endsWith('.csv') && !name.includes('__MACOSX'));
  if (!members.length || members.some(name => name.startsWith('/') || name.split('/').includes('..'))) {
    throw new Error(`Unsafe or empty ZIP inventory: ${file}`);
  }
  execFileSync('/usr/bin/unzip', ['-tq', file], { stdio: 'pipe' });
  const extracted = path.join(root, String(year));
  await mkdir(extracted, { recursive: true });
  execFileSync('/usr/bin/unzip', ['-oq', file, '-d', extracted]);
  await writeFile(manifest, JSON.stringify({ ...details, csv_members: members }, null, 2));
  console.log(`${year}: verified and extracted ${members.length} Citi Bike CSV files.`);
}
