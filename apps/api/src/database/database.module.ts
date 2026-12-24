import { Inject, Logger, Module } from '@nestjs/common';
import type { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import type { Pool } from 'pg';
import { DRIZZLE, PG_POOL, databaseProviders } from './database.providers';

@Module({
  providers: [...databaseProviders],
  exports: [PG_POOL, DRIZZLE],
})
export class DatabaseModule implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(DatabaseModule.name);

  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async onModuleInit(): Promise<void> {
    try {
      const result = await this.pool.query<{ postgis_version: string }>(
        'SELECT PostGIS_Version() AS postgis_version',
      );
      const version = result.rows[0]?.postgis_version ?? 'unknown';
      this.logger.log(`PostGIS version: ${version}`);
    } catch {
      throw new Error(
        'PostGIS not installed or database unreachable — check DATABASE_URL and PostGIS extension in chip_dev',
      );
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }
}
