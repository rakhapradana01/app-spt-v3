import {
  BarChart3,
  Briefcase,
  CheckSquare,
  ClipboardList,
  FileText,
  Landmark,
  Layers,
  LayoutDashboard,
  Settings,
  Wallet,
  X,
} from 'lucide-react';
import { ROLE_LABELS } from '../../config/rbac';
import { SIDEBAR_NAV_ITEMS } from '../../data/navigation.mock';
import { useAuth } from '../../hooks/useAuth';
import type { NavMenuItem } from '../../types/dashboard.types';

interface SidebarProps {
  activeNavId: string;
  onSelectNav: (id: string) => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  pendingApprovalCount?: number;
}

const NAV_ICONS: Record<NavMenuItem['iconKey'], typeof LayoutDashboard> = {
  dashboard: LayoutDashboard,
  spt: FileText,
  'nota-dinas': ClipboardList,
  perjalanan: Briefcase,
  approval: CheckSquare,
  anggaran: Wallet,
  laporan: BarChart3,
  pengaturan: Settings,
  komponen: Layers,
};

export function Sidebar({
  activeNavId,
  onSelectNav,
  isMobileOpen,
  onCloseMobile,
  pendingApprovalCount,
}: SidebarProps) {
  const { can, role } = useAuth();

  const visibleItems = SIDEBAR_NAV_ITEMS.filter(
    (item) => !item.requiredPermission || can(item.requiredPermission),
  );
  const primaryItems = visibleItems.filter(
    (item) => item.section !== 'REFERENSI',
  );
  const referenceItems = visibleItems.filter(
    (item) => item.section === 'REFERENSI',
  );

  const renderNavItem = (item: NavMenuItem) => {
    const Icon = NAV_ICONS[item.iconKey];
    const isActive = item.id === activeNavId;
    const badge =
      item.id === 'approval'
        ? pendingApprovalCount ?? item.badgeCount
        : item.badgeCount;

    return (
      <li key={item.id}>
        <button
          type="button"
          onClick={() => {
            onSelectNav(item.id);
            onCloseMobile();
          }}
          className={`espt-nav-item ${
            isActive ? 'espt-nav-item--active' : ''
          }`}
          aria-current={isActive ? 'page' : undefined}
        >
          <Icon
            size={18}
            strokeWidth={isActive ? 2.2 : 1.85}
            className="espt-nav-item__icon"
          />
          <span className="espt-nav-item__label">{item.label}</span>
          {typeof badge === 'number' && badge > 0 && (
            <span className="espt-nav-item__badge">{badge}</span>
          )}
        </button>
      </li>
    );
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="espt-sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`espt-sidebar ${isMobileOpen ? 'espt-sidebar--open' : ''}`}
        aria-label="Navigasi Utama eSPT"
      >
        <div className="espt-sidebar__brand">
          <div className="espt-brand-mark" aria-hidden="true">
            <Landmark size={20} strokeWidth={2.2} />
          </div>
          <div className="espt-brand-text">
            <span className="espt-brand-text__title">eSPT</span>
            <span className="espt-brand-text__subtitle">BPKAD Daerah</span>
          </div>
          <button
            type="button"
            className="espt-sidebar__close"
            onClick={onCloseMobile}
            aria-label="Tutup menu navigasi"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="espt-sidebar__nav">
          <ul className="espt-nav-list">
            {primaryItems.map(renderNavItem)}
          </ul>

          {referenceItems.length > 0 && (
            <div className="espt-nav-section">
              <div className="espt-nav-section__label">Acuan Desain</div>
              <ul className="espt-nav-list">
                {referenceItems.map(renderNavItem)}
              </ul>
            </div>
          )}
        </nav>

        <div className="espt-sidebar__footer">
          <div className="espt-fiscal-box">
            <span className="espt-fiscal-box__label">Tahun Anggaran 2026</span>
            <span className="espt-fiscal-box__role">{ROLE_LABELS[role]}</span>
          </div>
        </div>
      </aside>
    </>
  );
}
