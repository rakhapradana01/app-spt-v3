export const UserRole = {
  ADMIN_BPKAD: 'ADMIN_BPKAD',
  KEPALA_BADAN: 'KEPALA_BADAN',
  VERIFIKATOR_KEUANGAN: 'VERIFIKATOR_KEUANGAN',
  PEGAWAI: 'PEGAWAI',
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const Permission = {
  DASHBOARD_VIEW: 'dashboard:view',
  SPT_CREATE: 'spt:create',
  SPT_APPROVE: 'spt:approve',
  SPT_VERIFY: 'spt:verify',
  BUDGET_VIEW: 'budget:view',
  DOCUMENTS_VIEW_ALL: 'documents:view_all',
  ACTIVITY_VIEW_ALL: 'activity:view_all',
  SETTINGS_MANAGE: 'settings:manage',
} as const;

export type Permission = (typeof Permission)[keyof typeof Permission];

export interface AuthUser {
  id: string;
  nip: string;
  name: string;
  email: string;
  position: string;
  unit: string;
  role: UserRole;
  avatarInitials: string;
}
