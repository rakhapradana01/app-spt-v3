import { useState } from 'react';
import { MapPin, Send } from 'lucide-react';
import { Button } from '../../../components/common/Button';
import {
  SelectField,
  TextInputField,
  TextareaField,
} from '../../../components/common/FormField';
import { Modal } from '../../../components/common/Modal';
import { NOTA_DINAS_UNITS } from '../../../data/nota-dinas.mock';
import { useToast } from '../../../hooks/useToast';
import type { NotaDinasUnit } from '../../../types/nota-dinas.types';

export interface CreateNotaDinasPayload {
  subject: string;
  unit: NotaDinasUnit;
  destination: string;
  notes: string;
}

interface CreateNotaDinasModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitted?: (payload: CreateNotaDinasPayload) => void;
}

export function CreateNotaDinasModal({
  isOpen,
  onClose,
  onSubmitted,
}: CreateNotaDinasModalProps) {
  const { showToast } = useToast();

  const [subject, setSubject] = useState('');
  const [unit, setUnit] = useState<NotaDinasUnit>('Bidang Anggaran');
  const [destination, setDestination] = useState('');
  const [notes, setNotes] = useState('');
  const [subjectError, setSubjectError] = useState<string | undefined>(
    undefined,
  );
  const [destinationError, setDestinationError] = useState<string | undefined>(
    undefined,
  );

  const resetForm = () => {
    setSubject('');
    setUnit('Bidang Anggaran');
    setDestination('');
    setNotes('');
    setSubjectError(undefined);
    setDestinationError(undefined);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = () => {
    let hasError = false;

    if (!subject.trim()) {
      setSubjectError('Perihal Nota Dinas wajib diisi.');
      hasError = true;
    } else {
      setSubjectError(undefined);
    }

    if (!destination.trim()) {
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

    const payload: CreateNotaDinasPayload = {
      subject: subject.trim(),
      unit,
      destination: destination.trim(),
      notes: notes.trim(),
    };

    onSubmitted?.(payload);
    showToast({
      title: 'Pratinjau Nota Dinas Tersimpan',
      message: `Pengajuan untuk ${payload.unit} ke ${payload.destination} siap dikirim setelah integrasi endpoint NestJS.`,
      variant: 'success',
    });

    resetForm();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Buat Pengajuan Nota Dinas"
      subtitle="Tahap awal sebelum penerbitan SPT (siap diintegrasikan ke API NestJS)"
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={handleClose}>
            Batal
          </Button>
          <Button
            variant="gold"
            leftIcon={<Send size={15} />}
            onClick={handleSubmit}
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
          value={subject}
          onChange={(event) => {
            setSubject(event.target.value);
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
          value={unit}
          onChange={(event) => setUnit(event.target.value as NotaDinasUnit)}
          options={NOTA_DINAS_UNITS.map((item) => ({
            value: item,
            label: item,
          }))}
        />

        <TextInputField
          htmlFor="nd-destination"
          label="Kota Tujuan"
          required
          leftIcon={<MapPin size={15} />}
          placeholder="Contoh: Jakarta Pusat"
          value={destination}
          onChange={(event) => {
            setDestination(event.target.value);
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
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
        />
      </div>
    </Modal>
  );
}
