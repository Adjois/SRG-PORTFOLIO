import { useState } from 'react';
import { Printer } from 'lucide-react';

const CREDIT_TABS = ['All', 'Film', 'Television', 'Theatre'];

/**
 * Clean editorial credit cards/rows with medium pills and printable CV trigger.
 */
export default function Credits({ credits }) {
  const [filter, setFilter] = useState('All');

  const filtered =
    filter === 'All'
      ? credits
      : credits.filter((item) => item.category === filter);

  return (
    <section id="credits" className="section screen-only">
      <div className="container">
        <div className="filter-bar">
          <div>
            <span className="eyebrow">Selected Credits</span>
            <h2 className="section-heading" style={{ marginBottom: 0 }}>
              Film, Television &amp; Stage
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
            <div className="filter-tabs" role="tablist" aria-label="Filter credits">
              {CREDIT_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab}
                  className={`filter-tab ${filter === tab ? 'filter-tab--active' : ''}`}
                  onClick={() => setFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="pill-btn pill-btn--outline"
              onClick={() => window.print()}
            >
              <Printer size={14} aria-hidden="true" />
              <span>Print CV</span>
            </button>
          </div>
        </div>

        <div className="credits-list">
          {filtered.map((credit, index) => (
            <div key={`${credit.title}-${index}`} className="credit-row">
              <div className="credit-row__year">{credit.year}</div>
              <div>
                <div className="credit-row__title">{credit.title}</div>
                <div className="credit-row__venue">{credit.directorOrVenue}</div>
              </div>
              <div className="credit-row__role">{credit.role}</div>
              <div className="credit-row__badge-wrap">
                <span className="credit-row__badge">{credit.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
