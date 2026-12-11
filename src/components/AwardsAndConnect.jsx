import { ArrowRight } from 'lucide-react';

/**
 * Clean festival-style laurel wreath with two outer leaf arcs
 * leaving a wide, unobstructed center for the award text.
 */
function LaurelWreath() {
  const leftLeaves = [
    { cx: 34, cy: 100, rot: -52 },
    { cx: 24, cy: 88, rot: -42 },
    { cx: 18, cy: 74, rot: -30 },
    { cx: 15, cy: 59, rot: -16 },
    { cx: 16, cy: 44, rot: -2 },
    { cx: 21, cy: 30, rot: 14 },
    { cx: 29, cy: 18, rot: 30 },
    { cx: 42, cy: 96, rot: -25 },
    { cx: 33, cy: 82, rot: -14 },
    { cx: 27, cy: 67, rot: -2 },
    { cx: 25, cy: 52, rot: 12 },
    { cx: 27, cy: 37, rot: 26 },
    { cx: 33, cy: 24, rot: 40 },
  ];

  return (
    <svg
      className="laurel-svg"
      viewBox="0 0 240 120"
      fill="none"
      aria-hidden="true"
    >
      {/* Left branch stem & leaves */}
      <path
        d="M46 106 C24 90 16 56 32 18"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.85"
      />
      {leftLeaves.map((leaf, i) => (
        <path
          key={`l-${i}`}
          d="M0 -6 C3.5 -3 3.5 3 0 6 C-3.5 3 -3.5 -3 0 -6 Z"
          fill="currentColor"
          transform={`translate(${leaf.cx}, ${leaf.cy}) rotate(${leaf.rot})`}
        />
      ))}

      {/* Right branch mirrored */}
      <g transform="translate(240, 0) scale(-1, 1)">
        <path
          d="M46 106 C24 90 16 56 32 18"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.85"
        />
        {leftLeaves.map((leaf, i) => (
          <path
            key={`r-${i}`}
            d="M0 -6 C3.5 -3 3.5 3 0 6 C-3.5 3 -3.5 -3 0 -6 Z"
            fill="currentColor"
            transform={`translate(${leaf.cx}, ${leaf.cy}) rotate(${leaf.rot})`}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Split bottom band: Awards & Recognition with 3 festival laurel wreaths on the left,
 * and atmospheric "Let's Connect" banner with Contact Me button on the right.
 */
export default function AwardsAndConnect({ awards, onOpenContact }) {
  return (
    <section id="awards" className="cinema-section screen-only">
      <div className="container split-awards-connect">
        <div>
          <div className="cinema-section-head">
            <div className="cinema-section-head__left">
              <h2 className="cinema-section-title cinema-section-title--gold">
                AWARDS &amp; RECOGNITION
              </h2>
              <span className="cinema-section-rule cinema-section-rule--fade" aria-hidden="true" />
            </div>
          </div>

          <div className="awards-row">
            {awards.map((award) => (
              <div key={award.title} className="award-laurel">
                <LaurelWreath />
                <div className="award-laurel__content">
                  <div className="award-laurel__title">{award.title}</div>
                  <div className="award-laurel__event">{award.event}</div>
                  <div className="award-laurel__year">{award.year}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="contact" className="connect-banner">
          <img
            src="/images/still-suit.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="connect-banner__bg"
          />
          <div className="connect-banner__scrim" />
          <div className="connect-banner__content">
            <h2 className="cinema-section-title" style={{ marginBottom: '6px' }}>
              LET&apos;S CONNECT
            </h2>
            <p className="connect-banner__sub">
              For collaborations, projects or enquiries.
            </p>
            <button
              type="button"
              className="gold-pill-btn"
              onClick={onOpenContact}
            >
              <span>Contact Me</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
