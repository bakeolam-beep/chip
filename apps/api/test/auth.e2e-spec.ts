import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { Pool } from 'pg';
import supertest from 'supertest';
import type { INestApplication } from '@nestjs/common';
import { AppModule } from '../src/app.module';
import { NestFactory } from '@nestjs/core';
import { seedIdentityFixtures } from './fixtures/identity-fixtures';

describe('Auth (Milestone 1)', () => {
  let app: INestApplication;
  let seeded = false;

  beforeAll(async () => {
    process.env.NODE_ENV = 'test';
    process.env.DATABASE_URL = 'postgresql://postgres:chipdev123@localhost:5432/chip_dev';

    app = await NestFactory.create(AppModule);
    await app.init();

    if (!seeded) {
      seeded = true;
      const pool = new Pool({ connectionString: process.env.DATABASE_URL! });
      await seedIdentityFixtures(pool);
      await pool.end();
    }
  });

  afterAll(async () => {
    await app.close();
  });

  it('POST /auth/login with valid credentials returns 201 with access_token', async () => {
    const response = await supertest(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@example.com', password: 'Password123!' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('access_token');
    expect(typeof response.body.access_token).toBe('string');
  });

  it('POST /auth/login with wrong password returns 401', async () => {
    const response = await supertest(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@example.com', password: 'wrongpassword' });
    expect(response.status).toBe(401);
  });

  it('POST /auth/login with unknown email returns 401', async () => {
    const response = await supertest(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'nonexistent@example.com', password: 'Password123!' });
    expect(response.status).toBe(401);
  });

  it('POST /auth/login with empty body returns 400', async () => {
    const response = await supertest(app.getHttpServer())
      .post('/auth/login')
      .send({});
    expect(response.status).toBe(400);
  });

  it('POST /auth/login with malformed JSON returns 400', async () => {
    const response = await supertest(app.getHttpServer())
      .post('/auth/login')
      .set('Content-Type', 'application/json')
      .send('not valid json');
    expect(response.status).toBe(400);
  });

  it('GET /auth/me without token returns 401', async () => {
    const response = await supertest(app.getHttpServer()).get('/auth/me');
    expect(response.status).toBe(401);
  });

  it('GET /auth/me with invalid token returns 401', async () => {
    const response = await supertest(app.getHttpServer())
      .get('/auth/me')
      .set('Authorization', 'Bearer invalid-token');
    expect(response.status).toBe(401);
  });

  it('GET /auth/me with valid token returns 200 with user identity', async () => {
    // First login to get a valid token
    const loginRes = await supertest(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@example.com', password: 'Password123!' });
    const token = loginRes.body.access_token;

    const response = await supertest(app.getHttpServer())
      .get('/auth/me')
      .set('Authorization', `Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('sub');
    expect(response.body).toHaveProperty('email', 'admin@example.com');
    expect(response.body).toHaveProperty('organisationId');
  });

  it('valid login token can be used to access /auth/me', async () => {
    const loginRes = await supertest(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@example.com', password: 'Password123!' });
    const token = loginRes.body.access_token;

    const meRes = await supertest(app.getHttpServer())
      .get('/auth/me')
      .set('Authorization', `Bearer ${token}`);
    expect(meRes.body.sub).toBe('00000000-0000-4000-8000-000000000006');
    expect(meRes.body.email).toBe('admin@example.com');
    expect(meRes.body.role).toBe('super_admin');
  });

  it('POST /auth/login with body missing email returns 400', async () => {
    const response = await supertest(app.getHttpServer())
      .post('/auth/login')
      .send({ password: 'Password123!' });
    expect(response.status).toBe(400);
  });

  it('POST /auth/login with body missing password returns 400', async () => {
    const response = await supertest(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@example.com' });
    expect(response.status).toBe(400);
  });
});
