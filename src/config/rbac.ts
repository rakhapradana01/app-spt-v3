import { Permission, UserRole } from '../types/auth.types';

export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.ADMIN_BPKAD]: 'Admin BPKAD',
  [UserRole.KEPALA_BADAN]: 'Kepala Badan',
  [UserRole.VERIFIKATOR_KEUANGAN]: 'Verifikator Keuangan',
  [UserRole.PEGAWAI]: 'Pegawai Pelaksana',
};

export const ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  [UserRole.ADMIN_BPKAD]:
    'Akses penuh administrasi SPT, verifikasi, anggaran, dan pengaturan sistem.',
  [UserRole.KEPALA_BADAN]:
    'Akses monitoring eksekutif, persetujuan SPT/Nota Dinas, dan realisasi anggaran.',
  [UserRole.VERIFIKATOR_KEUANGAN]:
    'Akses verifikasi dokumen perjalanan dinas dan pemantauan serapan anggaran.',
  [UserRole.PEGAWAI]:
    'Akses terbatas pada pengajuan SPT pribadi, dokumen terkait, dan riwayat aktivitas sendiri.',
};

export const ROLE_PERMISSIONS: Record<UserRole, readonly Permission[]> = {
  [UserRole.ADMIN_BPKAD]: [
    Permission.DASHBOARD_VIEW,
    Permission.SPT_CREATE,
    Permission.SPT_APPROVE,
    Permission.SPT_VERIFY,
    Permission.BUDGET_VIEW,
    Permission.DOCUMENTS_VIEW_ALL,
    Permission.ACTIVITY_VIEW_ALL,
    Permission.SETTINGS_MANAGE,
  ],
  [UserRole.KEPALA_BADAN]: [
    Permission.DASHBOARD_VIEW,
    Permission.SPT_APPROVE,
    Permission.BUDGET_VIEW,
    Permission.DOCUMENTS_VIEW_ALL,
    Permission.ACTIVITY_VIEW_ALL,
  ],
  [UserRole.VERIFIKATOR_KEUANGAN]: [
    Permission.DASHBOARD_VIEW,
    Permission.SPT_VERIFY,
    Permission.BUDGET_VIEW,
    Permission.DOCUMENTS_VIEW_ALL,
    Permission.ACTIVITY_VIEW_ALL,
  ],
  [UserRole.PEGAWAI]: [Permission.DASHBOARD_VIEW, Permission.SPT_CREATE],
};

export function hasPermission(role: UserRole, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role].includes(permission);
}

export function hasAnyPermission(
  role: UserRole,
  permissions: readonly Permission[],
): boolean {
  return permissions.some((permission) => hasPermission(role, permission));
}
