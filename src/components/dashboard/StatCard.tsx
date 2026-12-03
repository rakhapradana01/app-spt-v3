import type { LucideIcon } from 'lucide-react';
import { Card } from '../common/Card';

export type StatAccent = 'gold' | 'navy' | 'amber' | 'slate';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: LucideIcon;
  accent?: StatAccent;
  isLoading?: boolean;
}

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  accent = 'gold',
  isLoading = false,
}: StatCardProps) {
  return (
    <Card className="espt-stat-card" bodyClassName="espt-stat-card__body">
      <div className="espt-stat-card__top">
        <span
          className={`espt-stat-card__icon espt-stat-card__icon--${accent}`}
          aria-hidden="true"
        >
          <Icon size={18} strokeWidth={2.1} />
        </span>
        <span className="espt-stat-card__label">{title}</span>
      </div>

      {isLoading ? (
        <div className="espt-skeleton espt-skeleton--kpi" />
      ) : (
        <>
          <div className={`espt-stat-card__value espt-stat-card__value--${accent}`}>
            {value}
          </div>
          <div className="espt-stat-card__footer">{subtitle}</div>
        </>
      )}
    </Card>
  );
}
