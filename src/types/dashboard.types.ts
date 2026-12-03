import type { Permission, UserRole } from './auth.types';

export type DocumentType = 'SPT' | 'NOTA_DINAS';

export type DocumentStatus =
  | 'DISETUJUI'
  | 'MENUNGGU_APPROVAL'
  | 'DIVERIFIKASI'
  | 'REVISI';

export type ChartPeriod = 'SEMESTER_1' | 'SEMESTER_2' | 'TAHUNAN';

export interface KpiSummaryDto {
  totalSpt: number;
  totalSptTrend: string;
  travelingEmployees: number;
  activeTripsNow: number;
  totalNotaDinas: number;
  notaDinasTrend: string;
  pendingApprovals: number;
  urgentApprovals: number;
}

export interface MonthlyTripStatDto {
  month: string;
  sptCount: number;
  employeeCount: number;
  notaDinasCount: number;
}

export interface BudgetBreakdownItemDto {
  id: string;
  category: string;
  allocated: number;
  realized: number;
}

export interface BudgetRealizationDto {
  fiscalYear: number;
  totalBudget: number;
  realizedBudget: number;
  remainingBudget: number;
  realizationPercentage: number;
  lastUpdated: string;
  breakdown: BudgetBreakdownItemDto[];
}

export interface RecentDocumentDto {
  id: string;
  documentNumber: string;
  type: DocumentType;
  title: string;
  employeeName: string;
  employeeNip: string;
  unit: string;
  destination: string;
  date: string;
  estimatedCost: number;
  status: DocumentStatus;
  ownerId: string;
}

export interface ActivityFeedItemDto {
  id: string;
  actorName: string;
  actorIdentity: string;
  action: string;
  targetDocument: string;
  timestampLabel: string;
  category: 'SUBMISSION' | 'APPROVAL' | 'VERIFICATION' | 'REVISION';
  actorId: string;
}

export interface NotificationItemDto {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
  unread: boolean;
  allowedRoles?: UserRole[];
}

export interface NavMenuItem {
  id: string;
  label: string;
  path: string;
  iconKey:
    | 'dashboard'
    | 'spt'
    | 'nota-dinas'
    | 'perjalanan'
    | 'approval'
    | 'anggaran'
    | 'laporan'
    | 'pengaturan'
    | 'komponen';
  badgeCount?: number;
  requiredPermission?: Permission;
  section?: 'UTAMA' | 'REFERENSI';
}

export interface DashboardQueryParams {
  role: UserRole;
  userId: string;
  period: ChartPeriod;
  documentFilter?: 'ALL' | DocumentType;
  searchQuery?: string;
}
