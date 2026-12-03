import { useQuery } from '@tanstack/react-query';
import { hasPermission } from '../config/rbac';
import { dashboardService } from '../services/dashboard.service';
import { Permission, UserRole } from '../types/auth.types';
import type { ChartPeriod, DocumentType } from '../types/dashboard.types';

export const dashboardKeys = {
  all: ['dashboard'] as const,
  summary: (role: UserRole) => [...dashboardKeys.all, 'summary', role] as const,
  monthlyTrips: (period: ChartPeriod, role: UserRole) =>
    [...dashboardKeys.all, 'monthly-trips', period, role] as const,
  budget: (role: UserRole) => [...dashboardKeys.all, 'budget', role] as const,
  recentDocuments: (
    role: UserRole,
    userId: string,
    filter: 'ALL' | DocumentType,
    search: string,
  ) =>
    [
      ...dashboardKeys.all,
      'recent-documents',
      role,
      userId,
      filter,
      search,
    ] as const,
  activityFeed: (role: UserRole, userId: string, search: string) =>
    [...dashboardKeys.all, 'activity-feed', role, userId, search] as const,
  notifications: (role: UserRole) =>
    [...dashboardKeys.all, 'notifications', role] as const,
};

export function useDashboardSummaryQuery(role: UserRole) {
  return useQuery({
    queryKey: dashboardKeys.summary(role),
    queryFn: () => dashboardService.getKpiSummary(role),
  });
}

export function useMonthlyTripsQuery(period: ChartPeriod, role: UserRole) {
  return useQuery({
    queryKey: dashboardKeys.monthlyTrips(period, role),
    queryFn: () => dashboardService.getMonthlyTrips(period, role),
  });
}

export function useBudgetRealizationQuery(role: UserRole) {
  const canViewBudget = hasPermission(role, Permission.BUDGET_VIEW);

  return useQuery({
    queryKey: dashboardKeys.budget(role),
    queryFn: () => dashboardService.getBudgetRealization(role),
    enabled: canViewBudget,
  });
}

export function useRecentDocumentsQuery(
  role: UserRole,
  userId: string,
  documentFilter: 'ALL' | DocumentType,
  searchQuery: string,
) {
  return useQuery({
    queryKey: dashboardKeys.recentDocuments(
      role,
      userId,
      documentFilter,
      searchQuery,
    ),
    queryFn: () =>
      dashboardService.getRecentDocuments({
        role,
        userId,
        documentFilter,
        searchQuery,
      }),
  });
}

export function useActivityFeedQuery(
  role: UserRole,
  userId: string,
  searchQuery: string,
) {
  return useQuery({
    queryKey: dashboardKeys.activityFeed(role, userId, searchQuery),
    queryFn: () => dashboardService.getActivityFeed(role, userId, searchQuery),
  });
}

export function useNotificationsQuery(role: UserRole) {
  return useQuery({
    queryKey: dashboardKeys.notifications(role),
    queryFn: () => dashboardService.getNotifications(role),
  });
}
