import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Film,
  Printer,
  Send,
  X,
} from 'lucide-react';

/**
 * Unified accessible modals for:
 * 1) Showreel video player
 * 2) Full 8-photo gallery lightbox
 * 3) Complete Filmography & Stage Credits (+ Print CV)
 * 4) Representation & Direct Contact inquiry form
 */
export function ShowreelModal({ showreel, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="cinema-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="cinema-modal-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="cinema-modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        {showreel.embedUrl ? (
          <div style={{ aspectRatio: '16 / 9', background: '#000' }}>
            <iframe
              src={showreel.embedUrl}
              title={showreel.title}
              style={{ width: '100%', height: '100%', border: 0 }}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="cinema-reel-placeholder">
            <Film size={34} style={{ color: 'var(--gold)' }} aria-hidden="true" />
            <h3>{showreel.title}</h3>
            <p>
              {showreel.description} Add your YouTube or Vimeo embed URL to{' '}
              <code>showreel.embedUrl</code> in <code>src/data/actorData.js</code>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function GalleryModal({ items, index, onChangeIndex, onClose }) {
  const item = items[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, items.length, onChangeIndex, onClose]);

  if (!item) return null;

  return (
    <div className="cinema-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="cinema-modal-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="cinema-modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <img src={item.src} alt={item.title} className="cinema-lightbox-img" />

        <div className="cinema-lightbox-bar">
          <div>
            <strong>{item.title}</strong>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              {item.caption} · {index + 1} / {items.length}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              className="cinema-icon-btn"
              aria-label="Previous photo"
              onClick={() => onChangeIndex((index - 1 + items.length) % items.length)}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="cinema-icon-btn"
              aria-label="Next photo"
              onClick={() => onChangeIndex((index + 1) % items.length)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CreditsModal({ credits, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="cinema-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="cinema-modal-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="cinema-modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div className="cinema-modal-head">
          <div>
            <span className="cinema-kicker">COMPLETE RESUME</span>
            <h2 className="cinema-heading-lg" style={{ margin: 0 }}>
              Stage &amp; Screen Credits
            </h2>
          </div>
          <button type="button" className="gold-pill-btn" onClick={() => window.print()}>
            <Printer size={14} aria-hidden="true" />
            <span>Print / Save CV</span>
          </button>
        </div>

        <div className="cinema-credits-list">
          {credits.map((c, idx) => (
            <div key={`${c.title}-${idx}`} className="cinema-credit-row">
              <span className="cinema-credit-year">{c.year}</span>
              <div>
                <div className="cinema-credit-title">{c.title}</div>
                <div className="cinema-credit-venue">{c.directorOrVenue}</div>
              </div>
              <div className="cinema-credit-role">{c.role}</div>
              <span className="cinema-credit-cat">{c.category}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContactModal({ profile, representation, onClose }) {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="cinema-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="cinema-modal-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="cinema-modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <span className="cinema-kicker">REPRESENTATION &amp; INQUIRIES</span>
        <h2 className="cinema-heading-lg" style={{ marginBottom: '20px' }}>
          Let&apos;s Connect
        </h2>

        <div className="cinema-contact-grid">
          <div className="cinema-rep-col">
            {representation.map((rep) => (
              <div key={rep.agency} className="cinema-rep-card">
                <div className="cinema-rep-div">{rep.division}</div>
                <div className="cinema-rep-agency">{rep.agency}</div>
                <div className="cinema-rep-meta">
                  {rep.agent} · {rep.location}
                </div>
                <div className="cinema-rep-meta" style={{ marginTop: '6px' }}>
                  {rep.email} · {rep.phone}
                </div>
              </div>
            ))}

            <div className="cinema-rep-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <div>
                <div className="cinema-rep-div">Direct Desk</div>
                <div style={{ fontSize: '0.9rem' }}>{profile.email}</div>
              </div>
              <button type="button" className="cinema-icon-btn" onClick={handleCopy} aria-label="Copy email">
                {copied ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>
          </div>

          <form
            className="cinema-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            {sent ? (
              <div className="cinema-form-sent">
                Thank you. Your inquiry has been recorded in this preview. Connect a
                form endpoint (e.g. Formspree) to route messages directly to{' '}
                <strong>{profile.email}</strong>.
              </div>
            ) : (
              <>
                <input type="text" required placeholder="Your Name / Casting Office" />
                <input type="email" required placeholder="Email Address" />
                <textarea rows={4} required placeholder="Project details, dates, or sides..." />
                <button type="submit" className="gold-pill-btn">
                  <span>Send Inquiry</span>
                  <Send size={13} aria-hidden="true" />
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
