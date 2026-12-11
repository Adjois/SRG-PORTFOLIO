import { ArrowRight } from 'lucide-react';

/**
 * 5-column vertical poster grid for Filmography with "View All Works" trigger.
 */
export default function Filmography({ filmography, onViewAll }) {
  return (
    <section id="filmography" className="cinema-section screen-only">
      <div className="container">
        <div className="cinema-section-head">
          <div className="cinema-section-head__left">
            <h2 className="cinema-section-title">FILMOGRAPHY</h2>
            <span className="cinema-section-rule" aria-hidden="true" />
          </div>

          <button type="button" className="cinema-text-link" onClick={onViewAll}>
            <span>View All Works</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>

        <div className="poster-grid">
          {filmography.map((item) => (
            <button
              key={item.title}
              type="button"
              className="poster-card"
              onClick={onViewAll}
            >
              <img
                src={item.posterSrc}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="poster-card__img"
              />
              <div className="poster-card__scrim" />
              <div className="poster-card__meta">
                <h3 className="poster-card__title">{item.title}</h3>
                <div className="poster-card__sub">
                  {item.category} · {item.year}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
