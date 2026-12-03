import { Permission } from '../types/auth.types';
import type { NavMenuItem } from '../types/dashboard.types';

export const SIDEBAR_NAV_ITEMS: NavMenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    iconKey: 'dashboard',
    requiredPermission: Permission.DASHBOARD_VIEW,
  },
  {
    id: 'spt',
    label: 'Surat Perintah Tugas',
    iconKey: 'spt',
    requiredPermission: Permission.DASHBOARD_VIEW,
  },
  {
    id: 'nota-dinas',
    label: 'Nota Dinas',
    iconKey: 'nota-dinas',
    requiredPermission: Permission.DASHBOARD_VIEW,
  },
  {
    id: 'perjalanan',
    label: 'Perjalanan Dinas',
    iconKey: 'perjalanan',
    requiredPermission: Permission.DASHBOARD_VIEW,
  },
  {
    id: 'approval',
    label: 'Persetujuan',
    iconKey: 'approval',
    badgeCount: 19,
    requiredPermission: Permission.SPT_APPROVE,
  },
  {
    id: 'anggaran',
    label: 'Realisasi Anggaran',
    iconKey: 'anggaran',
    requiredPermission: Permission.BUDGET_VIEW,
  },
  {
    id: 'laporan',
    label: 'Laporan & Rekap',
    iconKey: 'laporan',
    requiredPermission: Permission.DOCUMENTS_VIEW_ALL,
  },
  {
    id: 'pengaturan',
    label: 'Pengaturan',
    iconKey: 'pengaturan',
    requiredPermission: Permission.SETTINGS_MANAGE,
  },
  {
    id: 'komponen-ui',
    label: 'Panduan Komponen UI',
    iconKey: 'komponen',
    section: 'REFERENSI',
  },
];
