import { useContext } from 'react';
import { ToastContext } from '../context/toast-context';
import type { ToastContextValue } from '../context/toast-context';

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast harus digunakan di dalam ToastProvider.');
  }
  return context;
}
