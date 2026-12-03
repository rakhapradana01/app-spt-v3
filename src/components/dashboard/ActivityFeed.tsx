import { useState } from 'react';
import { Activity } from 'lucide-react';
import { Permission } from '../../types/auth.types';
import type { ActivityFeedItemDto } from '../../types/dashboard.types';
import { useAuth } from '../../hooks/useAuth';
import { Card } from '../common/Card';

interface ActivityFeedProps {
  items: ActivityFeedItemDto[];
  isLoading?: boolean;
}

const DOT_CLASS_BY_CATEGORY: Record<
  ActivityFeedItemDto['category'],
  string
> = {
  SUBMISSION: 'espt-timeline__dot--gold',
  APPROVAL: 'espt-timeline__dot--navy',
  VERIFICATION: 'espt-timeline__dot--gold',
  REVISION: 'espt-timeline__dot--amber',
};

export function ActivityFeed({ items, isLoading = false }: ActivityFeedProps) {
  const { can } = useAuth();
  const canViewAll = can(Permission.ACTIVITY_VIEW_ALL);
  const [expanded, setExpanded] = useState(false);

  const visibleItems = expanded ? items : items.slice(0, 5);

  return (
    <Card
      title="Activity Feed"
      subtitle={
        canViewAll
          ? 'Aktivitas pengguna eSPT terkini'
          : 'Riwayat aktivitas akun Anda'
      }
      className="espt-activity-card"
      bodyClassName="espt-activity-card__body"
    >
      {isLoading ? (
        <div className="espt-skeleton espt-skeleton--feed" />
      ) : visibleItems.length === 0 ? (
        <div className="espt-empty-state">
          <Activity size={26} strokeWidth={1.7} />
          <p>Belum ada aktivitas yang cocok dengan pencarian.</p>
        </div>
      ) : (
        <>
          <ul className="espt-timeline">
            {visibleItems.map((item) => (
              <li key={item.id} className="espt-timeline__item">
                <span
                  className={`espt-timeline__dot ${
                    DOT_CLASS_BY_CATEGORY[item.category]
                  }`}
                  aria-hidden="true"
                />
                <div className="espt-timeline__content">
                  <div className="espt-timeline__actor">{item.actorName}</div>
                  <div className="espt-timeline__identity">
                    {item.actorIdentity}
                  </div>
                  <p className="espt-timeline__action">
                    {item.action}{' '}
                    <span className="espt-timeline__doc">
                      {item.targetDocument}
                    </span>
                  </p>
                  <span className="espt-timeline__time">
                    {item.timestampLabel}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          {items.length > 5 && (
            <button
              type="button"
              className="espt-activity-more-btn"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? 'Tampilkan Ringkas' : 'Lihat Semua Aktivitas'}
            </button>
          )}
        </>
      )}
    </Card>
  );
}
