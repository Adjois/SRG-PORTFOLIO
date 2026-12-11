import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const CATEGORIES = ['All', 'Headshots', 'Film & TV', 'Theatre'];

/**
 * Filterable headshots and production stills gallery with keyboard-accessible lightbox.
 */
export default function Gallery({ items }) {
  const [category, setCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filtered =
    category === 'All'
      ? items
      : items.filter((item) => item.category === category);

  const selectedItem =
    selectedIndex !== null ? filtered[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((idx) => (idx + 1) % filtered.length);
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((idx) => (idx - 1 + filtered.length) % filtered.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, filtered.length]);

  return (
    <section id="gallery" className="section section--alt screen-only">
      <div className="container">
        <div className="filter-bar">
          <div>
            <span className="eyebrow">Portfolio Photography</span>
            <h2 className="section-heading" style={{ marginBottom: 0 }}>
              Headshots &amp; Production Stills
            </h2>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter photography">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`filter-tab ${category === cat ? 'filter-tab--active' : ''}`}
                onClick={() => {
                  setCategory(cat);
                  setSelectedIndex(null);
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="gallery-grid">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-card ${
                item.aspect === 'portrait' ? 'gallery-card--portrait' : ''
              }`}
              onClick={() => setSelectedIndex(idx)}
            >
              <div className="gallery-card__media">
                <img
                  src={item.src}
                  alt={item.title}
                  className="gallery-card__img"
                />
              </div>
              <div className="gallery-card__meta">
                <span className="gallery-card__title">{item.title}</span>
                <span className="gallery-card__tag">{item.category}</span>
              </div>
              <div className="gallery-card__caption">{item.caption}</div>
            </button>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close image preview"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={18} />
            </button>

            <img
              src={selectedItem.src}
              alt={selectedItem.title}
              className="lightbox-image"
            />

            <div className="lightbox-footer">
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.35rem',
                    fontWeight: 500,
                  }}
                >
                  {selectedItem.title}
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                  {selectedItem.caption}
                </div>
              </div>

              {filtered.length > 1 && (
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    className="btn btn--outline"
                    style={{ padding: '8px 12px' }}
                    aria-label="Previous image"
                    onClick={() =>
                      setSelectedIndex(
                        (idx) => (idx - 1 + filtered.length) % filtered.length
                      )
                    }
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="btn btn--outline"
                    style={{ padding: '8px 12px' }}
                    aria-label="Next image"
                    onClick={() =>
                      setSelectedIndex((idx) => (idx + 1) % filtered.length)
                    }
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
