import { z } from 'zod';
import type {
  Organization,
  Programme,
  User,
  Role,
  UUID,
  IsoDateTime,
  UserAssignment,
  Lga,
  Ward,
  Community,
  Login
} from '@chip/contracts';

// Single documented cast. Zod infers `string` for .uuid() and .datetime();
// @chip/contracts brands UUID and IsoDateTime as nominal types
// (string & { __brand: ... }). The cast lives at the schema source, not at
// each assertion, so downstream schemas infer UUID/IsoDateTime naturally and
// the _check assertions below become genuine compatibility checks.
const uuidSchema: z.ZodType<UUID> =
  z.string().uuid() as unknown as z.ZodType<UUID>;

const isoDateTimeSchema: z.ZodType<IsoDateTime> =
  z.string().datetime() as unknown as z.ZodType<IsoDateTime>;

export const roleSchema = z.enum([
  'super_admin',
  'programme_manager',
  'supervisor',
  'chw',
  'viewer'
]);

export const organizationSchema = z.object({
  id: uuidSchema,
  name: z.string().min(1),
  type: z.enum(['ngo', 'government', 'facility', 'other']),
  status: z.enum(['active', 'archived']),
  createdAt: isoDateTimeSchema,
  updatedAt: isoDateTimeSchema
});

export const programmeSchema = z.object({
  id: uuidSchema,
  organizationId: uuidSchema,
  name: z.string().min(1),
  description: z.string().nullable(),
  status: z.enum(['active', 'archived']),
  clinicalProtocolVersion: z.string().min(1),
  createdAt: isoDateTimeSchema,
  updatedAt: isoDateTimeSchema
});

export const userSchema = z.object({
  id: uuidSchema,
  organizationId: uuidSchema,
  email: z.string().email(),
  name: z.string().min(1),
  role: roleSchema,
  status: z.enum(['active', 'invited', 'deactivated']),
  createdAt: isoDateTimeSchema,
  updatedAt: isoDateTimeSchema
});

export const userAssignmentSchema = z.object({
  id: uuidSchema,
  userId: uuidSchema,
  programmeId: uuidSchema,
  communityId: uuidSchema.nullable(),
  createdAt: isoDateTimeSchema
});

export const lgaSchema = z.object({
  id: uuidSchema,
  name: z.string().min(1),
  state: z.string().min(1),
  createdAt: isoDateTimeSchema,
  updatedAt: isoDateTimeSchema
});

export const wardSchema = z.object({
  id: uuidSchema,
  lgaId: uuidSchema,
  name: z.string().min(1),
  createdAt: isoDateTimeSchema,
  updatedAt: isoDateTimeSchema
});

export const communitySchema = z.object({
  id: uuidSchema,
  wardId: uuidSchema,
  name: z.string().min(1),
  population: z.number().int().nonnegative().nullable(),
  createdAt: isoDateTimeSchema,
  updatedAt: isoDateTimeSchema
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

// Type-level compatibility assertions. These now verify that each schema's
// inferred output type is assignable to its contract type. If a schema is
// later edited so its shape no longer matches the contract, typecheck fails.
const _organizationCheck: Organization = {} as z.infer<typeof organizationSchema>;
const _programmeCheck: Programme = {} as z.infer<typeof programmeSchema>;
const _userCheck: User = {} as z.infer<typeof userSchema>;
const _roleCheck: Role = {} as z.infer<typeof roleSchema>;
const _userAssignmentCheck: UserAssignment = {} as z.infer<typeof userAssignmentSchema>;
const _lgaCheck: Lga = {} as z.infer<typeof lgaSchema>;
const _wardCheck: Ward = {} as z.infer<typeof wardSchema>;
const _communityCheck: Community = {} as z.infer<typeof communitySchema>;
const _loginCheck: Login = {} as z.infer<typeof loginSchema>;

void _organizationCheck;
void _programmeCheck;
void _userCheck;
void _roleCheck;
void _userAssignmentCheck;
void _lgaCheck;
void _wardCheck;
void _communityCheck;
<<<<<<< HEAD
void _loginCheck;
=======
void _loginCheck;
>>>>>>> 011b71a97e9024c0067acbcf19dfbee1864c5765
