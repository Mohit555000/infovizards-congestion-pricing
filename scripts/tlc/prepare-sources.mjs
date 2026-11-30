import {mkdir, stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {DuckDBInstance} from '@duckdb/node-api';
import {acquire, importLocal} from '../../src/tlc/source.mjs';
import {sourceTasks} from '../../src/tlc/methods.mjs';

const args = process.argv.slice(2);
const all = args.length === 1 && args[0] === '--all';
const local = args.length === 2 && args[0] === '--local-march-2026' && args[1];
if (args.length && !all && !local) {
  throw new Error('Usage: node scripts/tlc/prepare-sources.mjs [--all | --local-march-2026 FILE]');
}
const cache = fileURLToPath(new URL('../../.cache/tlc/', import.meta.url));
const tempDirectory = path.join(cache, 'tmp');
await mkdir(tempDirectory, {recursive: true});
const db = await DuckDBInstance.create(':memory:', {
  extension_directory: path.join(cache, 'extensions'),
  temp_directory: tempDirectory,
  memory_limit: '1GB',
  threads: '2',
  autoinstall_known_extensions: 'false',
  autoload_known_extensions: 'false'
});
const connection = await db.connect();
try {
  if (local) {
    await importLocal(connection, cache, 'fhvhv', '2026-03', args[1]);
    console.log('Prepared local March 2026 HVFHV source.');
  } else {
    await connection.run('LOAD httpfs');
    await connection.run('SET http_timeout=60');
    await connection.run('SET http_retries=0');
    const tasks = all ? sourceTasks() : [{ service: 'yellow', month: '2024-03' }];
    for (const [i, { service, month }] of tasks.entries()) {
      const sourceDirectory = path.join(cache, `${service}_${month}`);
      const cached = await Promise.all(['normalized.parquet', 'source.json'].map(file =>
        stat(path.join(sourceDirectory, file)).catch(error => {
          if (error.code !== 'ENOENT') throw error;
          return null;
        })));
      if (!cached.every(Boolean)) console.log(`Acquiring TLC source ${i + 1}/${tasks.length}: ${service} ${month}.`);
      try {
        const result = await acquire(connection, cache, service, month, false);
        console.log(`${result.cache_reused ? 'Verified cache' : 'Prepared source'}: ${result.file}`);
      } catch (error) {
        throw new Error(`TLC input ${service} ${month}: ${error.message}`, { cause: error });
      }
    }
  }
} finally {
  connection.closeSync();
  db.closeSync();
}
