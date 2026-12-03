import { hasPermission } from '../config/rbac';
import { MOCK_NOTA_DINAS_LIST } from '../data/nota-dinas.mock';
import { Permission } from '../types/auth.types';
import type {
  NotaDinasDto,
  NotaDinasQueryParams,
  NotaDinasSummaryDto,
} from '../types/nota-dinas.types';

export interface NotaDinasListResponse {
  items: NotaDinasDto[];
  summary: NotaDinasSummaryDto;
}

/**
 * Service layer Nota Dinas.
 * Siap dihubungkan ke endpoint NestJS (/nota-dinas) melalui apiClient pada tahap integrasi.
 */
export const notaDinasService = {
  async getList(params: NotaDinasQueryParams): Promise<NotaDinasListResponse> {
    // Tahap integrasi NestJS: return (await apiClient.get<NotaDinasListResponse>('/nota-dinas', { params })).data;
    const canViewAll = hasPermission(params.role, Permission.DOCUMENTS_VIEW_ALL);
    const normalizedSearch = params.searchQuery.trim().toLowerCase();

    const scopedItems = MOCK_NOTA_DINAS_LIST.filter(
      (item) => canViewAll || item.ownerId === params.userId,
    );

    const summary: NotaDinasSummaryDto = {
      total: scopedItems.length,
      pendingApproval: scopedItems.filter(
        (item) => item.status === 'MENUNGGU_APPROVAL',
      ).length,
      verified: scopedItems.filter((item) => item.status === 'DIVERIFIKASI')
        .length,
      approved: scopedItems.filter((item) => item.status === 'DISETUJUI').length,
    };

    const filteredItems = scopedItems.filter((item) => {
      if (params.statusFilter !== 'ALL' && item.status !== params.statusFilter) {
        return false;
      }
      if (params.unitFilter !== 'ALL' && item.unit !== params.unitFilter) {
        return false;
      }
      if (normalizedSearch.length > 0) {
        const haystack = [
          item.documentNumber,
          item.subject,
          item.applicantName,
          item.unit,
          item.destination,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(normalizedSearch);
      }
      return true;
    });

    return {
      items: filteredItems,
      summary,
    };
  },
};
