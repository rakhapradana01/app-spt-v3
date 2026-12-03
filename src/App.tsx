import { useEffect } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { queryClient } from './lib/query-client';
import { ComponentGuidePage } from './pages/ComponentGuidePage';
import { DashboardPage } from './pages/DashboardPage';
import { ModulePlaceholderPage } from './pages/ModulePlaceholderPage';
import { NotaDinasPage } from './pages/nota-dinas/NotaDinasPage';
import { Permission } from './types/auth.types';

export function App() {
  useEffect(() => {
    document.title = 'eSPT BPKAD | Administrasi Perjalanan Dinas';
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<DashboardLayout />}>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/nota-dinas" element={<NotaDinasPage />} />
                <Route path="/komponen-ui" element={<ComponentGuidePage />} />

                <Route
                  path="/spt"
                  element={
                    <ModulePlaceholderPage
                      title="Surat Perintah Tugas (SPT)"
                      description="Daftar penerbitan dan riwayat Surat Perintah Tugas BPKAD."
                    />
                  }
                />
                <Route
                  path="/perjalanan-dinas"
                  element={
                    <ModulePlaceholderPage
                      title="Perjalanan Dinas"
                      description="Monitoring jadwal keberangkatan, pegawai bertugas, dan SPPD."
                    />
                  }
                />
                <Route
                  path="/persetujuan"
                  element={
                    <ModulePlaceholderPage
                      title="Persetujuan (Approval)"
                      description="Antrean persetujuan SPT dan Nota Dinas oleh pejabat penandatangan."
                      requiredPermission={Permission.SPT_APPROVE}
                    />
                  }
                />
                <Route
                  path="/realisasi-anggaran"
                  element={
                    <ModulePlaceholderPage
                      title="Realisasi Anggaran"
                      description="Pemantauan pagu dan serapan anggaran belanja perjalanan dinas."
                      requiredPermission={Permission.BUDGET_VIEW}
                    />
                  }
                />
                <Route
                  path="/laporan"
                  element={
                    <ModulePlaceholderPage
                      title="Laporan & Rekap"
                      description="Rekapitulasi perjalanan dinas dan ekspor laporan periodik."
                      requiredPermission={Permission.DOCUMENTS_VIEW_ALL}
                    />
                  }
                />
                <Route
                  path="/pengaturan"
                  element={
                    <ModulePlaceholderPage
                      title="Pengaturan Sistem"
                      description="Konfigurasi master pegawai, role akses, dan kode rekening."
                      requiredPermission={Permission.SETTINGS_MANAGE}
                    />
                  }
                />

                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
