import { useEffect, useId } from 'react';
import type { ReactNode } from 'react';
import { X } from 'lucide-react';

export type ModalSize = 'sm' | 'md' | 'lg';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  headerBadge?: ReactNode;
  size?: ModalSize;
  footer?: ReactNode;
  closeOnOverlayClick?: boolean;
  children: ReactNode;
}

export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  headerBadge,
  size = 'md',
  footer,
  closeOnOverlayClick = true,
  children,
}: ModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="espt-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={() => {
        if (closeOnOverlayClick) {
          onClose();
        }
      }}
    >
      <div
        className={`espt-modal espt-modal--${size}`}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="espt-modal__header">
          <div>
            {headerBadge && (
              <div className="espt-modal__badges">{headerBadge}</div>
            )}
            <h3 id={titleId} className="espt-modal__title">
              {title}
            </h3>
            {subtitle && <p className="espt-modal__subtitle">{subtitle}</p>}
          </div>
          <button
            type="button"
            className="espt-modal__close"
            onClick={onClose}
            aria-label="Tutup dialog"
          >
            <X size={18} />
          </button>
        </header>

        <div className="espt-modal__body">{children}</div>

        {footer && <footer className="espt-modal__footer">{footer}</footer>}
      </div>
    </div>
  );
}
