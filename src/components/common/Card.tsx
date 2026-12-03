import type { ReactNode } from 'react';

interface CardProps {
  title?: string;
  subtitle?: string;
  headerAction?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function Card({
  title,
  subtitle,
  headerAction,
  children,
  className = '',
  bodyClassName = '',
}: CardProps) {
  return (
    <section className={`espt-card ${className}`.trim()}>
      {(title || headerAction) && (
        <header className="espt-card__header">
          <div className="espt-card__heading">
            {title && <h2 className="espt-card__title">{title}</h2>}
            {subtitle && <p className="espt-card__subtitle">{subtitle}</p>}
          </div>
          {headerAction && (
            <div className="espt-card__action">{headerAction}</div>
          )}
        </header>
      )}
      <div className={`espt-card__body ${bodyClassName}`.trim()}>{children}</div>
    </section>
  );
}
