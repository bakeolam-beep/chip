<<<<<<< HEAD
import type { ExecutionContext } from '@nestjs/common';
import { createParamDecorator } from '@nestjs/common';
=======
import { createParamDecorator } from '@nestjs/common';
import type { ExecutionContext } from '@nestjs/common';
>>>>>>> 011b71a97e9024c0067acbcf19dfbee1864c5765
import type { Request } from 'express';

export interface JwtUser {
  sub: string;
  email: string;
  organisationId?: string;
  role?: string;
}

export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext) => {
    const request = context.switchToHttp().getRequest<Request>();
    return (request as Request & { user?: JwtUser }).user;
  },
<<<<<<< HEAD
);
=======
);
>>>>>>> 011b71a97e9024c0067acbcf19dfbee1864c5765
