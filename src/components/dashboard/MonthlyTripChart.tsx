import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { Card } from '../common/Card';
import type { ChartPeriod, MonthlyTripStatDto } from '../../types/dashboard.types';

interface MonthlyTripChartProps {
  data: MonthlyTripStatDto[];
  period: ChartPeriod;
  onPeriodChange: (period: ChartPeriod) => void;
  isLoading?: boolean;
  subtitle?: string;
}

const PERIOD_LABELS: Record<ChartPeriod, string> = {
  SEMESTER_1: 'Semester I (Jan–Jun)',
  SEMESTER_2: 'Semester II (Jul–Des)',
  TAHUNAN: 'Sepanjang Tahun 2026',
};

export function MonthlyTripChart({
  data,
  period,
  onPeriodChange,
  isLoading = false,
  subtitle = 'Perbandingan jumlah SPT dan pegawai yang melakukan perjalanan dinas',
}: MonthlyTripChartProps) {
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);

  const rawMax = data.reduce(
    (max, item) => Math.max(max, item.sptCount, item.employeeCount),
    0,
  );
  const scaleMax = Math.max(20, Math.ceil(rawMax / 20) * 20);
  const yTicks = [
    scaleMax,
    Math.round(scaleMax * 0.75),
    Math.round(scaleMax * 0.5),
    Math.round(scaleMax * 0.25),
    0,
  ];

  const headerAction = (
    <label className="espt-select-wrap">
      <Calendar size={14} className="espt-select-wrap__icon" />
      <select
        className="espt-select"
        value={period}
        onChange={(event) => onPeriodChange(event.target.value as ChartPeriod)}
        aria-label="Pilih periode grafik perjalanan dinas"
      >
        {(Object.keys(PERIOD_LABELS) as ChartPeriod[]).map((key) => (
          <option key={key} value={key}>
            {PERIOD_LABELS[key]}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <Card
      title="Grafik Perjalanan Dinas per Bulan"
      subtitle={subtitle}
      headerAction={headerAction}
      className="espt-chart-card"
    >
      <div className="espt-chart-legend">
        <span className="espt-legend-item">
          <span className="espt-legend-swatch espt-legend-swatch--gold" />
          Jumlah SPT
        </span>
        <span className="espt-legend-item">
          <span className="espt-legend-swatch espt-legend-swatch--navy" />
          Pegawai Dinas
        </span>
      </div>

      {isLoading ? (
        <div className="espt-skeleton espt-skeleton--chart" />
      ) : (
        <div className="espt-chart-area" role="img" aria-label="Grafik batang perjalanan dinas per bulan">
          <div className="espt-chart-yaxis" aria-hidden="true">
            {yTicks.map((tick) => (
              <span key={tick} className="espt-chart-yaxis__tick">
                {tick}
              </span>
            ))}
          </div>

          <div className="espt-chart-plot">
            <div className="espt-chart-gridlines" aria-hidden="true">
              {yTicks.map((tick) => (
                <div key={tick} className="espt-chart-gridline" />
              ))}
            </div>

            <div className="espt-chart-bars">
              {data.map((item) => {
                const sptHeight = Math.max(4, (item.sptCount / scaleMax) * 100);
                const empHeight = Math.max(
                  4,
                  (item.employeeCount / scaleMax) * 100,
                );
                const isHovered = hoveredMonth === item.month;

                return (
                  <div
                    key={item.month}
                    className="espt-chart-col"
                    onMouseEnter={() => setHoveredMonth(item.month)}
                    onMouseLeave={() => setHoveredMonth(null)}
                  >
                    {isHovered && (
                      <div className="espt-chart-tooltip">
                        <div className="espt-chart-tooltip__title">
                          {item.month} 2026
                        </div>
                        <div>SPT: {item.sptCount} dok</div>
                        <div>Pegawai: {item.employeeCount} org</div>
                        <div>Nota Dinas: {item.notaDinasCount} dok</div>
                      </div>
                    )}

                    <div className="espt-chart-bar-pair">
                      <div
                        className="espt-bar espt-bar--gold"
                        style={{ height: `${sptHeight}%` }}
                        title={`${item.month}: ${item.sptCount} SPT`}
                      />
                      <div
                        className="espt-bar espt-bar--navy"
                        style={{ height: `${empHeight}%` }}
                        title={`${item.month}: ${item.employeeCount} Pegawai`}
                      />
                    </div>
                    <span className="espt-chart-col__label">{item.month}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
