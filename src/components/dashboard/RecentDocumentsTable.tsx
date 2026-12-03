import { CheckCircle2, Eye, FileSearch, MapPin, ShieldCheck } from 'lucide-react';
import { formatCurrencyIDR, formatDateID } from '../../lib/formatters';
import { Permission } from '../../types/auth.types';
import type { DocumentType, RecentDocumentDto } from '../../types/dashboard.types';
import { useAuth } from '../../hooks/useAuth';
import { Card } from '../common/Card';
import { DocumentStatusBadge, DocumentTypeBadge } from '../common/StatusBadge';

interface RecentDocumentsTableProps {
  documents: RecentDocumentDto[];
  filter: 'ALL' | DocumentType;
  onFilterChange: (filter: 'ALL' | DocumentType) => void;
  onInspectDocument?: (doc: RecentDocumentDto) => void;
  onQuickApprove?: (doc: RecentDocumentDto) => void;
  onQuickVerify?: (doc: RecentDocumentDto) => void;
  isLoading?: boolean;
}

const FILTER_OPTIONS: Array<{ value: 'ALL' | DocumentType; label: string }> = [
  { value: 'ALL', label: 'Semua' },
  { value: 'SPT', label: 'SPT' },
  { value: 'NOTA_DINAS', label: 'Nota Dinas' },
];

export function RecentDocumentsTable({
  documents,
  filter,
  onFilterChange,
  onInspectDocument,
  onQuickApprove,
  onQuickVerify,
  isLoading = false,
}: RecentDocumentsTableProps) {
  const { can } = useAuth();
  const canApprove = can(Permission.SPT_APPROVE);
  const canVerify = can(Permission.SPT_VERIFY);
  const canViewAll = can(Permission.DOCUMENTS_VIEW_ALL);

  const headerAction = (
    <div className="espt-segmented" role="tablist" aria-label="Filter jenis dokumen">
      {FILTER_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={filter === option.value}
          onClick={() => onFilterChange(option.value)}
          className={`espt-segmented__btn ${
            filter === option.value ? 'espt-segmented__btn--active' : ''
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );

  return (
    <Card
      title="Dokumen Terbaru"
      subtitle={
        canViewAll
          ? 'Daftar pengajuan SPT dan Nota Dinas lintas bidang BPKAD'
          : 'Daftar pengajuan SPT dan Nota Dinas milik Anda'
      }
      headerAction={headerAction}
      className="espt-table-card"
    >
      {isLoading ? (
        <div className="espt-skeleton espt-skeleton--table" />
      ) : documents.length === 0 ? (
        <div className="espt-empty-state">
          <FileSearch size={28} strokeWidth={1.7} />
          <p>Tidak ada dokumen yang sesuai dengan pencarian atau filter.</p>
        </div>
      ) : (
        <div className="espt-table-scroll">
          <table className="espt-table">
            <thead>
              <tr>
                <th>No. Dokumen &amp; Perihal</th>
                <th>Jenis</th>
                <th>Pegawai &amp; Tujuan</th>
                <th>Tanggal</th>
                <th>Estimasi Biaya</th>
                <th>Status</th>
                <th className="espt-table__th-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => {
                const showApproveBtn =
                  canApprove && doc.status === 'MENUNGGU_APPROVAL';
                const showVerifyBtn =
                  !showApproveBtn &&
                  canVerify &&
                  (doc.status === 'MENUNGGU_APPROVAL' || doc.status === 'REVISI');

                return (
                  <tr key={doc.id}>
                    <td>
                      <div className="espt-doc-cell">
                        <span className="espt-doc-cell__number">
                          {doc.documentNumber}
                        </span>
                        <span className="espt-doc-cell__title">{doc.title}</span>
                      </div>
                    </td>
                    <td>
                      <DocumentTypeBadge type={doc.type} />
                    </td>
                    <td>
                      <div className="espt-emp-cell">
                        <span className="espt-emp-cell__name">
                          {doc.employeeName}
                        </span>
                        <span className="espt-emp-cell__dest">
                          <MapPin size={12} />
                          {doc.destination} • {doc.unit}
                        </span>
                      </div>
                    </td>
                    <td className="espt-table__nowrap">
                      {formatDateID(doc.date)}
                    </td>
                    <td className="espt-table__nowrap espt-table__amount">
                      {formatCurrencyIDR(doc.estimatedCost)}
                    </td>
                    <td>
                      <DocumentStatusBadge status={doc.status} />
                    </td>
                    <td className="espt-table__actions">
                      {showApproveBtn && onQuickApprove && (
                        <button
                          type="button"
                          className="espt-row-btn espt-row-btn--gold"
                          onClick={() => onQuickApprove(doc)}
                          title="Setujui dokumen"
                        >
                          <CheckCircle2 size={14} />
                          <span>Setujui</span>
                        </button>
                      )}
                      {showVerifyBtn && onQuickVerify && (
                        <button
                          type="button"
                          className="espt-row-btn espt-row-btn--navy"
                          onClick={() => onQuickVerify(doc)}
                          title="Verifikasi dokumen"
                        >
                          <ShieldCheck size={14} />
                          <span>Verifikasi</span>
                        </button>
                      )}
                      <button
                        type="button"
                        className="espt-row-btn espt-row-btn--ghost"
                        onClick={() => onInspectDocument?.(doc)}
                        title="Lihat detail dokumen"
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
      )}
    </Card>
  );
}
