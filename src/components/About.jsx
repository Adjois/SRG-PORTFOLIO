import { useState } from 'react';
import { ArrowRight, ChevronUp } from 'lucide-react';

/**
 * Horizontal About Me band: rounded portrait on the left, serif bio & Know More
 * toggle in the middle, and 3 vertical gold-accented career stats on the right.
 */
export default function About({ profile, about }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="cinema-section screen-only">
      <div className="container">
        <div className="cinema-about__grid">
          <div className="cinema-about__photo-wrap">
            <img
              src={about.photoSrc}
              alt={about.photoAlt}
              className="cinema-about__photo"
            />
          </div>

          <div className="cinema-about__center">
            <span className="cinema-kicker">ABOUT ME</span>
            <h2 className="cinema-heading-lg">{about.heading}</h2>
            <p className="cinema-body">{profile.aboutSummary}</p>

            <button
              type="button"
              className="cinema-text-link"
              onClick={() => setExpanded((prev) => !prev)}
            >
              <span>{expanded ? 'Show Less' : 'Know More'}</span>
              {expanded ? (
                <ChevronUp size={15} aria-hidden="true" />
              ) : (
                <ArrowRight size={15} aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="cinema-about__stats">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="cinema-stat">
                <div className="cinema-stat__value">{stat.value}</div>
                <div className="cinema-stat__label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {expanded && (
          <div className="cinema-about__expanded">
            <div className="cinema-about__expanded-prose">
              {about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              <div className="cinema-vital-row">
                {profile.vitalStats.map((v) => (
                  <div key={v.label}>
                    <span className="cinema-vital-label">{v.label}</span>
                    <span className="cinema-vital-val">{v.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="cinema-about__expanded-panel">
              <h3>Conservatory &amp; Training</h3>
              <ul>
                {about.training.map((t) => (
                  <li key={t.institution}>
                    <strong>{t.institution}</strong> — {t.detail} ({t.year})
                  </li>
                ))}
              </ul>
              <h3 style={{ marginTop: '18px' }}>Special Skills</h3>
              <ul>
                {about.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
