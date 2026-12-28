import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import type { JwtSignOptions } from '@nestjs/jwt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import type { Pool } from 'pg';
import { PG_POOL } from '../database/database.providers';
import { comparePasswords } from './password.util';
import type { JwtUser } from './current-user.decorator';

interface UserRow {
  id: string;
  email: string;
  organisation_id: string;
  role: string;
  password_hash: string;
}

@Injectable()
export class AuthService {
  constructor(
    @Inject(PG_POOL) private readonly pool: Pool,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async validateUser(email: string, password: string): Promise<JwtUser | null> {
    const result = await this.pool.query<UserRow>(
      'SELECT id, email, organisation_id, role, password_hash FROM users WHERE email = $1 LIMIT 1',
      [email],
    );
    const row = result.rows[0];
    if (!row) {
      return null;
    }
    const valid = await comparePasswords(password, row.password_hash);
    if (!valid) {
      return null;
    }
    return {
      sub: row.id,
      email: row.email,
      organisationId: row.organisation_id,
      role: row.role,
    };
  }

  async login(email: string, password: string): Promise<{ access_token: string }> {
    const user = await this.validateUser(email, password);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const secret = this.configService.get<string>('JWT_SECRET')!;
    const expiresIn = this.configService.get<string>('JWT_EXPIRES_IN') ?? '1h';
    const access_token = await this.jwtService.signAsync(user, {
      secret,
      expiresIn: expiresIn as NonNullable<JwtSignOptions['expiresIn']>,
    });
    return { access_token };
  }
<<<<<<< HEAD
}
=======
}
>>>>>>> 011b71a97e9024c0067acbcf19dfbee1864c5765
