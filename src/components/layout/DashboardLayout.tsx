import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useDashboardSummaryQuery } from '../../hooks/useDashboardQueries';
import type { LayoutOutletContext } from '../../hooks/useLayoutSearch';
import { Sidebar } from './Sidebar';
import { TopHeader } from './TopHeader';

export function DashboardLayout() {
  const { role } = useAuth();
  const { data: summary } = useDashboardSummaryQuery(role);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const outletContext: LayoutOutletContext = {
    searchQuery,
    setSearchQuery,
  };

  return (
    <div className="espt-shell">
      <Sidebar
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
        pendingApprovalCount={summary?.pendingApprovals}
      />

      <div className="espt-main-wrapper">
        <TopHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenMobileMenu={() => setIsMobileOpen(true)}
        />

        <main className="espt-main-content">
          <Outlet context={outletContext} />
        </main>
      </div>
    </div>
  );
}
