import { Button } from '../../../components/common/Button';
import { Modal } from '../../../components/common/Modal';
import {
  DocumentStatusBadge,
  DocumentTypeBadge,
} from '../../../components/common/StatusBadge';
import { formatCurrencyIDR, formatDateID } from '../../../lib/formatters';
import type { NotaDinasDto } from '../../../types/nota-dinas.types';

interface DetailNotaDinasModalProps {
  item: NotaDinasDto | null;
  onClose: () => void;
}

export function DetailNotaDinasModal({
  item,
  onClose,
}: DetailNotaDinasModalProps) {
  return (
    <Modal
      isOpen={Boolean(item)}
      onClose={onClose}
      title={item?.documentNumber ?? ''}
      headerBadge={
        item && (
          <>
            <DocumentTypeBadge type="NOTA_DINAS" />
            <DocumentStatusBadge status={item.status} />
          </>
        )
      }
      footer={
        <Button variant="outline" onClick={onClose}>
          Tutup
        </Button>
      }
    >
      {item && (
        <>
          <p className="espt-modal__subject">{item.subject}</p>
          <dl className="espt-detail-list">
            <div>
              <dt>Pemohon</dt>
              <dd>{item.applicantName}</dd>
            </div>
            <div>
              <dt>NIP</dt>
              <dd>{item.applicantNip}</dd>
            </div>
            <div>
              <dt>Bidang Pengusul</dt>
              <dd>{item.unit}</dd>
            </div>
            <div>
              <dt>Tujuan</dt>
              <dd>{item.destination}</dd>
            </div>
            <div>
              <dt>Jadwal Dinas</dt>
              <dd>
                {formatDateID(item.departureDate)} –{' '}
                {formatDateID(item.returnDate)}
              </dd>
            </div>
            <div>
              <dt>Peserta &amp; Estimasi</dt>
              <dd>
                {item.participantCount} org •{' '}
                {formatCurrencyIDR(item.estimatedCost)}
              </dd>
            </div>
            <div>
              <dt>Status Penerbitan SPT</dt>
              <dd>
                {item.linkedSptNumber
                  ? item.linkedSptNumber
                  : 'Belum terbit (menunggu approval Nota Dinas)'}
              </dd>
            </div>
          </dl>
          <div className="espt-detail-notes">
            <span>Catatan Verifikasi / Kegiatan</span>
            <p>{item.notes}</p>
          </div>
        </>
      )}
    </Modal>
  );
}
