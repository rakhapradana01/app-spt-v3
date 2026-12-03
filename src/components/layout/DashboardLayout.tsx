import { useState } from 'react';
import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { TopHeader } from './TopHeader';

interface DashboardLayoutProps {
  activeNavId: string;
  onSelectNav: (id: string) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  pendingApprovalCount?: number;
  children: ReactNode;
}

export function DashboardLayout({
  activeNavId,
  onSelectNav,
  searchQuery,
  onSearchChange,
  pendingApprovalCount,
  children,
}: DashboardLayoutProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="espt-shell">
      <Sidebar
        activeNavId={activeNavId}
        onSelectNav={onSelectNav}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
        pendingApprovalCount={pendingApprovalCount}
      />

      <div className="espt-main-wrapper">
        <TopHeader
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          onOpenMobileMenu={() => setIsMobileOpen(true)}
        />

        <main className="espt-main-content">{children}</main>
      </div>
    </div>
  );
}
