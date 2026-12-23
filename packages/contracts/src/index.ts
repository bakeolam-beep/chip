export type UUID = string & { readonly __brand: 'UUID' };

export type IsoDateTime = string & { readonly __brand: 'IsoDateTime' };

export type OrganizationType = 'ngo' | 'government' | 'facility' | 'other';
export type OrganizationStatus = 'active' | 'archived';

export interface Organization {
  id: UUID;
  name: string;
  type: OrganizationType;
  status: OrganizationStatus;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export type ProgrammeStatus = 'active' | 'archived';

export interface Programme {
  id: UUID;
  organizationId: UUID;
  name: string;
  description: string | null;
  status: ProgrammeStatus;
  clinicalProtocolVersion: string;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export type Role =
  | 'super_admin'
  | 'programme_manager'
  | 'supervisor'
  | 'chw'
  | 'viewer';

export type UserStatus = 'active' | 'invited' | 'deactivated';

export interface User {
  id: UUID;
  organizationId: UUID;
  email: string;
  name: string;
  role: Role;
  status: UserStatus;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}