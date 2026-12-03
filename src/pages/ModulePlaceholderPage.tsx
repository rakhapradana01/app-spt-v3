import { ArrowLeft, ClipboardList, Construction, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { EmptyState } from '../components/common/EmptyState';
import { useAuth } from '../hooks/useAuth';
import type { Permission } from '../types/auth.types';

interface ModulePlaceholderPageProps {
  title: string;
  description: string;
  requiredPermission?: Permission;
}

export function ModulePlaceholderPage({
  title,
  description,
  requiredPermission,
}: ModulePlaceholderPageProps) {
  const navigate = useNavigate();
  const { can } = useAuth();

  const isRestricted = Boolean(requiredPermission && !can(requiredPermission));

  return (
    <div className="espt-page">
      <div className="espt-page-header">
        <div>
          <h1 className="espt-page-header__title">{title}</h1>
          <p className="espt-page-header__subtitle">{description}</p>
        </div>
      </div>

      <Card>
        {isRestricted ? (
          <EmptyState
            icon={<Lock size={24} />}
            title="Akses Modul Terbatas"
            description="Role akun Anda saat ini tidak memiliki izin untuk membuka modul ini."
            action={
              <Button
                variant="outline"
                leftIcon={<ArrowLeft size={16} />}
                onClick={() => navigate('/')}
              >
                Kembali ke Dashboard
              </Button>
            }
          />
        ) : (
          <EmptyState
            icon={<Construction size={24} />}
            title={`Halaman ${title} Siap Dikembangkan`}
            description="Struktur routing, layout, dan komponen UI sudah siap. Gunakan pola yang sama seperti halaman Nota Dinas atau Panduan Komponen UI."
            action={
              <div className="espt-guide-row">
                <Button
                  variant="outline"
                  leftIcon={<ArrowLeft size={16} />}
                  onClick={() => navigate('/')}
                >
                  Ke Dashboard
                </Button>
                <Button
                  variant="gold"
                  leftIcon={<ClipboardList size={16} />}
                  onClick={() => navigate('/nota-dinas')}
                >
                  Lihat Halaman Nota Dinas
                </Button>
              </div>
            }
          />
        )}
      </Card>
    </div>
  );
}
