import {
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
  XCircle,
} from 'lucide-react';
import type { ToastItem, ToastVariant } from '../../context/toast-context';

interface ToastViewportProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

const TOAST_ICONS: Record<ToastVariant, typeof Info> = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
  error: XCircle,
};

export function ToastViewport({ toasts, onDismiss }: ToastViewportProps) {
  if (toasts.length === 0) {
    return null;
  }

  return (
    <div
      className="espt-toast-viewport"
      role="region"
      aria-label="Notifikasi Toast"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon = TOAST_ICONS[toast.variant];
        return (
          <div
            key={toast.id}
            className={`espt-toast espt-toast--${toast.variant}`}
            role="status"
          >
            <span className="espt-toast__icon" aria-hidden="true">
              <Icon size={18} />
            </span>
            <div className="espt-toast__body">
              <div className="espt-toast__title">{toast.title}</div>
              {toast.message && (
                <p className="espt-toast__message">{toast.message}</p>
              )}
            </div>
            <button
              type="button"
              className="espt-toast__close"
              onClick={() => onDismiss(toast.id)}
              aria-label="Tutup notifikasi"
            >
              <X size={15} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
