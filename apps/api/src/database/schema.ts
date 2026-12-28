import { sql } from 'drizzle-orm';
import {
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

export const orgTypeEnum = pgEnum('org_type', ['ngo', 'government', 'facility', 'other']);
export const orgStatusEnum = pgEnum('org_status', ['active', 'archived']);
export const programmeStatusEnum = pgEnum('programme_status', ['active', 'archived']);
export const userRoleEnum = pgEnum('user_role', ['super_admin', 'programme_manager', 'supervisor', 'chw', 'viewer']);
export const userStatusEnum = pgEnum('user_status', ['active', 'invited', 'deactivated']);

export const organisations = pgTable('organisations', {
  id: uuid('id').primaryKey(),
  name: text('name').notNull(),
  type: orgTypeEnum('type').notNull(),
  status: orgStatusEnum('status').notNull().default('active'),
  created_at: timestamp('created_at', { withTimezone: true, mode: 'string' }).notNull().default(sql`now()`),
  updated_at: timestamp('updated_at', { withTimezone: true, mode: 'string' }).notNull().default(sql`now()`),
});

export const programmes = pgTable('programmes', {
  id: uuid('id').primaryKey(),
  organisation_id: uuid('organisation_id').notNull().references(() => organisations.id),
  name: text('name').notNull(),
  description: text('description'),
  status: programmeStatusEnum('status').notNull().default('active'),
  clinical_protocol_version: text('clinical_protocol_version').notNull(),
  created_at: timestamp('created_at', { withTimezone: true, mode: 'string' }).notNull().default(sql`now()`),
  updated_at: timestamp('updated_at', { withTimezone: true, mode: 'string' }).notNull().default(sql`now()`),
}, (table) => [index('idx_programmes_org').on(table.organisation_id)]);

export const lgas = pgTable('lgas', {
  id: uuid('id').primaryKey(),
  name: text('name').notNull(),
  state: text('state').notNull(),
  created_at: timestamp('created_at', { withTimezone: true, mode: 'string' }).notNull().default(sql`now()`),
  updated_at: timestamp('updated_at', { withTimezone: true, mode: 'string' }).notNull().default(sql`now()`),
});

export const wards = pgTable('wards', {
  id: uuid('id').primaryKey(),
  lga_id: uuid('lga_id').notNull().references(() => lgas.id),
  name: text('name').notNull(),
  created_at: timestamp('created_at', { withTimezone: true, mode: 'string' }).notNull().default(sql`now()`),
  updated_at: timestamp('updated_at', { withTimezone: true, mode: 'string' }).notNull().default(sql`now()`),
}, (table) => [index('idx_wards_lga').on(table.lga_id)]);

export const communities = pgTable('communities', {
  id: uuid('id').primaryKey(),
  ward_id: uuid('ward_id').notNull().references(() => wards.id),
  name: text('name').notNull(),
  population: integer('population'),
  created_at: timestamp('created_at', { withTimezone: true, mode: 'string' }).notNull().default(sql`now()`),
  updated_at: timestamp('updated_at', { withTimezone: true, mode: 'string' }).notNull().default(sql`now()`),
}, (table) => [index('idx_communities_ward').on(table.ward_id)]);

export const users = pgTable('users', {
  id: uuid('id').primaryKey(),
  organisation_id: uuid('organisation_id').notNull().references(() => organisations.id),
  email: text('email').notNull().unique(),
  password_hash: text('password_hash').notNull(),
  name: text('name').notNull(),
  role: userRoleEnum('role').notNull(),
  status: userStatusEnum('status').notNull().default('invited'),
  created_at: timestamp('created_at', { withTimezone: true, mode: 'string' }).notNull().default(sql`now()`),
  updated_at: timestamp('updated_at', { withTimezone: true, mode: 'string' }).notNull().default(sql`now()`),
}, (table) => [
  index('idx_users_org').on(table.organisation_id),
  index('idx_users_email_lower').on(sql`lower(${table.email})`),
]);

export const user_assignments = pgTable('user_assignments', {
  id: uuid('id').primaryKey(),
  user_id: uuid('user_id').notNull().references(() => users.id),
  programme_id: uuid('programme_id').notNull().references(() => programmes.id),
  community_id: uuid('community_id').references(() => communities.id),
  created_at: timestamp('created_at', { withTimezone: true, mode: 'string' }).notNull().default(sql`now()`),
}, (table) => [
  index('idx_user_assignments_user').on(table.user_id),
  index('idx_user_assignments_programme').on(table.programme_id),
  index('idx_user_assignments_community').on(table.community_id),
]);

export type Organisation = typeof organisations.$inferSelect;
export type Programme = typeof programmes.$inferSelect;
export type Lga = typeof lgas.$inferSelect;
export type Ward = typeof wards.$inferSelect;
export type Community = typeof communities.$inferSelect;
export type User = typeof users.$inferSelect;
<<<<<<< HEAD
export type UserAssignment = typeof user_assignments.$inferSelect;
=======
export type UserAssignment = typeof user_assignments.$inferSelect;
>>>>>>> 011b71a97e9024c0067acbcf19dfbee1864c5765
