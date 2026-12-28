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

export interface UserAssignment {
  id: UUID;
  userId: UUID;
  programmeId: UUID;
  communityId: UUID | null;
  createdAt: IsoDateTime;
}

export interface Lga {
  id: UUID;
  name: string;
  state: string;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export interface Ward {
  id: UUID;
  lgaId: UUID;
  name: string;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export interface Community {
  id: UUID;
  wardId: UUID;
  name: string;
  population: number | null;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
}

export type Login = {
  email: string;
  password: string;
<<<<<<< HEAD
};

export interface LoginResponse {
  accessToken: string;
  user: User;
}

export interface MeResponse {
  sub: string;
  email: string;
  organisationId: UUID;
  role?: string;
}
=======
};
>>>>>>> 011b71a97e9024c0067acbcf19dfbee1864c5765
