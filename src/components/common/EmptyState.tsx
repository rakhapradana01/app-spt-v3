import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
}: EmptyStateProps) {
  return (
    <div className="espt-empty-box">
      <span className="espt-empty-box__icon" aria-hidden="true">
        {icon ?? <Inbox size={24} />}
      </span>
      <h4 className="espt-empty-box__title">{title}</h4>
      <p className="espt-empty-box__desc">{description}</p>
      {action && <div className="espt-empty-box__action">{action}</div>}
    </div>
  );
}
