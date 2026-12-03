import { useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  Plus,
  Users,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Alert } from '../components/common/Alert';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { RoleGuard } from '../components/common/RoleGuard';
import {
  DocumentStatusBadge,
  DocumentTypeBadge,
} from '../components/common/StatusBadge';
import { ActivityFeed } from '../components/dashboard/ActivityFeed';
import { BudgetRealizationCard } from '../components/dashboard/BudgetRealizationCard';
import { MonthlyTripChart } from '../components/dashboard/MonthlyTripChart';
import { RecentDocumentsTable } from '../components/dashboard/RecentDocumentsTable';
import { StatCard } from '../components/dashboard/StatCard';
import { ROLE_LABELS } from '../config/rbac';
import { useAuth } from '../hooks/useAuth';
import {
  useActivityFeedQuery,
  useBudgetRealizationQuery,
  useDashboardSummaryQuery,
  useMonthlyTripsQuery,
  useRecentDocumentsQuery,
} from '../hooks/useDashboardQueries';
import { useLayoutSearch } from '../hooks/useLayoutSearch';
import { useToast } from '../hooks/useToast';
import { formatCurrencyIDR, formatDateID, formatNumberID } from '../lib/formatters';
import { Permission, UserRole } from '../types/auth.types';
import type {
  ChartPeriod,
  DocumentType,
  RecentDocumentDto,
} from '../types/dashboard.types';

export function DashboardPage() {
  const { user, role } = useAuth();
  const { showToast } = useToast();
  const { searchQuery } = useLayoutSearch();
  const navigate = useNavigate();

  const [chartPeriod, setChartPeriod] = useState<ChartPeriod>('SEMESTER_1');
  const [documentFilter, setDocumentFilter] = useState<'ALL' | DocumentType>('ALL');
  const [selectedDocument, setSelectedDocument] =
    useState<RecentDocumentDto | null>(null);
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  const summaryQuery = useDashboardSummaryQuery(role);
  const monthlyTripsQuery = useMonthlyTripsQuery(chartPeriod, role);
  const budgetQuery = useBudgetRealizationQuery(role);
  const documentsQuery = useRecentDocumentsQuery(
    role,
    user.id,
    documentFilter,
    searchQuery,
  );
  const activityQuery = useActivityFeedQuery(role, user.id, searchQuery);

  const summary = summaryQuery.data;
  const isEmployeeRole = role === UserRole.PEGAWAI;

  return (
    <div className="espt-page">
      <div className="espt-page-header">
        <div>
          <div className="espt-page-header__title-row">
            <h1 className="espt-page-header__title">Dashboard eSPT</h1>
            <span className="espt-role-pill">{ROLE_LABELS[role]}</span>
          </div>
          <p className="espt-page-header__subtitle">
            Alur administrasi: Pengajuan Nota Dinas → Verifikasi &amp; Approval →
            Penerbitan SPT — BPKAD
          </p>
        </div>

        <div className="espt-page-header__actions">
          <RoleGuard permission={Permission.SPT_APPROVE}>
            <Button
              variant="navy"
              leftIcon={<CheckCircle2 size={16} />}
              onClick={() => {
                setFeedbackNotice(
                  `Terdapat ${summary?.pendingApprovals ?? 0} pengajuan Nota Dinas & draf SPT menunggu persetujuan Anda.`,
                );
                navigate('/persetujuan');
              }}
            >
              Antrean Approval ({summary?.pendingApprovals ?? 0})
            </Button>
          </RoleGuard>

          <RoleGuard permission={Permission.SPT_CREATE}>
            <Button
              variant="gold"
              leftIcon={<Plus size={16} />}
              onClick={() => navigate('/nota-dinas')}
            >
              Ajukan Nota Dinas
            </Button>
          </RoleGuard>
        </div>
      </div>

      {feedbackNotice && (
        <Alert variant="warning" onDismiss={() => setFeedbackNotice(null)}>
          {feedbackNotice}
        </Alert>
      )}

      {/* 4 Ringkasan KPI Utama */}
      <section className="espt-kpi-grid" aria-label="Ringkasan Statistik eSPT">
        <StatCard
          title={isEmployeeRole ? 'Nota Dinas Saya' : 'Total Nota Dinas'}
          value={summary ? formatNumberID(summary.totalNotaDinas) : '—'}
          subtitle={summary?.notaDinasTrend ?? 'Memuat data...'}
          icon={ClipboardList}
          accent="gold"
          isLoading={summaryQuery.isLoading}
        />
        <StatCard
          title={isEmployeeRole ? 'Total SPT Saya' : 'Total SPT'}
          value={summary ? formatNumberID(summary.totalSpt) : '—'}
          subtitle={summary?.totalSptTrend ?? 'Memuat data...'}
          icon={FileText}
          accent="navy"
          isLoading={summaryQuery.isLoading}
        />
        <StatCard
          title={
            isEmployeeRole
              ? 'Status Perjalanan Dinas'
              : 'Pegawai Perjalanan Dinas'
          }
          value={summary ? formatNumberID(summary.travelingEmployees) : '—'}
          subtitle={
            summary
              ? `${summary.activeTripsNow} sedang bertugas aktif`
              : 'Memuat data...'
          }
          icon={Users}
          accent="gold"
          isLoading={summaryQuery.isLoading}
        />
        <StatCard
          title="Menunggu Approval"
          value={summary ? formatNumberID(summary.pendingApprovals) : '—'}
          subtitle={
            summary
              ? `${summary.urgentApprovals} prioritas segera`
              : 'Memuat data...'
          }
          icon={Clock}
          accent="amber"
          isLoading={summaryQuery.isLoading}
        />
      </section>

      {/* Grid Utama: Kiri (Grafik + Anggaran + Tabel Dokumen), Kanan (Activity Feed) */}
      <div className="espt-workspace-grid">
        <div className="espt-workspace-grid__primary">
          <div className="espt-analytics-row">
            <MonthlyTripChart
              data={monthlyTripsQuery.data ?? []}
              period={chartPeriod}
              onPeriodChange={setChartPeriod}
              isLoading={monthlyTripsQuery.isLoading}
              subtitle={
                isEmployeeRole
                  ? 'Frekuensi perjalanan dinas pribadi per bulan'
                  : 'Perbandingan jumlah SPT dan pegawai yang melakukan perjalanan dinas'
              }
            />

            <RoleGuard
              permission={Permission.BUDGET_VIEW}
              fallback={<BudgetRealizationCard data={null} isRestricted />}
            >
              <BudgetRealizationCard
                data={budgetQuery.data}
                isLoading={budgetQuery.isLoading}
              />
            </RoleGuard>
          </div>

          <RecentDocumentsTable
            documents={documentsQuery.data ?? []}
            filter={documentFilter}
            onFilterChange={setDocumentFilter}
            isLoading={documentsQuery.isLoading}
            onInspectDocument={(doc) => setSelectedDocument(doc)}
            onQuickApprove={(doc) =>
              showToast({
                title: 'Pratinjau Persetujuan',
                message: `${doc.documentNumber} (${doc.employeeName}) siap disetujui setelah integrasi NestJS.`,
                variant: 'success',
              })
            }
            onQuickVerify={(doc) =>
              showToast({
                title: 'Pratinjau Verifikasi',
                message: `${doc.documentNumber} siap diverifikasi setelah integrasi NestJS.`,
                variant: 'info',
              })
            }
          />
        </div>

        <aside className="espt-workspace-grid__aside">
          <ActivityFeed
            items={activityQuery.data ?? []}
            isLoading={activityQuery.isLoading}
          />
        </aside>
      </div>

      <Modal
        isOpen={Boolean(selectedDocument)}
        onClose={() => setSelectedDocument(null)}
        title={selectedDocument?.documentNumber ?? ''}
        headerBadge={
          selectedDocument && (
            <>
              <DocumentTypeBadge type={selectedDocument.type} />
              <DocumentStatusBadge status={selectedDocument.status} />
            </>
          )
        }
        footer={
          <Button variant="outline" onClick={() => setSelectedDocument(null)}>
            Tutup
          </Button>
        }
      >
        {selectedDocument && (
          <>
            <p className="espt-modal__subject">{selectedDocument.title}</p>
            <dl className="espt-detail-list">
              <div>
                <dt>Pegawai Pelaksana</dt>
                <dd>{selectedDocument.employeeName}</dd>
              </div>
              <div>
                <dt>NIP</dt>
                <dd>{selectedDocument.employeeNip}</dd>
              </div>
              <div>
                <dt>Bidang / Unit</dt>
                <dd>{selectedDocument.unit}</dd>
              </div>
              <div>
                <dt>Tujuan</dt>
                <dd>{selectedDocument.destination}</dd>
              </div>
              <div>
                <dt>Tanggal Dokumen</dt>
                <dd>{formatDateID(selectedDocument.date)}</dd>
              </div>
              <div>
                <dt>Estimasi Biaya</dt>
                <dd>{formatCurrencyIDR(selectedDocument.estimatedCost)}</dd>
              </div>
            </dl>
          </>
        )}
      </Modal>
    </div>
  );
}
