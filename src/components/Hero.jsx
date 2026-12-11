import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

/**
 * Full-bleed cinema hero with staggered editorial fade-in,
 * high-priority preloaded portrait, and thin orbital ring.
 */
export default function Hero({ profile, hero, onOpenReel }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (imgRef.current?.complete) {
      setImgLoaded(true);
    }
  }, []);

  return (
    <section id="top" className="cinema-hero screen-only">
      <div className="cinema-hero__backdrop" aria-hidden="true">
        <img
          ref={imgRef}
          src={hero.portraitSrc}
          alt=""
          fetchPriority="high"
          decoding="async"
          onLoad={() => setImgLoaded(true)}
          className={`cinema-hero__bg-img ${
            imgLoaded ? 'cinema-hero__bg-img--loaded' : ''
          }`}
        />
        <div className="cinema-hero__scrim" />
        <div className="cinema-hero__orbital-ring" />
      </div>

      <div className="container cinema-hero__content">
        <div className="cinema-hero__left">
          <div className="cinema-eyebrow hero-fade hero-fade--1">
            <span className="cinema-eyebrow__line" aria-hidden="true" />
            <span>{profile.roleLine}</span>
          </div>

          <h1 className="cinema-hero__title hero-fade hero-fade--2">
            Bringing
            <br />
            Stories to <em>Life</em>
          </h1>

          <p className="cinema-hero__bio hero-fade hero-fade--3">{profile.heroBio}</p>

          <button
            type="button"
            className="gold-pill-btn hero-fade hero-fade--4"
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
