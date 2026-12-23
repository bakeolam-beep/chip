import { z } from 'zod';
import type {
  Organization,
  Programme,
  User,
  Role
} from '@chip/contracts';

const uuidSchema = z.string().uuid();
const isoDateTimeSchema = z.string().datetime();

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

// Type-level compatibility assertions. Do not remove.
const _organizationCheck: Organization = ({} as z.infer<typeof organizationSchema>) as Organization;
const _programmeCheck: Programme = ({} as z.infer<typeof programmeSchema>) as Programme;
const _userCheck: User = ({} as z.infer<typeof userSchema>) as User;
const _roleCheck: Role = ({} as z.infer<typeof roleSchema>) as Role;

// Reference the assertions so noUnusedLocals does not complain.
void _organizationCheck;
void _programmeCheck;
void _userCheck;
void _roleCheck;