import { ArrowRight, Play } from 'lucide-react';

/**
 * Split row matching the reference:
 * Left = 5-tile Gallery bento grid + "View More →"
 * Right = 16:9 Showreel card with centered glass Play button + duration
 */
export default function GalleryAndReel({
  gallery,
  showreel,
  onOpenGalleryAt,
  onOpenReel,
}) {
  const previewItems = gallery.slice(0, 5);

  return (
    <section className="cinema-section screen-only">
      <div className="container split-gallery-reel">
        {/* Gallery Bento */}
        <div id="gallery">
          <div className="cinema-section-head">
            <div className="cinema-section-head__left">
              <h2 className="cinema-section-title">GALLERY</h2>
              <span className="cinema-section-rule" aria-hidden="true" />
            </div>

            <button
              type="button"
              className="cinema-text-link"
              onClick={() => onOpenGalleryAt(0)}
            >
              <span>View More</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>

          <div className="bento-gallery">
            {previewItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`bento-tile ${idx === 0 ? 'bento-tile--lead' : ''}`}
                onClick={() => onOpenGalleryAt(idx)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="bento-tile__img"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Showreel Player Card */}
        <div id="showreel">
          <div className="cinema-section-head">
            <div className="cinema-section-head__left">
              <h2 className="cinema-section-title">SHOWREEL</h2>
              <span className="cinema-section-rule" aria-hidden="true" />
            </div>
          </div>

          <button
            type="button"
            className="reel-card"
            onClick={onOpenReel}
            aria-label="Play Showreel"
          >
            <img
              src={showreel.posterSrc}
              alt={showreel.title}
              loading="lazy"
              decoding="async"
              className="reel-card__img"
            />
            <div className="reel-card__scrim" />
            <span className="reel-card__play">
              <Play size={22} fill="currentColor" aria-hidden="true" />
            </span>
            <div className="reel-card__footer">
              <span>{showreel.label}</span>
              <span>{showreel.duration}</span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
