import { CheckCircle2, ClipboardList, Clock, FileCheck2 } from 'lucide-react';
import { StatCard } from '../../../components/dashboard/StatCard';
import { formatNumberID } from '../../../lib/formatters';
import type { NotaDinasSummaryDto } from '../../../types/nota-dinas.types';

interface NotaDinasSummaryCardsProps {
  summary: NotaDinasSummaryDto | undefined;
  isLoading: boolean;
}

export function NotaDinasSummaryCards({
  summary,
  isLoading,
}: NotaDinasSummaryCardsProps) {
  return (
    <section
      className="espt-kpi-grid"
      aria-label="Ringkasan Statistik Nota Dinas"
    >
      <StatCard
        title="Total Nota Dinas"
        value={summary ? formatNumberID(summary.total) : '—'}
        subtitle="Dokumen tercatat sesuai cakupan role"
        icon={ClipboardList}
        accent="gold"
        isLoading={isLoading}
      />
      <StatCard
        title="Menunggu Approval"
        value={summary ? formatNumberID(summary.pendingApproval) : '—'}
        subtitle="Perlu persetujuan pimpinan"
        icon={Clock}
        accent="amber"
        isLoading={isLoading}
      />
      <StatCard
        title="Sudah Diverifikasi"
        value={summary ? formatNumberID(summary.verified) : '—'}
        subtitle="Lolos telaah Bidang Perbendaharaan"
        icon={FileCheck2}
        accent="navy"
        isLoading={isLoading}
      />
      <StatCard
        title="Disetujui"
        value={summary ? formatNumberID(summary.approved) : '—'}
        subtitle="Siap / telah terbit SPT induk"
        icon={CheckCircle2}
        accent="gold"
        isLoading={isLoading}
      />
    </section>
  );
}
