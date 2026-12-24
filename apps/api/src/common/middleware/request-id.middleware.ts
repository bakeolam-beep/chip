import { Injectable, type NestMiddleware } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Request, Response } from 'express';

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: Request & { id?: string }, res: Response, next: () => void): void {
    req.id = randomUUID();
    res.setHeader('X-Request-Id', req.id ?? 'unknown');
    next();
  }
}
