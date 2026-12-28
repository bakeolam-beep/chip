import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import type {
  IsoDateTime,
  LoginResponse,
  Role,
  UUID,
  User,
  UserAssignment,
  UserStatus,
} from '@chip/contracts';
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
  name: string;
  role: string;
  status: string;
  password_hash: string;
  created_at: Date;
  updated_at: Date;
}

interface AssignmentRow {
  id: string;
  user_id: string;
  programme_id: string;
  community_id: string | null;
  created_at: Date;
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

  async login(email: string, password: string): Promise<LoginResponse> {
    const result = await this.pool.query<UserRow>(
      'SELECT id, email, organisation_id, name, role, status, password_hash, created_at, updated_at FROM users WHERE email = $1 LIMIT 1',
      [email],
    );
    const row = result.rows[0];
    if (!row) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const valid = await comparePasswords(password, row.password_hash);
    if (!valid) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const secret = this.configService.get<string>('JWT_SECRET')!;
    const expiresIn = this.configService.get<string>('JWT_EXPIRES_IN') ?? '1h';
    const accessToken = await this.jwtService.signAsync(
      { sub: row.id, email: row.email, organisationId: row.organisation_id, role: row.role },
      { secret, expiresIn: expiresIn as NonNullable<JwtSignOptions['expiresIn']> },
    );
    return { accessToken, user: this.mapUser(row) };
  }

  async me(id: string): Promise<{ user: User; assignments: UserAssignment[] }> {
    const userResult = await this.pool.query<UserRow>(
      'SELECT id, email, organisation_id, name, role, status, created_at, updated_at FROM users WHERE id = $1 LIMIT 1',
      [id],
    );
    const row = userResult.rows[0];
    if (!row) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const assignmentResult = await this.pool.query<AssignmentRow>(
      'SELECT id, user_id, programme_id, community_id, created_at FROM user_assignments WHERE user_id = $1 ORDER BY created_at ASC',
      [id],
    );
    return {
      user: this.mapUser(row),
      assignments: assignmentResult.rows.map((a) => this.mapAssignment(a)),
    };
  }

  private mapUser(row: UserRow): User {
    return {
      id: row.id as UUID,
      organizationId: row.organisation_id as UUID,
      email: row.email,
      name: row.name,
      role: row.role as Role,
      status: row.status as UserStatus,
      createdAt: row.created_at.toISOString() as IsoDateTime,
      updatedAt: row.updated_at.toISOString() as IsoDateTime,
      sub: row.id,
    };
  }

  private mapAssignment(row: AssignmentRow): UserAssignment {
    return {
      id: row.id as UUID,
      userId: row.user_id as UUID,
      programmeId: row.programme_id as UUID,
      communityId: row.community_id as UUID | null,
      createdAt: row.created_at.toISOString() as IsoDateTime,
    };
  }
}