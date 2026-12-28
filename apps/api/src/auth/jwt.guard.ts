<<<<<<< HEAD
import type { CanActivate, ExecutionContext } from '@nestjs/common';
import { Injectable, UnauthorizedException } from '@nestjs/common';
=======
import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { CanActivate } from '@nestjs/common';
import type { ExecutionContext } from '@nestjs/common';
>>>>>>> 011b71a97e9024c0067acbcf19dfbee1864c5765
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import type { Request } from 'express';
import type { JwtUser } from './current-user.decorator';

@Injectable()
export class JwtGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const authHeader = request.headers.authorization ?? '';
    const [scheme, token] = authHeader.split(' ');
    if (scheme !== 'Bearer' || typeof token !== 'string' || token.length === 0) {
      throw new UnauthorizedException('Missing or invalid Authorization header');
    }
    try {
      const payload = (await this.jwtService.verifyAsync(token, {
        secret: this.configService.get<string>('JWT_SECRET')!,
      })) as JwtUser;
      (request as Request & { user?: JwtUser }).user = payload;
      return true;
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
<<<<<<< HEAD
}
=======
}
>>>>>>> 011b71a97e9024c0067acbcf19dfbee1864c5765
