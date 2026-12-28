import { config } from 'dotenv';
import { Pool } from 'pg';
import { migrate } from './migrate.function';
import { resolve } from 'node:path';

async function main(): Promise<void> {
  config({ path: resolve(process.cwd(), '../../.env') });
<<<<<<< HEAD

=======
>>>>>>> 011b71a97e9024c0067acbcf19dfbee1864c5765
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL is not set');
  }

  const pool = new Pool({ connectionString: url });
  const migrationsDir = resolve(process.cwd(), '../../infrastructure/database/migrations');

  await migrate(pool, migrationsDir);
  await pool.end();
}

<<<<<<< HEAD
void main();
=======
void main();
>>>>>>> 011b71a97e9024c0067acbcf19dfbee1864c5765
