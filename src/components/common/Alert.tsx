import type { ReactNode } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
  XCircle,
} from 'lucide-react';

export type AlertVariant = 'info' | 'success' | 'warning' | 'danger';

interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: ReactNode;
  onDismiss?: () => void;
}

const ALERT_ICONS: Record<AlertVariant, typeof Info> = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: XCircle,
};

export function Alert({
  variant = 'info',
  title,
  children,
  onDismiss,
}: AlertProps) {
  const Icon = ALERT_ICONS[variant];

  return (
    <div className={`espt-alert espt-alert--${variant}`} role="status">
      <span className="espt-alert__icon" aria-hidden="true">
        <Icon size={17} />
      </span>
      <div className="espt-alert__content">
        {title && <div className="espt-alert__title">{title}</div>}
        <div className="espt-alert__message">{children}</div>
      </div>
      {onDismiss && (
        <button
          type="button"
          className="espt-alert__close"
          onClick={onDismiss}
          aria-label="Tutup pesan"
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}
