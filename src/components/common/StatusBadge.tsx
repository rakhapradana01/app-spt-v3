import type { DocumentStatus, DocumentType } from '../../types/dashboard.types';

const STATUS_META: Record<
  DocumentStatus,
  { label: string; className: string }
> = {
  DISETUJUI: {
    label: 'Disetujui',
    className: 'espt-badge espt-badge--approved',
  },
  MENUNGGU_APPROVAL: {
    label: 'Menunggu Approval',
    className: 'espt-badge espt-badge--pending',
  },
  DIVERIFIKASI: {
    label: 'Diverifikasi',
    className: 'espt-badge espt-badge--verified',
  },
  REVISI: {
    label: 'Perlu Revisi',
    className: 'espt-badge espt-badge--revision',
  },
};

export function DocumentStatusBadge({ status }: { status: DocumentStatus }) {
  const meta = STATUS_META[status];
  return <span className={meta.className}>{meta.label}</span>;
}

export function DocumentTypeBadge({ type }: { type: DocumentType }) {
  const isSpt = type === 'SPT';
  return (
    <span
      className={`espt-type-pill ${
        isSpt ? 'espt-type-pill--spt' : 'espt-type-pill--nd'
      }`}
    >
      {isSpt ? 'SPT' : 'Nota Dinas'}
    </span>
  );
}
