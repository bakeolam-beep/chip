import { Controller, Get, Inject } from '@nestjs/common';
import { PG_POOL } from '../database/database.providers';
import type { Pool } from 'pg';

type CheckStatus = 'ok' | 'degraded';
interface DbCheck { status: CheckStatus; latencyMs: number; }
interface PostgisCheck { status: CheckStatus; version: string | null; }
interface HealthChecks { database: DbCheck; postgis: PostgisCheck; }
interface HealthResponse { status: CheckStatus; checks: HealthChecks; timestamp: string; }

@Controller('health')
export class HealthController {
  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  @Get()
  async health(): Promise<HealthResponse> {
    const timestamp = new Date().toISOString();
    const database = await this.checkDatabase();
    const postgis = await this.checkPostgis();
    const status = database.status === 'ok' && postgis.status === 'ok' ? 'ok' : 'degraded';
    return { status, checks: { database, postgis }, timestamp };
  }

  private async checkDatabase(): Promise<DbCheck> {
    const start = Date.now();
    try {
      await this.pool.query('SELECT 1');
      return { status: 'ok', latencyMs: Date.now() - start };
    } catch {
      return { status: 'degraded', latencyMs: Date.now() - start };
    }
  }

  private async checkPostgis(): Promise<PostgisCheck> {
    try {
      const result = await this.pool.query<{ postgis_version: string }>(
        'SELECT PostGIS_Version() AS postgis_version',
      );
      const version = result.rows[0]?.postgis_version
        ? String(result.rows[0].postgis_version)
        : null;
      return { status: 'ok', version: version === '' ? null : version };
    } catch {
      return { status: 'degraded', version: null };
    }
  }
}
