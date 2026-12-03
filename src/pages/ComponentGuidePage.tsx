import { useState } from 'react';
import {
  AlertTriangle,
  Bell,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Layers,
  MapPin,
  Plus,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { Alert } from '../components/common/Alert';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { EmptyState } from '../components/common/EmptyState';
import {
  SelectField,
  SwitchField,
  TextInputField,
  TextareaField,
} from '../components/common/FormField';
import { Modal } from '../components/common/Modal';
import {
  DocumentStatusBadge,
  DocumentTypeBadge,
} from '../components/common/StatusBadge';
import { Tabs } from '../components/common/Tabs';
import { useToast } from '../hooks/useToast';

type GuideCategory =
  | 'ALL'
  | 'BUTTON'
  | 'MODAL'
  | 'TOAST_ALERT'
  | 'FORM'
  | 'STATUS_CARD';

interface ComponentGuidePageProps {
  searchQuery?: string;
}

const CATEGORY_TABS: Array<{ value: GuideCategory; label: string }> = [
  { value: 'ALL', label: 'Semua' },
  { value: 'BUTTON', label: 'Button' },
  { value: 'MODAL', label: 'Modal' },
  { value: 'TOAST_ALERT', label: 'Toast & Alert' },
  { value: 'FORM', label: 'Form & Input' },
  { value: 'STATUS_CARD', label: 'Badge & Kartu' },
];

function CodeReference({ title, code }: { title: string; code: string }) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      showToast({
        title: 'Snippet disalin',
        message: `Contoh penggunaan ${title} berhasil disalin ke clipboard.`,
        variant: 'success',
        durationMs: 2500,
      });
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast({
        title: 'Clipboard tidak tersedia',
        message: 'Silakan salin kode secara manual dari kotak referensi.',
        variant: 'info',
      });
    }
  };

  return (
    <div className="espt-code-ref">
      <div className="espt-code-ref__header">
        <span>Acuan Kode: {title}</span>
        <button
          type="button"
          className="espt-code-ref__copy"
          onClick={handleCopy}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? 'Tersalin' : 'Salin'}</span>
        </button>
      </div>
      <pre className="espt-code-ref__pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function ComponentGuidePage({
  searchQuery = '',
}: ComponentGuidePageProps) {
  const { showToast, clearToasts } = useToast();

  const [category, setCategory] = useState<GuideCategory>('ALL');
  const [isSimulatingLoad, setIsSimulatingLoad] = useState(false);

  // Modal states
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [modalDraftTitle, setModalDraftTitle] = useState(
    'Koordinasi Rekonsiliasi APBD',
  );
  const [modalDraftCity, setModalDraftCity] = useState('Jakarta Pusat');

  // Dismissible alert demo
  const [showDismissibleAlert, setShowDismissibleAlert] = useState(true);

  // Form sandbox states
  const [docNumber, setDocNumber] = useState('094/152/SPT/BPKAD/2026');
  const [unit, setUnit] = useState('ANGGARAN');
  const [destination, setDestination] = useState('');
  const [notes, setNotes] = useState(
    'Pendampingan penyusunan laporan realisasi semester II.',
  );
  const [isUrgent, setIsUrgent] = useState(true);
  const [autoNotify, setAutoNotify] = useState(false);
  const [destinationError, setDestinationError] = useState<string | undefined>(
    undefined,
  );

  // Tabs demo state
  const [sampleTab, setSampleTab] = useState<'RINGKASAN' | 'LAMPIRAN' | 'LOG'>(
    'RINGKASAN',
  );

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const matchesSection = (
    sectionCategory: Exclude<GuideCategory, 'ALL'>,
    keywords: string[],
  ) => {
    const categoryMatch = category === 'ALL' || category === sectionCategory;
    if (!categoryMatch) {
      return false;
    }
    if (!normalizedSearch) {
      return true;
    }
    return keywords.some((word) => word.includes(normalizedSearch));
  };

  const handleSimulateButtonLoad = () => {
    setIsSimulatingLoad(true);
    window.setTimeout(() => {
      setIsSimulatingLoad(false);
      showToast({
        title: 'Proses Selesai',
        message: 'Simulasi state loading tombol berhasil dijalankan.',
        variant: 'success',
      });
    }, 1400);
  };

  const handleValidateForm = () => {
    if (!destination.trim()) {
      setDestinationError('Kota tujuan perjalanan dinas wajib diisi.');
      showToast({
        title: 'Validasi Gagal',
        message: 'Periksa kembali kolom yang masih kosong.',
        variant: 'error',
      });
      return;
    }
    setDestinationError(undefined);
    showToast({
      title: 'Form Valid',
      message: `Data SPT ${docNumber} ke ${destination} siap dikirim.`,
      variant: 'success',
    });
  };

  const showButtonSection = matchesSection('BUTTON', [
    'button',
    'tombol',
    'aksi',
    'loading',
    'gold',
    'navy',
  ]);
  const showModalSection = matchesSection('MODAL', [
    'modal',
    'dialog',
    'popup',
    'konfirmasi',
    'form',
  ]);
  const showToastSection = matchesSection('TOAST_ALERT', [
    'toast',
    'notifikasi',
    'alert',
    'banner',
    'peringatan',
  ]);
  const showFormSection = matchesSection('FORM', [
    'form',
    'input',
    'select',
    'textarea',
    'switch',
    'validasi',
  ]);
  const showStatusSection = matchesSection('STATUS_CARD', [
    'badge',
    'status',
    'tabs',
    'kartu',
    'card',
    'empty',
    'warna',
    'palet',
  ]);

  const noResults =
    !showButtonSection &&
    !showModalSection &&
    !showToastSection &&
    !showFormSection &&
    !showStatusSection;

  return (
    <div className="espt-page">
      <div className="espt-page-header">
        <div>
          <div className="espt-page-header__title-row">
            <h1 className="espt-page-header__title">Panduan Komponen UI eSPT</h1>
            <Badge tone="gold" icon={<Layers size={13} />}>
              Design System BPKAD
            </Badge>
          </div>
          <p className="espt-page-header__subtitle">
            Acuan komponen reusable interaktif (Button, Modal, Toast, Alert,
            Form, Badge, Tabs) untuk pengembangan modul eSPT selanjutnya.
          </p>
        </div>

        <div className="espt-page-header__actions">
          <Tabs
            options={CATEGORY_TABS}
            value={category}
            onChange={setCategory}
            ariaLabel="Filter kategori komponen UI"
          />
        </div>
      </div>

      {/* Palet Warna Ringkas */}
      {category === 'ALL' && !normalizedSearch && (
        <Card
          title="Token Warna & Identitas Visual BPKAD"
          subtitle="Standar warna utama yang digunakan di seluruh komponen eSPT"
        >
          <div className="espt-swatch-grid">
            <div className="espt-swatch-item">
              <span className="espt-swatch-color espt-swatch-color--navy" />
              <div>
                <strong>Navy BPKAD</strong>
                <span>#142B4D • Primer &amp; Teks Judul</span>
              </div>
            </div>
            <div className="espt-swatch-item">
              <span className="espt-swatch-color espt-swatch-color--gold" />
              <div>
                <strong>Gold Aksen</strong>
                <span>#C79F49 / #DCC07B • CTA &amp; Aktif</span>
              </div>
            </div>
            <div className="espt-swatch-item">
              <span className="espt-swatch-color espt-swatch-color--canvas" />
              <div>
                <strong>Kanvas Hangat</strong>
                <span>#F6F5F0 • Latar Workspace</span>
              </div>
            </div>
            <div className="espt-swatch-item">
              <span className="espt-swatch-color espt-swatch-color--surface" />
              <div>
                <strong>Permukaan Kartu</strong>
                <span>#FFFFFF • Sidebar, Header &amp; Card</span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {noResults && (
        <Card>
          <EmptyState
            title="Komponen Tidak Ditemukan"
            description={`Tidak ada komponen yang cocok dengan kata kunci "${searchQuery}".`}
            action={
              <Button variant="outline" onClick={() => setCategory('ALL')}>
                Tampilkan Semua Komponen
              </Button>
            }
          />
        </Card>
      )}

      <div className="espt-guide-stack">
        {/* 1. BUTTON */}
        {showButtonSection && (
          <Card
            title="1. Button (Tombol Aksi)"
            subtitle="Komponen src/components/common/Button.tsx — mendukung 5 varian, 3 ukuran, ikon Lucide, dan state loading."
          >
            <div className="espt-guide-section">
              <div className="espt-guide-group">
                <span className="espt-guide-label">Varian Utama</span>
                <div className="espt-guide-row">
                  <Button
                    variant="gold"
                    leftIcon={<Plus size={16} />}
                    onClick={() =>
                      showToast({
                        title: 'Tombol Gold Diklik',
                        message: 'Digunakan untuk CTA utama seperti Buat SPT.',
                        variant: 'info',
                      })
                    }
                  >
                    Gold Primary
                  </Button>
                  <Button
                    variant="navy"
                    leftIcon={<CheckCircle2 size={16} />}
                    onClick={() =>
                      showToast({
                        title: 'Tombol Navy Diklik',
                        message:
                          'Digunakan untuk aksi verifikasi, approval, dan simpan.',
                        variant: 'success',
                      })
                    }
                  >
                    Navy Action
                  </Button>
                  <Button variant="outline" leftIcon={<FileText size={16} />}>
                    Outline Secondary
                  </Button>
                  <Button variant="ghost">Ghost Subtle</Button>
                  <Button variant="danger" leftIcon={<Trash2 size={16} />}>
                    Danger / Tolak
                  </Button>
                </div>
              </div>

              <div className="espt-guide-group">
                <span className="espt-guide-label">
                  Ukuran &amp; State Interaktif
                </span>
                <div className="espt-guide-row">
                  <Button size="sm" variant="navy">
                    Small (sm)
                  </Button>
                  <Button size="md" variant="navy">
                    Medium (md)
                  </Button>
                  <Button size="lg" variant="navy">
                    Large (lg)
                  </Button>
                  <Button
                    variant="gold"
                    isLoading={isSimulatingLoad}
                    leftIcon={<Send size={15} />}
                    onClick={handleSimulateButtonLoad}
                  >
                    {isSimulatingLoad ? 'Memproses...' : 'Simulasi Loading'}
                  </Button>
                  <Button variant="outline" disabled>
                    Disabled
                  </Button>
                </div>
              </div>

              <CodeReference
                title="Button"
                code={`import { Button } from '../components/common/Button';
import { Plus } from 'lucide-react';

<Button variant="gold" size="md" leftIcon={<Plus size={16} />} onClick={handleCreate}>
  Buat Pengajuan SPT
</Button>`}
              />
            </div>
          </Card>
        )}

        {/* 2. MODAL */}
        {showModalSection && (
          <Card
            title="2. Modal (Dialog Overlay)"
            subtitle="Komponen src/components/common/Modal.tsx — mendukung ukuran sm/md/lg, tombol Escape, klik backdrop, dan footer aksi."
          >
            <div className="espt-guide-section">
              <div className="espt-guide-row">
                <Button
                  variant="navy"
                  leftIcon={<FileText size={16} />}
                  onClick={() => setIsInfoModalOpen(true)}
                >
                  Buka Modal Detail (md)
                </Button>
                <Button
                  variant="gold"
                  leftIcon={<Plus size={16} />}
                  onClick={() => setIsFormModalOpen(true)}
                >
                  Buka Modal Form (lg)
                </Button>
                <Button
                  variant="danger"
                  leftIcon={<AlertTriangle size={16} />}
                  onClick={() => setIsConfirmModalOpen(true)}
                >
                  Buka Modal Konfirmasi (sm)
                </Button>
              </div>

              <CodeReference
                title="Modal"
                code={`import { Modal } from '../components/common/Modal';
import { Button } from '../components/common/Button';

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Konfirmasi Persetujuan SPT"
  size="sm"
  footer={
    <>
      <Button variant="outline" onClick={() => setIsOpen(false)}>Batal</Button>
      <Button variant="navy" onClick={handleApprove}>Ya, Setujui</Button>
    </>
  }
>
  <p>Pastikan rincian perjalanan dinas telah sesuai.</p>
</Modal>`}
              />
            </div>
          </Card>
        )}

        {/* 3. TOAST & ALERT */}
        {showToastSection && (
          <Card
            title="3. Toast &amp; Alert (Umpan Balik &amp; Notifikasi)"
            subtitle="Hook global useToast() untuk notifikasi mengambang otomatis, serta Alert untuk pesan inline di halaman."
          >
            <div className="espt-guide-section">
              <div className="espt-guide-group">
                <span className="espt-guide-label">
                  Pemicu Toast Global (useToast)
                </span>
                <div className="espt-guide-row">
                  <Button
                    variant="navy"
                    leftIcon={<CheckCircle2 size={16} />}
                    onClick={() =>
                      showToast({
                        title: 'SPT Berhasil Disetujui',
                        message:
                          'Dokumen 094/148/SPT/BPKAD/2026 telah ditandatangani.',
                        variant: 'success',
                      })
                    }
                  >
                    Toast Sukses
                  </Button>
                  <Button
                    variant="outline"
                    leftIcon={<Bell size={16} />}
                    onClick={() =>
                      showToast({
                        title: 'Sinkronisasi Data',
                        message:
                          'Pembaruan jadwal perjalanan dinas sedang diproses.',
                        variant: 'info',
                      })
                    }
                  >
                    Toast Info
                  </Button>
                  <Button
                    variant="gold"
                    leftIcon={<AlertTriangle size={16} />}
                    onClick={() =>
                      showToast({
                        title: 'Batas Pagu Mendekati 80%',
                        message:
                          'Bidang Anggaran perlu meninjau sisa pagu perjalanan luar daerah.',
                        variant: 'warning',
                      })
                    }
                  >
                    Toast Peringatan
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() =>
                      showToast({
                        title: 'Gagal Menyimpan Dokumen',
                        message:
                          'Nomor Nota Dinas tidak valid atau belum terisi.',
                        variant: 'error',
                      })
                    }
                  >
                    Toast Error
                  </Button>
                  <Button variant="ghost" onClick={clearToasts}>
                    Bersihkan Toast
                  </Button>
                </div>
              </div>

              <div className="espt-guide-group">
                <span className="espt-guide-label">Alert Inline</span>
                <div className="espt-alert-stack">
                  {showDismissibleAlert ? (
                    <Alert
                      variant="info"
                      title="Informasi Integrasi API"
                      onDismiss={() => setShowDismissibleAlert(false)}
                    >
                      Seluruh komponen siap digunakan pada modul SPT, Nota Dinas,
                      dan Verifikasi Anggaran. Klik tombol silang untuk menutup.
                    </Alert>
                  ) : (
                    <div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setShowDismissibleAlert(true)}
                      >
                        Tampilkan Ulang Alert Info
                      </Button>
                    </div>
                  )}

                  <Alert variant="success" title="Verifikasi Lengkap">
                    Lampiran SPPD dan rincian biaya penginapan telah tervalidasi.
                  </Alert>
                  <Alert variant="warning" title="Menunggu Tanda Tangan">
                    Terdapat 7 SPT prioritas yang melewati batas waktu 2 hari kerja.
                  </Alert>
                  <Alert variant="danger" title="Dokumen Dikembalikan">
                    Mohon unggah ulang surat undangan resmi sebelum mengajukan ulang.
                  </Alert>
                </div>
              </div>

              <CodeReference
                title="Toast (useToast)"
                code={`import { useToast } from '../hooks/useToast';

const { showToast } = useToast();

showToast({
  title: 'Pengajuan SPT Tersimpan',
  message: 'Menunggu verifikasi Bidang Perbendaharaan.',
  variant: 'success', // 'success' | 'info' | 'warning' | 'error'
});`}
              />
            </div>
          </Card>
        )}

        {/* 4. FORM & INPUT */}
        {showFormSection && (
          <Card
            title="4. Form &amp; Input Kontrol"
            subtitle="Komponen src/components/common/FormField.tsx — TextInputField, SelectField, TextareaField, dan SwitchField."
          >
            <div className="espt-guide-section">
              <div className="espt-form-grid">
                <TextInputField
                  htmlFor="guide-doc-number"
                  label="Nomor SPT"
                  required
                  leftIcon={<FileText size={15} />}
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                  helperText="Format standar penomoran BPKAD."
                />

                <SelectField
                  htmlFor="guide-unit"
                  label="Bidang Pengusul"
                  required
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  options={[
                    { value: 'ANGGARAN', label: 'Bidang Anggaran' },
                    { value: 'PERBENDAHARAAN', label: 'Bidang Perbendaharaan' },
                    { value: 'AKUNTANSI', label: 'Bidang Akuntansi' },
                    { value: 'ASET', label: 'Bidang Aset Daerah' },
                  ]}
                />

                <TextInputField
                  htmlFor="guide-destination"
                  label="Kota Tujuan Dinas"
                  required
                  leftIcon={<MapPin size={15} />}
                  placeholder="Contoh: Jakarta Pusat"
                  value={destination}
                  onChange={(e) => {
                    setDestination(e.target.value);
                    if (e.target.value.trim()) {
                      setDestinationError(undefined);
                    }
                  }}
                  error={destinationError}
                />

                <div className="espt-switch-group">
                  <SwitchField
                    id="guide-urgent"
                    label="Tandai Prioritas Segera"
                    description="Menampilkan indikator prioritas pada antrean approval."
                    checked={isUrgent}
                    onChange={setIsUrgent}
                  />
                  <SwitchField
                    id="guide-notify"
                    label="Kirim Notifikasi Email Pegawai"
                    description="Otomatis kirim ringkasan SPT setelah disetujui."
                    checked={autoNotify}
                    onChange={setAutoNotify}
                  />
                </div>

                <TextareaField
                  htmlFor="guide-notes"
                  label="Maksud Perjalanan Dinas"
                  className="espt-form-grid__full"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  helperText="Tuliskan uraian singkat kegiatan yang akan dilaksanakan."
                />
              </div>

              <div className="espt-guide-row">
                <Button variant="gold" onClick={handleValidateForm}>
                  Uji Validasi Form
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setDestination('Surabaya');
                    setDestinationError(undefined);
                  }}
                >
                  Isi Contoh Tujuan
                </Button>
              </div>

              <CodeReference
                title="FormField"
                code={`import { TextInputField, SelectField } from '../components/common/FormField';

<TextInputField
  htmlFor="kota-tujuan"
  label="Kota Tujuan"
  required
  error={errors.destination}
  value={destination}
  onChange={(e) => setDestination(e.target.value)}
/>`}
              />
            </div>
          </Card>
        )}

        {/* 5. BADGE, TABS & EMPTY STATE */}
        {showStatusSection && (
          <Card
            title="5. Badge, Tabs &amp; Empty State"
            subtitle="Indikator status dokumen, tab segmentasi, dan kondisi data kosong."
          >
            <div className="espt-guide-section">
              <div className="espt-guide-group">
                <span className="espt-guide-label">Badge &amp; Status Dokumen</span>
                <div className="espt-guide-row">
                  <Badge tone="navy">Navy Label</Badge>
                  <Badge tone="gold" icon={<Sparkles size={12} />}>
                    Gold Highlight
                  </Badge>
                  <Badge tone="success">Sukses</Badge>
                  <Badge tone="warning">Menunggu</Badge>
                  <Badge tone="info">Informasi</Badge>
                  <Badge tone="danger">Ditolak</Badge>
                  <DocumentTypeBadge type="SPT" />
                  <DocumentTypeBadge type="NOTA_DINAS" />
                  <DocumentStatusBadge status="DISETUJUI" />
                  <DocumentStatusBadge status="MENUNGGU_APPROVAL" />
                  <DocumentStatusBadge status="DIVERIFIKASI" />
                  <DocumentStatusBadge status="REVISI" />
                </div>
              </div>

              <div className="espt-guide-group">
                <span className="espt-guide-label">Tabs Interaktif</span>
                <div className="espt-tabs-demo">
                  <Tabs
                    value={sampleTab}
                    onChange={setSampleTab}
                    options={[
                      { value: 'RINGKASAN', label: 'Ringkasan', count: 4 },
                      { value: 'LAMPIRAN', label: 'Lampiran', count: 2 },
                      { value: 'LOG', label: 'Riwayat Approval' },
                    ]}
                  />
                  <div className="espt-tabs-demo__panel">
                    Tab aktif saat ini: <strong>{sampleTab}</strong>
                  </div>
                </div>
              </div>

              <div className="espt-guide-group">
                <span className="espt-guide-label">Empty State</span>
                <EmptyState
                  title="Belum Ada Pengajuan SPT"
                  description="Data surat perintah tugas yang Anda cari belum tersedia untuk periode ini."
                  action={
                    <Button
                      variant="gold"
                      size="sm"
                      leftIcon={<Plus size={14} />}
                      onClick={() => setIsFormModalOpen(true)}
                    >
                      Buat Pengajuan Pertama
                    </Button>
                  }
                />
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Modal Demo 1: Info Detail */}
      <Modal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        title="094/148/SPT/BPKAD/2026"
        subtitle="Pratinjau modal informasi dokumen berukuran medium (md)"
        headerBadge={
          <>
            <DocumentTypeBadge type="SPT" />
            <DocumentStatusBadge status="MENUNGGU_APPROVAL" />
          </>
        }
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setIsInfoModalOpen(false)}
            >
              Tutup
            </Button>
            <Button
              variant="navy"
              onClick={() => {
                setIsInfoModalOpen(false);
                showToast({
                  title: 'Dokumen Ditinjau',
                  message: 'Status pratinjau modal detail berjalan normal.',
                  variant: 'info',
                });
              }}
            >
              Tandai Sudah Dibaca
            </Button>
          </>
        }
      >
        <p className="espt-modal__subject">
          Rapat Koordinasi Rekonsiliasi Dana Transfer Pusat dan Evaluasi Realisasi
          Belanja Daerah Triwulan IV.
        </p>
        <Alert variant="info">
          Tekan tombol <strong>ESC</strong> atau klik area gelap di luar modal
          untuk menutup dialog.
        </Alert>
      </Modal>

      {/* Modal Demo 2: Form Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title="Buat Pengajuan SPT (Demo Modal Form)"
        subtitle="Contoh modal berukuran besar (lg) berisi form input"
        size="lg"
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setIsFormModalOpen(false)}
            >
              Batal
            </Button>
            <Button
              variant="gold"
              leftIcon={<Send size={15} />}
              onClick={() => {
                setIsFormModalOpen(false);
                showToast({
                  title: 'Draft SPT Disimpan',
                  message: `"${modalDraftTitle}" ke ${modalDraftCity} tercatat pada demo form.`,
                  variant: 'success',
                });
              }}
            >
              Simpan Draft
            </Button>
          </>
        }
      >
        <div className="espt-form-grid">
          <TextInputField
            htmlFor="modal-draft-title"
            label="Perihal Kegiatan"
            required
            value={modalDraftTitle}
            onChange={(e) => setModalDraftTitle(e.target.value)}
          />
          <TextInputField
            htmlFor="modal-draft-city"
            label="Kota Tujuan"
            required
            leftIcon={<MapPin size={15} />}
            value={modalDraftCity}
            onChange={(e) => setModalDraftCity(e.target.value)}
          />
        </div>
      </Modal>

      {/* Modal Demo 3: Confirm Dialog */}
      <Modal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        title="Konfirmasi Pembatalan Pengajuan"
        subtitle="Contoh modal konfirmasi berukuran kecil (sm)"
        size="sm"
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setIsConfirmModalOpen(false)}
            >
              Kembali
            </Button>
            <Button
              variant="danger"
              leftIcon={<Trash2 size={15} />}
              onClick={() => {
                setIsConfirmModalOpen(false);
                showToast({
                  title: 'Simulasi Pembatalan Dikonfirmasi',
                  message: 'Aksi konfirmasi destruktif berhasil dijalankan.',
                  variant: 'warning',
                });
              }}
            >
              Ya, Batalkan
            </Button>
          </>
        }
      >
        <p className="espt-modal__subject">
          Apakah Anda yakin ingin membatalkan pengajuan SPT ini? Tindakan ini
          hanya simulasi pada panduan komponen.
        </p>
      </Modal>
    </div>
  );
}
