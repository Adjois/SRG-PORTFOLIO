import { useState } from 'react';
import { Film, Instagram, Mail, Menu, Moon, Sun, X, Youtube } from 'lucide-react';

/**
 * Reference-matched top navigation: spaced serif brand on the left,
 * centered section links, and social icons + Light/Dark mood toggle on the right.
 */
export default function Navbar({ profile, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isLight = theme === 'light';

  const navItems = [
    { label: 'Home', href: '#top', active: true },
    { label: 'About', href: '#about' },
    { label: 'Filmography', href: '#filmography' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Showreel', href: '#showreel' },
    { label: 'Awards', href: '#awards' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="cinema-nav screen-only">
      <div className="container cinema-nav__inner">
        <a href="#top" className="cinema-nav__brand" aria-label={profile.fullName}>
          {profile.brandWordmark}
        </a>

        <nav className="cinema-nav__links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`cinema-nav__link ${
                item.active ? 'cinema-nav__link--active' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="cinema-nav__right">
          <div className="cinema-nav__socials" aria-label="Social links">
            <a href="#gallery" aria-label="Instagram / Stills">
              <Instagram size={14} aria-hidden="true" />
            </a>
            <a href="#showreel" aria-label="YouTube / Showreel">
              <Youtube size={15} aria-hidden="true" />
            </a>
            <a href="#filmography" aria-label="Filmography">
              <Film size={14} aria-hidden="true" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Mail size={14} aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            className="mood-toggle"
            onClick={onToggleTheme}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            aria-pressed={isLight}
            title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {isLight ? (
              <Moon size={13} aria-hidden="true" />
            ) : (
              <Sun size={13} aria-hidden="true" />
            )}
            <span>{isLight ? 'Dark' : 'Light'}</span>
          </button>

          <button
            type="button"
            className="cinema-nav__toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="cinema-mobile-menu" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="cinema-nav__link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
