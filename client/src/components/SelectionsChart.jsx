import { useState } from 'react';
import { Award } from 'lucide-react';

const DEFAULT_GROWTH = [
  { year: '2020', sainik: 47, rms: 4, rimc: 0, total: 51 },
  { year: '2021', sainik: 56, rms: 7, rimc: 0, total: 63 },
  { year: '2022', sainik: 77, rms: 8, rimc: 0, total: 85 },
  { year: '2023', sainik: 94, rms: 17, rimc: 0, total: 111 },
  { year: '2024', sainik: 97, rms: 21, rimc: 0, total: 118 },
  { year: '2025', sainik: 104, rms: 12, rimc: 1, total: 117 },
  { year: '2026', sainik: 100, rms: 18, rimc: 1, total: 119 },
];

export default function SelectionsChart({ rows = DEFAULT_GROWTH, title = 'Our Selections Growth (2020–2026)' }) {
  const [mode, setMode] = useState('stacked');
  const [selectedYear, setSelectedYear] = useState('2026');

  const data = rows?.length ? rows : DEFAULT_GROWTH;
  const active = data.find((r) => r.year === selectedYear) || data[data.length - 1];
  const maxTotal = 140;
  const maxSingle = 115;

  return (
    <section className="growth-band" id="tpc-sgc">
      <div className="container">
        <div className="growth-top">
        <div>
          <span className="kicker">
            <Award size={14} aria-hidden="true" />
            1000+ Selections in Last 10 Years
          </span>
          <h2 className="section-title" style={{ marginBottom: '0.45rem' }}>
            {title}
          </h2>
          <p className="section-subtitle">
            Verified year-wise selections across Sainik School (AISSEE), RMS &amp; RIMC
          </p>
        </div>

        <div className="chart-mode-toggle" role="group" aria-label="Chart display mode">
          <button
            type="button"
            className={`chart-mode-btn ${mode === 'stacked' ? 'active' : ''}`}
            aria-pressed={mode === 'stacked'}
            onClick={() => setMode('stacked')}
          >
            Stacked
          </button>
          <button
            type="button"
            className={`chart-mode-btn ${mode === 'grouped' ? 'active' : ''}`}
            aria-pressed={mode === 'grouped'}
            onClick={() => setMode('grouped')}
          >
            Grouped
          </button>
        </div>
      </div>

      {/* Editorial KPI Line Cards */}
      <div className="kpi-line-grid">
        <div className="kpi-line-card" style={{ '--kpi-fill': '100%', '--kpi-color': '#ffffff' }}>
          <strong>664</strong>
          <span>2020–2026 Total Selections</span>
        </div>
        <div className="kpi-line-card" style={{ '--kpi-fill': '86%', '--kpi-color': '#89C496' }}>
          <strong>575</strong>
          <span>Sainik School (2020–26)</span>
        </div>
        <div className="kpi-line-card" style={{ '--kpi-fill': '48%', '--kpi-color': '#EB9A3F' }}>
          <strong>87</strong>
          <span>RMS Selections (2020–26)</span>
        </div>
        <div className="kpi-line-card" style={{ '--kpi-fill': '22%', '--kpi-color': '#b8dec0' }}>
          <strong>2</strong>
          <span>RIMC Selections (2025–26)</span>
        </div>
      </div>

      <div className="chart-stage">
        <div className="chart-readout-row">
          <div className="chart-legend" aria-label="Legend">
            <span className="legend-dot">
              <span className="legend-swatch" style={{ background: '#89C496' }} />
              Sainik School
            </span>
            <span className="legend-dot">
              <span className="legend-swatch" style={{ background: '#EB9A3F' }} />
              RMS
            </span>
            <span className="legend-dot">
              <span className="legend-swatch" style={{ background: '#ffffff' }} />
              RIMC
            </span>
          </div>
          <div className="chart-detail-pill" role="status" aria-live="polite">
            {active.year}: Total {active.total} (Sainik {active.sainik} | RMS {active.rms} | RIMC {active.rimc})
          </div>
        </div>

        <div className="chart-scroll">
          <div className="chart-bars-grid">
            {data.map((row) => {
              const isSelected = row.year === active.year;
              return (
                <button
                  key={row.year}
                  type="button"
                  className={`chart-col ${isSelected ? 'active' : ''}`}
                  aria-label={`${row.year}: Total ${row.total}, Sainik ${row.sainik}, RMS ${row.rms}, RIMC ${row.rimc}`}
                  onMouseEnter={() => setSelectedYear(row.year)}
                  onFocus={() => setSelectedYear(row.year)}
                  onClick={() => setSelectedYear(row.year)}
                >
                  <span className="chart-total-num">{row.total}</span>
                  {mode === 'stacked' ? (
                    <div className="chart-stack-wrap">
                      <div
                        className="chart-seg"
                        style={{
                          height: `${(row.sainik / maxTotal) * 84}%`,
                          background: '#89C496',
                        }}
                      />
                      <div
                        className="chart-seg"
                        style={{
                          height: `${(row.rms / maxTotal) * 84}%`,
                          background: '#EB9A3F',
                        }}
                      />
                      {row.rimc > 0 && (
                        <div
                          className="chart-seg"
                          style={{
                            height: `${Math.max(4, (row.rimc / maxTotal) * 84)}%`,
                            background: '#ffffff',
                          }}
                        />
                      )}
                    </div>
                  ) : (
                    <div className="chart-group-wrap">
                      <div
                        className="chart-seg"
                        style={{
                          height: `${(row.sainik / maxSingle) * 84}%`,
                          background: '#89C496',
                        }}
                      />
                      <div
                        className="chart-seg"
                        style={{
                          height: `${Math.max(3, (row.rms / maxSingle) * 84)}%`,
                          background: '#EB9A3F',
                        }}
                      />
                      <div
                        className="chart-seg"
                        style={{
                          height: row.rimc > 0 ? '8%' : '0%',
                          background: '#ffffff',
                        }}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
          <div className="chart-year-row">
            {data.map((row) => (
              <span
                key={row.year}
                className="chart-year-label"
                style={{ color: row.year === active.year ? 'var(--gold-400)' : undefined }}
              >
                {row.year}
              </span>
            ))}
          </div>
        </div>

        <p style={{ margin: '0.85rem 0 0', fontSize: '0.78rem', color: 'rgba(220,232,248,0.68)' }}>
          Hover or tap any year bar to inspect exact exam-wise selections (Swipe horizontally on small screens).
        </p>
      </div>
      </div>
    </section>
  );
}
