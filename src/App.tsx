import { useEffect } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { queryClient } from './lib/query-client';
import { DashboardPage } from './pages/DashboardPage';

export function App() {
  useEffect(() => {
    document.title = 'Dashboard eSPT | BPKAD';
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ToastProvider>
          <DashboardPage />
        </ToastProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
