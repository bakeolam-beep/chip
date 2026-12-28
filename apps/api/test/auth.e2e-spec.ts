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

  it('POST /auth/login with valid credentials returns 201 with accessToken and user', async () => {
    const response = await supertest(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@example.com', password: 'Password123!' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('accessToken');
    expect(typeof response.body.accessToken).toBe('string');
    expect(response.body).not.toHaveProperty('access_token');
    expect(response.body).toHaveProperty('user');
    expect(response.body.user).toHaveProperty('id');
    expect(response.body.user).toHaveProperty('email', 'admin@example.com');
  });

  it('POST /auth/login with wrong password returns 401', async () => {
    const response = await supertest(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@example.com', password: 'wrongpassword' });
    expect(response.status).toBe(401);
    expect(response.body.message).toBe('Invalid credentials');
  });

  it('POST /auth/login with unknown email returns 401', async () => {
    const response = await supertest(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'nonexistent@example.com', password: 'Password123!' });
    expect(response.status).toBe(401);
    expect(response.body.message).toBe('Invalid credentials');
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

  it('GET /auth/me with valid token returns 200 with user and assignments', async () => {
    const loginRes = await supertest(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@example.com', password: 'Password123!' });
    const token = loginRes.body.accessToken;

    const response = await supertest(app.getHttpServer())
      .get('/auth/me')
      .set('Authorization', `Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('user');
    expect(response.body).toHaveProperty('assignments');
    expect(response.body.user).toHaveProperty('id', '00000000-0000-4000-8000-000000000006');
    expect(response.body.user).toHaveProperty('email', 'admin@example.com');
    expect(response.body.user).toHaveProperty('organizationId');
    expect(response.body.user).toHaveProperty('name');
    expect(response.body.user).toHaveProperty('role');
    expect(response.body.user).toHaveProperty('status');
    expect(response.body.user).toHaveProperty('createdAt');
    expect(response.body.user).toHaveProperty('updatedAt');
    expect(response.body.user).not.toHaveProperty('password_hash');
    expect(response.body.user).not.toHaveProperty('passwordHash');
    expect(Array.isArray(response.body.assignments)).toBe(true);
    expect(response.body.assignments).toHaveLength(1);
    const assignment = response.body.assignments[0];
    expect(assignment).toHaveProperty('id');
    expect(assignment).toHaveProperty('userId');
    expect(assignment).toHaveProperty('programmeId');
    expect(assignment).toHaveProperty('communityId');
    expect(assignment).toHaveProperty('createdAt');
  });

  it('valid login token can be used to access /auth/me', async () => {
    const loginRes = await supertest(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@example.com', password: 'Password123!' });
    const token = loginRes.body.accessToken;

    const meRes = await supertest(app.getHttpServer())
      .get('/auth/me')
      .set('Authorization', `Bearer ${token}`);
    expect(meRes.body.user.sub).toBeDefined();
    expect(meRes.body.user.id).toBe('00000000-0000-4000-8000-000000000006');
    expect(meRes.body.user.email).toBe('admin@example.com');
    expect(meRes.body.user.role).toBe('super_admin');
  });

  it('assignments are sorted by created_at ascending', async () => {
    const loginRes = await supertest(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@example.com', password: 'Password123!' });
    const token = loginRes.body.accessToken;

    const meRes = await supertest(app.getHttpServer())
      .get('/auth/me')
      .set('Authorization', `Bearer ${token}`);
    const assignments = meRes.body.assignments;
    for (let i = 1; i < assignments.length; i++) {
      expect(new Date(assignments[i - 1].createdAt).getTime()).toBeLessThanOrEqual(
        new Date(assignments[i].createdAt).getTime(),
      );
    }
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
