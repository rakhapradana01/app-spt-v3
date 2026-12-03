import { UserRole } from '../types/auth.types';
import type { AuthUser } from '../types/auth.types';

export const MOCK_USERS: Record<UserRole, AuthUser> = {
  [UserRole.KEPALA_BADAN]: {
    id: 'usr-kaban-01',
    nip: '19720415 199803 1 004',
    name: 'Drs. Hendra Wijaya, M.Si',
    email: 'hendra.wijaya@bpkad.go.id',
    position: 'Kepala Badan',
    unit: 'Pimpinan BPKAD',
    role: UserRole.KEPALA_BADAN,
    avatarInitials: 'HW',
  },
  [UserRole.ADMIN_BPKAD]: {
    id: 'usr-admin-01',
    nip: '19860921 201001 1 012',
    name: 'Rizky Pratama, S.Kom',
    email: 'rizky.pratama@bpkad.go.id',
    position: 'Admin Sistem eSPT',
    unit: 'Subbag Umum & Kepegawaian',
    role: UserRole.ADMIN_BPKAD,
    avatarInitials: 'RP',
  },
  [UserRole.VERIFIKATOR_KEUANGAN]: {
    id: 'usr-verif-01',
    nip: '19840310 200902 2 007',
    name: 'Siti Nurhaliza, S.E., Ak',
    email: 'siti.nurhaliza@bpkad.go.id',
    position: 'Verifikator Keuangan',
    unit: 'Bidang Perbendaharaan',
    role: UserRole.VERIFIKATOR_KEUANGAN,
    avatarInitials: 'SN',
  },
  [UserRole.PEGAWAI]: {
    id: 'usr-pegawai-01',
    nip: '19921108 201903 1 009',
    name: 'Ahmad Fauzi, S.AP',
    email: 'ahmad.fauzi@bpkad.go.id',
    position: 'Analis Anggaran Pertama',
    unit: 'Bidang Anggaran',
    role: UserRole.PEGAWAI,
    avatarInitials: 'AF',
  },
};

export const DEFAULT_USER_ROLE: UserRole = UserRole.KEPALA_BADAN;
