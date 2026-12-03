import { useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  FileCheck2,
  MapPin,
  Plus,
  Send,
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import {
  SelectField,
  TextInputField,
  TextareaField,
} from '../../components/common/FormField';
import { Modal } from '../../components/common/Modal';
import { RoleGuard } from '../../components/common/RoleGuard';
import {
  DocumentStatusBadge,
  DocumentTypeBadge,
} from '../../components/common/StatusBadge';
import { StatCard } from '../../components/dashboard/StatCard';
import { NotaDinasTable } from '../../components/nota-dinas/NotaDinasTable';
import { ROLE_LABELS } from '../../config/rbac';
import { NOTA_DINAS_UNITS } from '../../data/nota-dinas.mock';
import { useAuth } from '../../hooks/useAuth';
import { useLayoutSearch } from '../../hooks/useLayoutSearch';
import { useNotaDinasListQuery } from '../../hooks/useNotaDinasQueries';
import { useToast } from '../../hooks/useToast';
import {
  formatCurrencyIDR,
  formatDateID,
  formatNumberID,
} from '../../lib/formatters';
import { Permission } from '../../types/auth.types';
import type {
  NotaDinasDto,
  NotaDinasStatus,
  NotaDinasUnit,
} from '../../types/nota-dinas.types';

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

  // State form pengajuan Nota Dinas (pratinjau UI sebelum integrasi NestJS)
  const [draftSubject, setDraftSubject] = useState('');
  const [draftUnit, setDraftUnit] = useState<NotaDinasUnit>('Bidang Anggaran');
  const [draftDestination, setDraftDestination] = useState('');
  const [draftNotes, setDraftNotes] = useState('');
  const [subjectError, setSubjectError] = useState<string | undefined>(
    undefined,
  );
  const [destinationError, setDestinationError] = useState<string | undefined>(
    undefined,
  );

  const listQuery = useNotaDinasListQuery({
    role,
    userId: user.id,
    statusFilter,
    unitFilter,
    searchQuery,
  });

  const summary = listQuery.data?.summary;
  const items = listQuery.data?.items ?? [];

  const handleResetFilters = () => {
    setStatusFilter('ALL');
    setUnitFilter('ALL');
    setSearchQuery('');
  };

  const handleSubmitDraft = () => {
    let hasError = false;
    if (!draftSubject.trim()) {
      setSubjectError('Perihal Nota Dinas wajib diisi.');
      hasError = true;
    } else {
      setSubjectError(undefined);
    }

    if (!draftDestination.trim()) {
      setDestinationError('Kota tujuan wajib diisi.');
      hasError = true;
    } else {
      setDestinationError(undefined);
    }

    if (hasError) {
      showToast({
        title: 'Data Belum Lengkap',
        message: 'Lengkapi kolom wajib sebelum menyimpan Nota Dinas.',
        variant: 'error',
      });
      return;
    }

    setIsCreateModalOpen(false);
    setDraftSubject('');
    setDraftDestination('');
    setDraftNotes('');
    showToast({
      title: 'Pratinjau Nota Dinas Tersimpan',
      message: `Pengajuan untuk ${draftUnit} ke ${draftDestination} siap dikirim setelah integrasi endpoint NestJS.`,
      variant: 'success',
    });
  };

  return (
    <div className="espt-page">
      <div className="espt-page-header">
        <div>
          <div className="espt-page-header__title-row">
            <h1 className="espt-page-header__title">Nota Dinas</h1>
            <span className="espt-role-pill">{ROLE_LABELS[role]}</span>
          </div>
          <p className="espt-page-header__subtitle">
            Tahap pengajuan awal perjalanan dinas sebelum penerbitan Surat
            Perintah Tugas (SPT) — BPKAD
          </p>
        </div>

        <div className="espt-page-header__actions">
          <RoleGuard permission={Permission.SPT_CREATE}>
            <Button
              variant="gold"
              leftIcon={<Plus size={16} />}
              onClick={() => setIsCreateModalOpen(true)}
            >
              Buat Nota Dinas
            </Button>
          </RoleGuard>
        </div>
      </div>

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
          isLoading={listQuery.isLoading}
        />
        <StatCard
          title="Menunggu Approval"
          value={summary ? formatNumberID(summary.pendingApproval) : '—'}
          subtitle="Perlu persetujuan pimpinan"
          icon={Clock}
          accent="amber"
          isLoading={listQuery.isLoading}
        />
        <StatCard
          title="Sudah Diverifikasi"
          value={summary ? formatNumberID(summary.verified) : '—'}
          subtitle="Lolos telaah Bidang Perbendaharaan"
          icon={FileCheck2}
          accent="navy"
          isLoading={listQuery.isLoading}
        />
        <StatCard
          title="Disetujui"
          value={summary ? formatNumberID(summary.approved) : '—'}
          subtitle="Siap / telah terbit SPT induk"
          icon={CheckCircle2}
          accent="gold"
          isLoading={listQuery.isLoading}
        />
      </section>

      <NotaDinasTable
        items={items}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        unitFilter={unitFilter}
        onUnitFilterChange={setUnitFilter}
        onInspect={(item) => setSelectedItem(item)}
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

      {/* Modal Detail Nota Dinas */}
      <Modal
        isOpen={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.documentNumber ?? ''}
        headerBadge={
          selectedItem && (
            <>
              <DocumentTypeBadge type="NOTA_DINAS" />
              <DocumentStatusBadge status={selectedItem.status} />
            </>
          )
        }
        footer={
          <Button variant="outline" onClick={() => setSelectedItem(null)}>
            Tutup
          </Button>
        }
      >
        {selectedItem && (
          <>
            <p className="espt-modal__subject">{selectedItem.subject}</p>
            <dl className="espt-detail-list">
              <div>
                <dt>Pemohon</dt>
                <dd>{selectedItem.applicantName}</dd>
              </div>
              <div>
                <dt>NIP</dt>
                <dd>{selectedItem.applicantNip}</dd>
              </div>
              <div>
                <dt>Bidang Pengusul</dt>
                <dd>{selectedItem.unit}</dd>
              </div>
              <div>
                <dt>Tujuan</dt>
                <dd>{selectedItem.destination}</dd>
              </div>
              <div>
                <dt>Jadwal Dinas</dt>
                <dd>
                  {formatDateID(selectedItem.departureDate)} –{' '}
                  {formatDateID(selectedItem.returnDate)}
                </dd>
              </div>
              <div>
                <dt>Peserta &amp; Estimasi</dt>
                <dd>
                  {selectedItem.participantCount} org •{' '}
                  {formatCurrencyIDR(selectedItem.estimatedCost)}
                </dd>
              </div>
              <div>
                <dt>Status Penerbitan SPT</dt>
                <dd>
                  {selectedItem.linkedSptNumber
                    ? selectedItem.linkedSptNumber
                    : 'Belum terbit (menunggu approval Nota Dinas)'}
                </dd>
              </div>
            </dl>
            <div className="espt-detail-notes">
              <span>Catatan Verifikasi / Kegiatan</span>
              <p>{selectedItem.notes}</p>
            </div>
          </>
        )}
      </Modal>

      {/* Modal Form Buat Nota Dinas */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Buat Pengajuan Nota Dinas"
        subtitle="Pratinjau form pengajuan Nota Dinas (belum terhubung ke backend NestJS)"
        size="lg"
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setIsCreateModalOpen(false)}
            >
              Batal
            </Button>
            <Button
              variant="gold"
              leftIcon={<Send size={15} />}
              onClick={handleSubmitDraft}
            >
              Simpan Pengajuan
            </Button>
          </>
        }
      >
        <div className="espt-form-grid">
          <TextInputField
            htmlFor="nd-subject"
            label="Perihal Nota Dinas"
            required
            className="espt-form-grid__full"
            placeholder="Contoh: Permohonan SPT Rekonsiliasi APBD Triwulan IV"
            value={draftSubject}
            onChange={(event) => {
              setDraftSubject(event.target.value);
              if (event.target.value.trim()) {
                setSubjectError(undefined);
              }
            }}
            error={subjectError}
          />

          <SelectField
            htmlFor="nd-unit"
            label="Bidang Pengusul"
            required
            value={draftUnit}
            onChange={(event) =>
              setDraftUnit(event.target.value as NotaDinasUnit)
            }
            options={NOTA_DINAS_UNITS.map((unit) => ({
              value: unit,
              label: unit,
            }))}
          />

          <TextInputField
            htmlFor="nd-destination"
            label="Kota Tujuan"
            required
            leftIcon={<MapPin size={15} />}
            placeholder="Contoh: Jakarta Pusat"
            value={draftDestination}
            onChange={(event) => {
              setDraftDestination(event.target.value);
              if (event.target.value.trim()) {
                setDestinationError(undefined);
              }
            }}
            error={destinationError}
          />

          <TextareaField
            htmlFor="nd-notes"
            label="Uraian &amp; Catatan"
            className="espt-form-grid__full"
            placeholder="Tuliskan dasar undangan, keperluan dinas, atau rincian singkat..."
            value={draftNotes}
            onChange={(event) => setDraftNotes(event.target.value)}
          />
        </div>
      </Modal>
    </div>
  );
}
