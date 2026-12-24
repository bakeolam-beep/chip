import { ConfigService } from '@nestjs/config';
import pg from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';

export const PG_POOL = 'PG_POOL';
export const DRIZZLE = 'DRIZZLE';

export const databaseProviders = [
  {
    provide: PG_POOL,
    inject: [ConfigService],
    useFactory: (config: ConfigService) => {
      const url = config.get<string>('DATABASE_URL')!;
      return new pg.Pool({ connectionString: url });
    },
  },
  {
    provide: DRIZZLE,
    inject: [PG_POOL],
    useFactory: (pool: pg.Pool) => drizzle(pool),
  },
];