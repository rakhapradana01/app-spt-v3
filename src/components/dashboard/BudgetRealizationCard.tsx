import { Lock, Wallet } from 'lucide-react';
import { formatCompactIDR, formatCurrencyIDR } from '../../lib/formatters';
import type { BudgetRealizationDto } from '../../types/dashboard.types';
import { Card } from '../common/Card';

interface BudgetRealizationCardProps {
  data: BudgetRealizationDto | null | undefined;
  isLoading?: boolean;
  isRestricted?: boolean;
}

export function BudgetRealizationCard({
  data,
  isLoading = false,
  isRestricted = false,
}: BudgetRealizationCardProps) {
  if (isRestricted) {
    return (
      <Card
        title="Realisasi Anggaran Perjalanan Dinas"
        subtitle="Informasi pagu & serapan anggaran BPKAD"
        className="espt-budget-card"
      >
        <div className="espt-restricted-state">
          <span className="espt-restricted-state__icon" aria-hidden="true">
            <Lock size={20} />
          </span>
          <h3 className="espt-restricted-state__title">Akses Terbatas</h3>
          <p className="espt-restricted-state__desc">
            Ringkasan pagu dan realisasi anggaran hanya tersedia untuk peran
            Kepala Badan, Verifikator Keuangan, dan Admin BPKAD.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card
      title="Realisasi Anggaran"
      subtitle={`TA ${data?.fiscalYear ?? 2026} • Belanja Perjalanan Dinas`}
      headerAction={
        <span className="espt-pill-navy">
          <Wallet size={13} />
          <span>{data ? `${data.realizationPercentage.toFixed(1).replace('.', ',')}%` : '—'}</span>
        </span>
      }
      className="espt-budget-card"
    >
      {isLoading || !data ? (
        <div className="espt-skeleton espt-skeleton--budget" />
      ) : (
        <div className="espt-budget-content">
          <div className="espt-budget-hero">
            <div className="espt-budget-hero__value">
              {formatCurrencyIDR(data.realizedBudget)}
            </div>
            <div className="espt-budget-hero__meta">
              dari total pagu <strong>{formatCompactIDR(data.totalBudget)}</strong>
            </div>
          </div>

          <div
            className="espt-progress-track"
            role="progressbar"
            aria-valuenow={data.realizationPercentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Persentase realisasi anggaran perjalanan dinas"
          >
            <div
              className="espt-progress-fill"
              style={{ width: `${Math.min(100, data.realizationPercentage)}%` }}
            />
          </div>

          <div className="espt-budget-summary-row">
            <div>
              <span className="espt-budget-summary-row__label">Sisa Pagu</span>
              <strong className="espt-budget-summary-row__val">
                {formatCompactIDR(data.remainingBudget)}
              </strong>
            </div>
            <div className="espt-budget-summary-row__right">
              <span className="espt-budget-summary-row__label">Total Pagu</span>
              <strong className="espt-budget-summary-row__val">
                {formatCompactIDR(data.totalBudget)}
              </strong>
            </div>
          </div>

          <div className="espt-budget-breakdown">
            {data.breakdown.map((item) => {
              const pct = Math.round((item.realized / item.allocated) * 100);
              return (
                <div key={item.id} className="espt-breakdown-item">
                  <div className="espt-breakdown-item__top">
                    <span className="espt-breakdown-item__name">
                      {item.category}
                    </span>
                    <span className="espt-breakdown-item__pct">{pct}%</span>
                  </div>
                  <div className="espt-breakdown-item__bar">
                    <div
                      className="espt-breakdown-item__fill"
                      style={{ width: `${Math.min(100, pct)}%` }}
                    />
                  </div>
                  <div className="espt-breakdown-item__sub">
                    <span>{formatCompactIDR(item.realized)}</span>
                    <span>Pagu {formatCompactIDR(item.allocated)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </Card>
  );
}
