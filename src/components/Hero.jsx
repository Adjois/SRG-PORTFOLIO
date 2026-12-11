import { Play } from 'lucide-react';

/**
 * Full-bleed cinema hero with left editorial typography, gold italic emphasis,
 * pill showreel CTA, and dramatic portrait framed by a thin orbital ring.
 */
export default function Hero({ profile, hero, onOpenReel }) {
  return (
    <section id="top" className="cinema-hero screen-only">
      <div className="cinema-hero__backdrop" aria-hidden="true">
        <img src={hero.portraitSrc} alt="" className="cinema-hero__bg-img" />
        <div className="cinema-hero__scrim" />
        <div className="cinema-hero__orbital-ring" />
      </div>

      <div className="container cinema-hero__content">
        <div className="cinema-hero__left">
          <div className="cinema-eyebrow">
            <span className="cinema-eyebrow__line" aria-hidden="true" />
            <span>{profile.roleLine}</span>
          </div>

          <h1 className="cinema-hero__title">
            Bringing
            <br />
            Stories to <em>Life</em>
          </h1>

          <p className="cinema-hero__bio">{profile.heroBio}</p>

          <button
            type="button"
            className="gold-pill-btn"
            onClick={onOpenReel}
          >
            <span>Watch Showreel</span>
            <span className="gold-pill-btn__circle">
              <Play size={11} fill="currentColor" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
