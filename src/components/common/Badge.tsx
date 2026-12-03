import type { ReactNode } from 'react';

export type BadgeTone =
  | 'navy'
  | 'gold'
  | 'success'
  | 'warning'
  | 'info'
  | 'danger'
  | 'neutral';

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  icon?: ReactNode;
}

export function Badge({ tone = 'neutral', children, icon }: BadgeProps) {
  return (
    <span className={`espt-ui-badge espt-ui-badge--${tone}`}>
      {icon}
      <span>{children}</span>
    </span>
  );
}
