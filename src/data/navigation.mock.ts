import { Permission } from '../types/auth.types';
import type { NavMenuItem } from '../types/dashboard.types';

export const SIDEBAR_NAV_ITEMS: NavMenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/',
    iconKey: 'dashboard',
    requiredPermission: Permission.DASHBOARD_VIEW,
  },
  {
    id: 'nota-dinas',
    label: 'Nota Dinas',
    path: '/nota-dinas',
    iconKey: 'nota-dinas',
    requiredPermission: Permission.DASHBOARD_VIEW,
  },
  {
    id: 'spt',
    label: 'Surat Perintah Tugas',
    path: '/spt',
    iconKey: 'spt',
    requiredPermission: Permission.DASHBOARD_VIEW,
  },
  {
    id: 'perjalanan',
    label: 'Perjalanan Dinas',
    path: '/perjalanan-dinas',
    iconKey: 'perjalanan',
    requiredPermission: Permission.DASHBOARD_VIEW,
  },
  {
    id: 'approval',
    label: 'Persetujuan',
    path: '/persetujuan',
    iconKey: 'approval',
    badgeCount: 19,
    requiredPermission: Permission.SPT_APPROVE,
  },
  {
    id: 'anggaran',
    label: 'Realisasi Anggaran',
    path: '/realisasi-anggaran',
    iconKey: 'anggaran',
    requiredPermission: Permission.BUDGET_VIEW,
  },
  {
    id: 'laporan',
    label: 'Laporan & Rekap',
    path: '/laporan',
    iconKey: 'laporan',
    requiredPermission: Permission.DOCUMENTS_VIEW_ALL,
  },
  {
    id: 'pengaturan',
    label: 'Pengaturan',
    path: '/pengaturan',
    iconKey: 'pengaturan',
    requiredPermission: Permission.SETTINGS_MANAGE,
  },
  {
    id: 'komponen-ui',
    label: 'Panduan Komponen UI',
    path: '/komponen-ui',
    iconKey: 'komponen',
    section: 'REFERENSI',
  },
];
