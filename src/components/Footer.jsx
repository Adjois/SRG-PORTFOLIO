import { Film, Instagram, Mail, Printer, Youtube } from 'lucide-react';

/**
 * Minimalist dark cinema footer with copyright, print-CV shortcut, and social icons.
 */
export default function Footer({ profile }) {
  const year = new Date().getFullYear();

  return (
    <footer className="cinema-footer screen-only">
      <div className="container cinema-footer__inner">
        <span>
          © {year} {profile.fullName}. All rights reserved.
        </span>

        <div className="cinema-footer__right">
          <button
            type="button"
            className="cinema-text-link"
            onClick={() => window.print()}
          >
            <Printer size={13} aria-hidden="true" />
            <span>Print CV</span>
          </button>

          <div className="cinema-nav__socials">
            <a href="#gallery" aria-label="Instagram / Stills">
              <Instagram size={14} aria-hidden="true" />
            </a>
            <a href="#showreel" aria-label="Showreel">
              <Youtube size={15} aria-hidden="true" />
            </a>
            <a href="#filmography" aria-label="Filmography">
              <Film size={14} aria-hidden="true" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Mail size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
