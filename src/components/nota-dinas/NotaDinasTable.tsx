import { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Filter,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { NOTA_DINAS_UNITS } from '../../data/nota-dinas.mock';
import { useAuth } from '../../hooks/useAuth';
import { formatCurrencyIDR, formatDateID } from '../../lib/formatters';
import { Permission } from '../../types/auth.types';
import type {
  NotaDinasDto,
  NotaDinasStatus,
  NotaDinasUnit,
} from '../../types/nota-dinas.types';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { EmptyState } from '../common/EmptyState';
import { DocumentStatusBadge } from '../common/StatusBadge';
import { Tabs } from '../common/Tabs';

interface NotaDinasTableProps {
  items: NotaDinasDto[];
  statusFilter: 'ALL' | NotaDinasStatus;
  onStatusFilterChange: (status: 'ALL' | NotaDinasStatus) => void;
  unitFilter: 'ALL' | NotaDinasUnit;
  onUnitFilterChange: (unit: 'ALL' | NotaDinasUnit) => void;
  onInspect: (item: NotaDinasDto) => void;
  onApprove?: (item: NotaDinasDto) => void;
  onVerify?: (item: NotaDinasDto) => void;
  onResetFilters: () => void;
  isLoading?: boolean;
}

const STATUS_TABS: Array<{ value: 'ALL' | NotaDinasStatus; label: string }> = [
  { value: 'ALL', label: 'Semua' },
  { value: 'MENUNGGU_APPROVAL', label: 'Menunggu' },
  { value: 'DIVERIFIKASI', label: 'Diverifikasi' },
  { value: 'DISETUJUI', label: 'Disetujui' },
  { value: 'REVISI', label: 'Revisi' },
];

const PAGE_SIZE = 5;

export function NotaDinasTable({
  items,
  statusFilter,
  onStatusFilterChange,
  unitFilter,
  onUnitFilterChange,
  onInspect,
  onApprove,
  onVerify,
  onResetFilters,
  isLoading = false,
}: NotaDinasTableProps) {
  const { can } = useAuth();
  const canApprove = can(Permission.SPT_APPROVE);
  const canVerify = can(Permission.SPT_VERIFY);
  const canViewAll = can(Permission.DOCUMENTS_VIEW_ALL);

  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const pagedItems = items.slice(startIndex, startIndex + PAGE_SIZE);

  const handleStatusChange = (nextStatus: 'ALL' | NotaDinasStatus) => {
    setPage(1);
    onStatusFilterChange(nextStatus);
  };

  const handleUnitChange = (nextUnit: 'ALL' | NotaDinasUnit) => {
    setPage(1);
    onUnitFilterChange(nextUnit);
  };

  return (
    <Card
      title="Daftar Nota Dinas Perjalanan"
      subtitle={
        canViewAll
          ? 'Seluruh pengajuan Nota Dinas lintas bidang BPKAD'
          : 'Daftar Nota Dinas perjalanan dinas milik Anda'
      }
      headerAction={
        <div className="espt-table-toolbar">
          <label className="espt-select-wrap">
            <Filter size={14} className="espt-select-wrap__icon" />
            <select
              className="espt-select"
              value={unitFilter}
              onChange={(event) =>
                handleUnitChange(event.target.value as 'ALL' | NotaDinasUnit)
              }
              aria-label="Filter bidang pengusul Nota Dinas"
            >
              <option value="ALL">Semua Bidang</option>
              {NOTA_DINAS_UNITS.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </label>
        </div>
      }
    >
      <div className="espt-nd-tabs-bar">
        <Tabs
          options={STATUS_TABS}
          value={statusFilter}
          onChange={handleStatusChange}
          ariaLabel="Filter status Nota Dinas"
        />
      </div>

      {isLoading ? (
        <div className="espt-skeleton espt-skeleton--table" />
      ) : items.length === 0 ? (
        <EmptyState
          title="Data Nota Dinas Tidak Ditemukan"
          description="Tidak ada Nota Dinas yang sesuai dengan filter status, bidang, atau kata kunci pencarian."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setPage(1);
                onResetFilters();
              }}
            >
              Reset Filter
            </Button>
          }
        />
      ) : (
        <>
          <div className="espt-table-scroll">
            <table className="espt-table">
              <thead>
                <tr>
                  <th>No. Nota Dinas &amp; Perihal</th>
                  <th>Pemohon &amp; Bidang</th>
                  <th>Tujuan &amp; Jadwal</th>
                  <th>Peserta</th>
                  <th>Estimasi Biaya</th>
                  <th>Status</th>
                  <th className="espt-table__th-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {pagedItems.map((item) => {
                  const showApprove =
                    canApprove && item.status === 'MENUNGGU_APPROVAL';
                  const showVerify =
                    !showApprove &&
                    canVerify &&
                    (item.status === 'MENUNGGU_APPROVAL' ||
                      item.status === 'REVISI');

                  return (
                    <tr key={item.id}>
                      <td>
                        <div className="espt-doc-cell">
                          <span className="espt-doc-cell__number">
                            {item.documentNumber}
                          </span>
                          <span className="espt-doc-cell__title">
                            {item.subject}
                          </span>
                          {item.linkedSptNumber && (
                            <span className="espt-doc-cell__spt">
                              SPT Terbit: {item.linkedSptNumber}
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="espt-emp-cell">
                          <span className="espt-emp-cell__name">
                            {item.applicantName}
                          </span>
                          <span className="espt-emp-cell__dest">
                            {item.unit}
                          </span>
                        </div>
                      </td>
                      <td>
                        <div className="espt-emp-cell">
                          <span className="espt-emp-cell__name">
                            <MapPin
                              size={12}
                              style={{ display: 'inline', marginRight: 4 }}
                            />
                            {item.destination}
                          </span>
                          <span className="espt-emp-cell__dest">
                            {formatDateID(item.departureDate)} –{' '}
                            {formatDateID(item.returnDate)}
                          </span>
                        </div>
                      </td>
                      <td className="espt-table__nowrap">
                        <span className="espt-participant-pill">
                          <Users size={12} />
                          <span>{item.participantCount} org</span>
                        </span>
                      </td>
                      <td className="espt-table__nowrap espt-table__amount">
                        {formatCurrencyIDR(item.estimatedCost)}
                      </td>
                      <td>
                        <DocumentStatusBadge status={item.status} />
                      </td>
                      <td className="espt-table__actions">
                        {showApprove && onApprove && (
                          <button
                            type="button"
                            className="espt-row-btn espt-row-btn--gold"
                            onClick={() => onApprove(item)}
                          >
                            <CheckCircle2 size={14} />
                            <span>Setujui</span>
                          </button>
                        )}
                        {showVerify && onVerify && (
                          <button
                            type="button"
                            className="espt-row-btn espt-row-btn--navy"
                            onClick={() => onVerify(item)}
                          >
                            <ShieldCheck size={14} />
                            <span>Verifikasi</span>
                          </button>
                        )}
                        <button
                          type="button"
                          className="espt-row-btn espt-row-btn--ghost"
                          onClick={() => onInspect(item)}
                        >
                          <Eye size={14} />
                          <span>Detail</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="espt-table-footer">
            <span className="espt-table-footer__info">
              Menampilkan {startIndex + 1}–
              {Math.min(startIndex + PAGE_SIZE, items.length)} dari{' '}
              {items.length} Nota Dinas
            </span>

            <div className="espt-pagination">
              <Button
                variant="outline"
                size="sm"
                disabled={safePage <= 1}
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                leftIcon={<ChevronLeft size={14} />}
              >
                Sebelumnya
              </Button>
              <span className="espt-pagination__page">
                Hal {safePage} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={safePage >= totalPages}
                onClick={() =>
                  setPage((prev) => Math.min(totalPages, prev + 1))
                }
                rightIcon={<ChevronRight size={14} />}
              >
                Berikutnya
              </Button>
            </div>
          </div>
        </>
      )}
    </Card>
  );
}
