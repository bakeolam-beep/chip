import 'dotenv/config';
import { Pool } from 'pg';
import { migrate } from './migrate.function';
import { resolve } from 'node:path';

async function main(): Promise<void> {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL is not set');
  }

  const pool = new Pool({ connectionString: url });
  const migrationsDir = resolve(process.cwd(), '../../infrastructure/database/migrations');

  await migrate(pool, migrationsDir);
  await pool.end();
}

void main();
