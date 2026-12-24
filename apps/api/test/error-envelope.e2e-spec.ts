import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { Controller, Get, Logger, Module } from '@nestjs/common';
import type { INestApplication } from '@nestjs/common';
import { AppModule } from '../src/app.module';
import { NestFactory } from '@nestjs/core';
import { AllExceptionsFilter } from '../src/common/filters/all-exceptions.filter';
import supertest from 'supertest';

@Controller('__test-throw')
class ThrowController {
  @Get()
  trigger(): void {
    throw new Error('intentional test failure');
  }
}

@Module({
  imports: [AppModule],
  controllers: [ThrowController],
})
class TestModule {}

describe('Error envelope', () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await NestFactory.create(TestModule);
    app.useGlobalFilters(new AllExceptionsFilter(new Logger('Test')));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('returns 500 with consistent error envelope', async () => {
    const response = await supertest(app.getHttpServer()).get('/__test-throw');
    expect(response.status).toBe(500);
    const body = response.body;
    expect(body.error.code).toBe('INTERNAL_ERROR');
    expect(typeof body.error.requestId).toBe('string');
    expect(body.error.requestId).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
    expect(typeof body.error.message).toBe('string');
    expect(body.error.message).not.toContain('at ');
    expect(body.error.stack).toBeUndefined();
  });
});
