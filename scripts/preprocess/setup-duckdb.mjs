import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { DuckDBInstance } from '@duckdb/node-api';

const directory = fileURLToPath(new URL('../../.cache/tlc/extensions/', import.meta.url));
await mkdir(directory, { recursive: true });
const db = await DuckDBInstance.create(':memory:', {
  extension_directory: directory, autoinstall_known_extensions: 'false', autoload_known_extensions: 'false'
});
const connection = await db.connect();
try {
  for (const extension of ['spatial', 'httpfs']) {
    try {
      await connection.run(`LOAD ${extension}`);
    } catch {
      console.log(`Installing DuckDB ${extension} from the official extension repository.`);
      await connection.run(`INSTALL ${extension} FROM 'https://extensions.duckdb.org'`);
      await connection.run(`LOAD ${extension}`);
    }
    console.log(`Verified DuckDB ${extension} in ${directory}`);
  }
} finally {
  connection.closeSync();
  db.closeSync();
}
