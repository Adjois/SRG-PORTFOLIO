import { useEffect, useState } from 'react';
import { actorData } from './data/actorData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Filmography from './components/Filmography';
import GalleryAndReel from './components/GalleryAndReel';
import AwardsAndConnect from './components/AwardsAndConnect';
import Footer from './components/Footer';
import PrintableResume from './components/PrintableResume';
import {
  ContactModal,
  CreditsModal,
  GalleryModal,
  ShowreelModal,
} from './components/Modals';

/**
 * Root cinema-editorial portfolio for Shrikanth Ganesh.
 */
export default function App() {
  const {
    profile,
    hero,
    about,
    filmography,
    credits,
    gallery,
    showreel,
    awards,
    representation,
  } = actorData;

  const [reelOpen, setReelOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(null);
  const [creditsOpen, setCreditsOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('srg-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('srg-theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const sections = document.querySelectorAll('.cinema-section');
    if (!('IntersectionObserver' in window)) {
      sections.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <Navbar profile={profile} theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero
          profile={profile}
          hero={hero}
          onOpenReel={() => setReelOpen(true)}
        />

        <About profile={profile} about={about} />

        <Filmography
          filmography={filmography}
          onViewAll={() => setCreditsOpen(true)}
        />

        <GalleryAndReel
          gallery={gallery}
          showreel={showreel}
          onOpenGalleryAt={(idx) => setGalleryIndex(idx)}
          onOpenReel={() => setReelOpen(true)}
        />

        <AwardsAndConnect
          awards={awards}
          onOpenContact={() => setContactOpen(true)}
        />
      </main>

      <Footer profile={profile} />

      <PrintableResume
        profile={profile}
        about={about}
        credits={credits}
        representation={representation}
      />

      {reelOpen && (
        <ShowreelModal showreel={showreel} onClose={() => setReelOpen(false)} />
      )}
      {galleryIndex !== null && (
        <GalleryModal
          items={gallery}
          index={galleryIndex}
          onChangeIndex={setGalleryIndex}
          onClose={() => setGalleryIndex(null)}
        />
      )}
      {creditsOpen && (
        <CreditsModal credits={credits} onClose={() => setCreditsOpen(false)} />
      )}
      {contactOpen && (
        <ContactModal
          profile={profile}
          representation={representation}
          onClose={() => setContactOpen(false)}
        />
      )}
    </>
  );
}
