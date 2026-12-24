import { hashPassword } from '../../src/auth/password.util';
import type { Pool } from 'pg';

export const identityFixtures = {
  organisationId: '00000000-0000-4000-8000-000000000001',
  programmeId: '00000000-0000-4000-8000-000000000002',
  lgaId: '00000000-0000-4000-8000-000000000003',
  wardId: '00000000-0000-4000-8000-000000000004',
  communityId: '00000000-0000-4000-8000-000000000005',
  userId: '00000000-0000-4000-8000-000000000006',
  assignmentId: '00000000-0000-4000-8000-000000000007',
  email: 'admin@example.com',
  password: 'Password123!',
  name: 'Admin User',
  role: 'super_admin',
} as const;

export async function seedIdentityFixtures(pool: Pool): Promise<void> {
  const passwordHash = await hashPassword(identityFixtures.password);
  await pool.query(
    `INSERT INTO organisations (id, name, type, status) VALUES ($1, 'Test Organisation', 'government', 'active') ON CONFLICT (id) DO NOTHING`,
    [identityFixtures.organisationId],
  );
  await pool.query(
    `INSERT INTO programmes (id, organisation_id, name, clinical_protocol_version) VALUES ($1, $2, 'Test Programme', 'v1.0') ON CONFLICT (id) DO NOTHING`,
    [identityFixtures.programmeId, identityFixtures.organisationId],
  );
  await pool.query(
    `INSERT INTO lgas (id, name, state) VALUES ($1, 'Lagos', 'Lagos State') ON CONFLICT (id) DO NOTHING`,
    [identityFixtures.lgaId],
  );
  await pool.query(
    `INSERT INTO wards (id, lga_id, name) VALUES ($1, $2, 'Ward A') ON CONFLICT (id) DO NOTHING`,
    [identityFixtures.wardId, identityFixtures.lgaId],
  );
  await pool.query(
    `INSERT INTO communities (id, ward_id, name, population) VALUES ($1, $2, 'Community A', 1000) ON CONFLICT (id) DO NOTHING`,
    [identityFixtures.communityId, identityFixtures.wardId],
  );
  await pool.query(
    `INSERT INTO users (id, organisation_id, email, password_hash, name, role, status) VALUES ($1, $2, $3, $4, $5, $6, 'active') ON CONFLICT (id) DO NOTHING`,
    [
      identityFixtures.userId,
      identityFixtures.organisationId,
      identityFixtures.email,
      passwordHash,
      identityFixtures.name,
      identityFixtures.role,
    ],
  );
  await pool.query(
    `INSERT INTO user_assignments (id, user_id, programme_id, community_id) VALUES ($1, $2, $3, $4) ON CONFLICT (id) DO NOTHING`,
    [identityFixtures.assignmentId, identityFixtures.userId, identityFixtures.programmeId, identityFixtures.communityId],
  );
}
