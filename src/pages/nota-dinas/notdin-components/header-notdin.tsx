import { Plus } from 'lucide-react';
import { Button } from '../../../components/common/Button';
import { RoleGuard } from '../../../components/common/RoleGuard';
import { ROLE_LABELS } from '../../../config/rbac';
import { Permission, type UserRole } from '../../../types/auth.types';

interface NotaDinasHeaderProps {
  role: UserRole;
  onCreateClick: () => void;
}

export function NotaDinasHeader({
  role,
  onCreateClick,
}: NotaDinasHeaderProps) {
  return (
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
        <RoleGuard
          permission={Permission.SPT_CREATE}
          fallback={
            <span className="espt-role-pill">
              Mode Peninjau / Persetujuan ({ROLE_LABELS[role]})
            </span>
          }
        >
          <Button
            variant="gold"
            leftIcon={<Plus size={16} />}
            onClick={onCreateClick}
          >
            Buat Nota Dinas
          </Button>
        </RoleGuard>
      </div>
    </div>
  );
}
