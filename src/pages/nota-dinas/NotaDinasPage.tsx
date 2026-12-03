import { useState } from 'react';
import { NotaDinasTable } from '../../components/nota-dinas/NotaDinasTable';
import { useAuth } from '../../hooks/useAuth';
import { useLayoutSearch } from '../../hooks/useLayoutSearch';
import { useNotaDinasListQuery } from '../../hooks/useNotaDinasQueries';
import { useToast } from '../../hooks/useToast';
import type {
  NotaDinasDto,
  NotaDinasStatus,
  NotaDinasUnit,
} from '../../types/nota-dinas.types';
import { CreateNotaDinasModal } from './notdin-components/create-notdin';
import { DetailNotaDinasModal } from './notdin-components/detail-notdin';
import { NotaDinasHeader } from './notdin-components/header-notdin';
import { NotaDinasSummaryCards } from './notdin-components/summary-notdin';

export function NotaDinasPage() {
  const { user, role } = useAuth();
  const { searchQuery, setSearchQuery } = useLayoutSearch();
  const { showToast } = useToast();

  const [statusFilter, setStatusFilter] = useState<'ALL' | NotaDinasStatus>(
    'ALL',
  );
  const [unitFilter, setUnitFilter] = useState<'ALL' | NotaDinasUnit>('ALL');
  const [selectedItem, setSelectedItem] = useState<NotaDinasDto | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const listQuery = useNotaDinasListQuery({
    role,
    userId: user.id,
    statusFilter,
    unitFilter,
    searchQuery,
  });

  const handleResetFilters = () => {
    setStatusFilter('ALL');
    setUnitFilter('ALL');
    setSearchQuery('');
  };

  return (
    <div className="espt-page">
      <NotaDinasHeader
        role={role}
        onCreateClick={() => setIsCreateModalOpen(true)}
      />

      <NotaDinasSummaryCards
        summary={listQuery.data?.summary}
        isLoading={listQuery.isLoading}
      />

      <NotaDinasTable
        items={listQuery.data?.items ?? []}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        unitFilter={unitFilter}
        onUnitFilterChange={setUnitFilter}
        onInspect={setSelectedItem}
        onApprove={(item) =>
          showToast({
            title: 'Pratinjau Persetujuan Nota Dinas',
            message: `${item.documentNumber} (${item.applicantName}) siap disetujui setelah integrasi NestJS.`,
            variant: 'success',
          })
        }
        onVerify={(item) =>
          showToast({
            title: 'Pratinjau Verifikasi Nota Dinas',
            message: `${item.documentNumber} siap diverifikasi setelah integrasi NestJS.`,
            variant: 'info',
          })
        }
        onResetFilters={handleResetFilters}
        isLoading={listQuery.isLoading}
      />

      <DetailNotaDinasModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />

      <CreateNotaDinasModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  );
}
