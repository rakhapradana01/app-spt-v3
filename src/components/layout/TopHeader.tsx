import { useEffect, useRef, useState } from 'react';
import {
  Bell,
  Check,
  ChevronDown,
  Menu,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { ROLE_DESCRIPTIONS, ROLE_LABELS } from '../../config/rbac';
import { useAuth } from '../../hooks/useAuth';
import { useNotificationsQuery } from '../../hooks/useDashboardQueries';
import { UserRole } from '../../types/auth.types';

interface TopHeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenMobileMenu: () => void;
}

const ALL_ROLES: UserRole[] = [
  UserRole.KEPALA_BADAN,
  UserRole.ADMIN_BPKAD,
  UserRole.VERIFIKATOR_KEUANGAN,
  UserRole.PEGAWAI,
];

export function TopHeader({
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
}: TopHeaderProps) {
  const { user, role, switchRole } = useAuth();
  const { data: notifications = [] } = useNotificationsQuery(role);

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((item) => item.unread).length;

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;
      if (notifRef.current && !notifRef.current.contains(target)) {
        setIsNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <header className="espt-topbar">
      <div className="espt-topbar__left">
        <button
          type="button"
          className="espt-mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Buka menu navigasi"
        >
          <Menu size={20} />
        </button>

        <div className="espt-search-box">
          <Search size={17} className="espt-search-box__icon" />
          <input
            type="search"
            className="espt-search-box__input"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Cari No. SPT, Nota Dinas, pegawai, atau tujuan..."
            aria-label="Pencarian dokumen dan aktivitas eSPT"
          />
          {searchQuery && (
            <button
              type="button"
              className="espt-search-box__clear"
              onClick={() => onSearchChange('')}
              aria-label="Hapus pencarian"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="espt-topbar__right">
        <div className="espt-popover-anchor" ref={notifRef}>
          <button
            type="button"
            className="espt-icon-btn"
            onClick={() => {
              setIsNotifOpen((prev) => !prev);
              setIsProfileOpen(false);
            }}
            aria-label="Notifikasi eSPT"
            aria-expanded={isNotifOpen}
          >
            <Bell size={19} strokeWidth={1.9} />
            {unreadCount > 0 && (
              <span className="espt-icon-btn__dot" aria-label={`${unreadCount} notifikasi belum dibaca`} />
            )}
          </button>

          {isNotifOpen && (
            <div className="espt-dropdown espt-dropdown--notif" role="dialog" aria-label="Daftar Notifikasi">
              <div className="espt-dropdown__header">
                <span>Notifikasi</span>
                <span className="espt-dropdown__count">{unreadCount} baru</span>
              </div>
              <div className="espt-notif-list">
                {notifications.length === 0 ? (
                  <p className="espt-dropdown__empty">
                    Tidak ada notifikasi untuk peran ini.
                  </p>
                ) : (
                  notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`espt-notif-item ${
                        item.unread ? 'espt-notif-item--unread' : ''
                      }`}
                    >
                      <div className="espt-notif-item__title">{item.title}</div>
                      <p className="espt-notif-item__desc">
                        {item.description}
                      </p>
                      <span className="espt-notif-item__time">
                        {item.timeAgo}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="espt-popover-anchor" ref={profileRef}>
          <button
            type="button"
            className="espt-profile-trigger"
            onClick={() => {
              setIsProfileOpen((prev) => !prev);
              setIsNotifOpen(false);
            }}
            aria-expanded={isProfileOpen}
            aria-label="Menu profil pengguna"
          >
            <span className="espt-avatar" aria-hidden="true">
              {user.avatarInitials}
            </span>
            <span className="espt-profile-meta">
              <span className="espt-profile-meta__name">{user.name}</span>
              <span className="espt-profile-meta__role">{user.position}</span>
            </span>
            <ChevronDown size={16} className="espt-profile-chevron" />
          </button>

          {isProfileOpen && (
            <div className="espt-dropdown espt-dropdown--profile" role="dialog" aria-label="Profil dan Pembatasan Role">
              <div className="espt-profile-card">
                <div className="espt-profile-card__name">{user.name}</div>
                <div className="espt-profile-card__nip">NIP. {user.nip}</div>
                <div className="espt-profile-card__unit">{user.unit}</div>
              </div>

              <div className="espt-role-switcher">
                <div className="espt-role-switcher__heading">
                  <ShieldCheck size={14} />
                  <span>Simulasi Role Pengguna (RBAC)</span>
                </div>
                <div className="espt-role-switcher__list">
                  {ALL_ROLES.map((candidateRole) => {
                    const selected = candidateRole === role;
                    return (
                      <button
                        key={candidateRole}
                        type="button"
                        onClick={() => {
                          switchRole(candidateRole);
                          setIsProfileOpen(false);
                        }}
                        className={`espt-role-option ${
                          selected ? 'espt-role-option--selected' : ''
                        }`}
                      >
                        <div className="espt-role-option__top">
                          <span>{ROLE_LABELS[candidateRole]}</span>
                          {selected && <Check size={14} />}
                        </div>
                        <span className="espt-role-option__desc">
                          {ROLE_DESCRIPTIONS[candidateRole]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
