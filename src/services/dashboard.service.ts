import { hasPermission } from '../config/rbac';
import {
  MOCK_ACTIVITY_FEED,
  MOCK_BUDGET_REALIZATION,
  MOCK_KPI_BY_ROLE,
  MOCK_MONTHLY_TRIPS,
  MOCK_NOTIFICATIONS,
  MOCK_RECENT_DOCUMENTS,
} from '../data/dashboard.mock';
import { Permission, UserRole } from '../types/auth.types';
import type {
  ActivityFeedItemDto,
  BudgetRealizationDto,
  ChartPeriod,
  DashboardQueryParams,
  KpiSummaryDto,
  MonthlyTripStatDto,
  NotificationItemDto,
  RecentDocumentDto,
} from '../types/dashboard.types';

/**
 * Service layer Dashboard eSPT.
 * Setiap fungsi mengembalikan Promise agar siap diganti dengan pemanggilan `apiClient`
 * ke endpoint NestJS (tanpa mengubah komponen UI maupun hook TanStack Query).
 */
export const dashboardService = {
  async getKpiSummary(role: UserRole): Promise<KpiSummaryDto> {
    // Tahap integrasi NestJS: return (await apiClient.get<KpiSummaryDto>('/dashboard/summary')).data;
    return MOCK_KPI_BY_ROLE[role];
  },

  async getMonthlyTrips(
    period: ChartPeriod,
    role: UserRole,
  ): Promise<MonthlyTripStatDto[]> {
    // Tahap integrasi NestJS: return (await apiClient.get<MonthlyTripStatDto[]>('/dashboard/monthly-trips', { params: { period } })).data;
    const baseStats = MOCK_MONTHLY_TRIPS[period];
    if (role === UserRole.PEGAWAI) {
      return baseStats.map((item) => ({
        month: item.month,
        sptCount: Math.max(1, Math.round(item.sptCount * 0.06)),
        employeeCount: Math.max(1, Math.round(item.employeeCount * 0.05)),
        notaDinasCount: Math.max(1, Math.round(item.notaDinasCount * 0.06)),
      }));
    }
    return baseStats;
  },

  async getBudgetRealization(
    role: UserRole,
  ): Promise<BudgetRealizationDto | null> {
    if (!hasPermission(role, Permission.BUDGET_VIEW)) {
      return null;
    }
    // Tahap integrasi NestJS: return (await apiClient.get<BudgetRealizationDto>('/dashboard/budget-realization')).data;
    return MOCK_BUDGET_REALIZATION;
  },

  async getRecentDocuments(
    params: Pick<
      DashboardQueryParams,
      'role' | 'userId' | 'documentFilter' | 'searchQuery'
    >,
  ): Promise<RecentDocumentDto[]> {
    // Tahap integrasi NestJS: return (await apiClient.get<RecentDocumentDto[]>('/dashboard/recent-documents', { params })).data;
    const canViewAll = hasPermission(params.role, Permission.DOCUMENTS_VIEW_ALL);
    const normalizedSearch = (params.searchQuery ?? '').trim().toLowerCase();

    return MOCK_RECENT_DOCUMENTS.filter((doc) => {
      if (!canViewAll && doc.ownerId !== params.userId) {
        return false;
      }
      if (
        params.documentFilter &&
        params.documentFilter !== 'ALL' &&
        doc.type !== params.documentFilter
      ) {
        return false;
      }
      if (normalizedSearch.length > 0) {
        const haystack = [
          doc.documentNumber,
          doc.title,
          doc.employeeName,
          doc.destination,
          doc.unit,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(normalizedSearch);
      }
      return true;
    });
  },

  async getActivityFeed(
    role: UserRole,
    userId: string,
    searchQuery = '',
  ): Promise<ActivityFeedItemDto[]> {
    // Tahap integrasi NestJS: return (await apiClient.get<ActivityFeedItemDto[]>('/dashboard/activity-feed')).data;
    const canViewAll = hasPermission(role, Permission.ACTIVITY_VIEW_ALL);
    const normalizedSearch = searchQuery.trim().toLowerCase();

    return MOCK_ACTIVITY_FEED.filter((item) => {
      if (!canViewAll && item.actorId !== userId) {
        return false;
      }
      if (normalizedSearch.length > 0) {
        const haystack = [
          item.actorName,
          item.action,
          item.targetDocument,
          item.actorIdentity,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(normalizedSearch);
      }
      return true;
    });
  },

  async getNotifications(role: UserRole): Promise<NotificationItemDto[]> {
    // Tahap integrasi NestJS: return (await apiClient.get<NotificationItemDto[]>('/notifications')).data;
    return MOCK_NOTIFICATIONS.filter(
      (item) => !item.allowedRoles || item.allowedRoles.includes(role),
    );
  },
};
