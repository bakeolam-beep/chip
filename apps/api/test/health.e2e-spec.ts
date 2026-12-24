import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { INestApplication } from '@nestjs/common';
import { AppModule } from '../src/app.module';
import { NestFactory } from '@nestjs/core';
import supertest from 'supertest';

describe('GET /health', () => {
  let app: INestApplication;

  beforeAll(async () => {
    process.env.NODE_ENV = 'test';
    app = await NestFactory.create(AppModule);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('returns 200 with healthy status', async () => {
    const response = await supertest(app.getHttpServer()).get('/health');
    expect(response.status).toBe(200);
    const body = response.body;
    expect(body.status).toBe('ok');
    expect(body.checks.database.status).toBe('ok');
    expect(body.checks.postgis.status).toBe('ok');
    expect(typeof body.checks.postgis.version).toBe('string');
    expect(body.checks.postgis.version).not.toBeNull();
    expect(typeof body.timestamp).toBe('string');
  });
});