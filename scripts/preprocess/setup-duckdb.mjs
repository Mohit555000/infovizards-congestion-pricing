import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { DuckDBInstance } from '@duckdb/node-api';

const args = process.argv.slice(2);
const offline = args.includes('--offline');
const selected = args.filter(arg => arg !== '--offline');
const available = ['spatial', 'httpfs'];
if (selected.some(extension => !available.includes(extension))) {
  throw new Error('Usage: npm run setup:duckdb -- [--offline] [spatial] [httpfs]');
}
const extensions = selected.length ? selected : available;

const directory = fileURLToPath(new URL('../../.cache/tlc/extensions/', import.meta.url));
await mkdir(directory, { recursive: true });
const db = await DuckDBInstance.create(':memory:', {
  extension_directory: directory, autoinstall_known_extensions: 'false', autoload_known_extensions: 'false'
});
const connection = await db.connect();
async function install(extension) {
  const platform = (await connection.runAndReadAll('PRAGMA platform')).getRows()[0][0];
  const version = (await connection.runAndReadAll('SELECT version()')).getRows()[0][0];
  if (!/^v\d+\.\d+\.\d+$/.test(version) || !/^[a-z0-9_]+$/.test(platform)) {
    throw new Error(`Unsupported DuckDB version or platform: ${version} ${platform}`);
  }
  const url = `https://extensions.duckdb.org/${version}/${platform}/${extension}.duckdb_extension.gz`;
  console.log(`Downloading DuckDB ${extension} from the official extension repository.`);
  // Bootstrap over HTTPS without requiring DuckDB's httpfs extension to already be loaded.
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(120000) });
  if (!response.ok) throw new Error(`HTTP ${response.status} ${url}`);
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.length;
    if (size > 64 * 1024 * 1024) throw new Error(`DuckDB extension download exceeds 64 MiB: ${url}`);
    chunks.push(chunk);
  }
  const staging = await mkdtemp(path.join(directory, 'install-'));
  try {
    const file = path.join(staging, `${extension}.duckdb_extension`);
    await writeFile(file, gunzipSync(Buffer.concat(chunks), { maxOutputLength: 256 * 1024 * 1024 }));
    await connection.run(`FORCE INSTALL '${file.replaceAll("'", "''")}'`);
    await connection.run(`LOAD ${extension}`);
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
}
try {
  for (const extension of extensions) {
    try {
      await connection.run(`LOAD ${extension}`);
      console.log(`Reusing DuckDB ${extension} extension.`);
    } catch (error) {
      if (offline) throw new Error(`DuckDB ${extension} is unavailable offline: ${error.message}`);
      await install(extension);
      console.log(`Verified DuckDB ${extension} extension.`);
    }
  }
} finally {
  connection.closeSync();
  db.closeSync();
}
