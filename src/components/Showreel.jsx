import { useEffect, useState } from 'react';
import { Film, Play, X } from 'lucide-react';

/**
 * Editorial showreel presentation with scene breakdown selector
 * and an accessible video/slate modal player.
 */
export default function Showreel({ showreel, externalOpen, onExternalClose }) {
  const [activeChapterId, setActiveChapterId] = useState(
    showreel.chapters[0]?.id ?? ''
  );
  const [internalOpen, setInternalOpen] = useState(false);

  const playerOpen = externalOpen || internalOpen;
  const closePlayer = () => {
    setInternalOpen(false);
    if (onExternalClose) onExternalClose();
  };

  const activeChapter =
    showreel.chapters.find((c) => c.id === activeChapterId) ??
    showreel.chapters[0];

  useEffect(() => {
    if (!playerOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closePlayer();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [playerOpen]);

  return (
    <section id="showreel" className="section screen-only">
      <div className="container">
        <span className="eyebrow">Screen &amp; Stage Reel</span>
        <h2 className="section-heading">{showreel.title}</h2>
        <p className="section-lead">{showreel.summary}</p>

        <div className="reel__grid">
          <div className="reel__stage">
            <img
              src={showreel.posterSrc}
              alt={showreel.title}
              className="reel__poster"
            />
            <div className="reel__overlay">
              <span className="reel__badge">
                {activeChapter?.timecode} · {showreel.duration}
              </span>

              <button
                type="button"
                className="reel__play-btn"
                onClick={() => setInternalOpen(true)}
              >
                <Play size={15} fill="currentColor" aria-hidden="true" />
                <span>Play Selected Clip</span>
              </button>

              <div className="reel__caption-bar">
                <div>
                  <h3 className="reel__caption-title">{activeChapter?.title}</h3>
                  <div className="reel__caption-meta">
                    {activeChapter?.production} — {activeChapter?.role}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="reel__chapters" role="list" aria-label="Showreel chapters">
            {showreel.chapters.map((chapter) => {
              const isActive = chapter.id === activeChapter?.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  className={`chapter-card ${isActive ? 'chapter-card--active' : ''}`}
                  onClick={() => setActiveChapterId(chapter.id)}
                >
                  <div className="chapter-card__top">
                    <span>{chapter.timecode}</span>
                    <span>{chapter.role}</span>
                  </div>
                  <h3 className="chapter-card__title">{chapter.title}</h3>
                  <p className="chapter-card__desc">{chapter.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {playerOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeChapter?.title || showreel.title}
          onClick={closePlayer}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close showreel player"
              onClick={closePlayer}
            >
              <X size={18} />
            </button>

            {showreel.embedUrl ? (
              <div style={{ aspectRatio: '16 / 9', backgroundColor: '#111' }}>
                <iframe
                  src={showreel.embedUrl}
                  title={showreel.title}
                  style={{ width: '100%', height: '100%', border: 0 }}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div
                style={{
                  aspectRatio: '16 / 9',
                  backgroundColor: '#161513',
                  color: '#faf8f5',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: '32px',
                  gap: '12px',
                }}
              >
                <Film size={32} style={{ color: '#c5a57a' }} aria-hidden="true" />
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.8rem',
                    lineHeight: 1.2,
                  }}
                >
                  {activeChapter?.title}
                </div>
                <p
                  style={{
                    maxWidth: '46ch',
                    color: '#cbc4b9',
                    fontSize: '0.94rem',
                    margin: 0,
                  }}
                >
                  Add your YouTube or Vimeo embed link in{' '}
                  <code>src/data/actorData.js</code> (<code>showreel.embedUrl</code>)
                  to stream your reel directly inside this player.
                </p>
              </div>
            )}

            <div className="lightbox-footer">
              <div>
                <strong>{activeChapter?.title}</strong>
                <div style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                  {activeChapter?.production} · {activeChapter?.timecode}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
