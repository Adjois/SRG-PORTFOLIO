/**
 * Centralized portfolio data for Shrikanth Ganesh.
 * All photos reference the uploaded actor photography in public/images/.
 */

export const actorData = {
  profile: {
    brandWordmark: 'SHRIKANTH GANESH',
    fullName: 'Shrikanth Ganesh',
    shortName: 'Shrikanth Ganesh',
    roleLine: 'ACTOR · PERFORMER · STORYTELLER',
    subtitle: 'Stage & Screen Actor',
    union: 'SAG-AFTRA · Actors’ Equity',
    locations: 'New York · London',
    email: 'inquiries@shrikanthganesh.example',
    heroBio:
      'A versatile actor, passionate about bringing depth, emotion and authenticity to every role.',
    aboutSummary:
      'I’m an actor who believes in the power of stories — whether it’s a big screen drama, an intimate character study, or repertory theatre. With classical conservatory training and a deep commitment to craft, I strive to bring stillness, truth, and emotional clarity to every frame.',
    stats: [
      { value: '15+', label: 'Projects' },
      { value: '5+', label: 'Years in Industry' },
      { value: '3', label: 'Awards' },
    ],
    vitalStats: [
      { label: 'Playing Age', value: '28 – 36' },
      { label: 'Height', value: '6\' 0" (183 cm)' },
      { label: 'Eyes / Hair', value: 'Hazel / Dark Brown' },
      { label: 'Vocal Range', value: 'Baritone (G2 – G4)' },
      { label: 'Languages', value: 'English, French' },
    ],
  },

  hero: {
    portraitSrc: '/images/1.56.1_1.56.1.png',
    portraitAlt: 'Shrikanth Ganesh — Night rain film still',
  },

  about: {
    photoSrc: '/images/1.21.1_1.21.1.png',
    photoAlt: 'Shrikanth Ganesh — Candid smiling portrait',
    heading: 'Shrikanth Ganesh',
    paragraphs: [
      'Born and raised between Boston and London, Shrikanth Ganesh began on repertory stages before transitioning to independent feature work. Across his career, his performances have gravitated toward morally complex characters, period drama, and contemporary literary adaptations.',
      'Following conservatory training in classical text and movement, he spent three seasons in regional and Off-West End productions of Chekhov, Ibsen, and Shakespeare—an anchor that continues to inform his restrained, attentive work in front of the camera.',
    ],
    training: [
      {
        institution: 'Guildhall Conservatory Intensive',
        detail: 'MFA Acting · Classical Text & Screen Craft',
        year: '2019',
      },
      {
        institution: 'William Esper Studio, New York',
        detail: 'Two-Year Meisner Technique Program',
        year: '2016',
      },
      {
        institution: 'BADA — Oxford Midsummer Program',
        detail: 'Shakespearean Verse & Rhetoric',
        year: '2015',
      },
    ],
    skills: [
      'Dialects: RP, Estuary, Standard American, Boston, Irish, French',
      'Stage Combat: BADC Standard (Unarmed, Rapier & Dagger)',
      'Music: Classical Piano (Grade 7), Acoustic Guitar',
      'Movement: Period Dance, Alexander Technique, Horseback Riding',
    ],
  },

  // 5 poster cards displayed in the Filmography row
  filmography: [
    {
      title: 'The Rain at Ostend',
      category: 'Feature Film',
      year: '2025',
      role: 'Julian Mercer (Lead)',
      directorOrVenue: 'Dir. Claire Beaumont · Beaconhouse Films',
      posterSrc: '/images/WhatsApp Image 2026-07-01 at 8.47.20 PM.jpeg',
    },
    {
      title: 'Paper Alibi',
      category: 'Limited Series',
      year: '2025',
      role: 'ADA Marcus Bell (Recurring)',
      directorOrVenue: 'Dir. Hannah Reid · Meridian / AMC+',
      posterSrc: '/images/1.65.2_1.65.2 (1).png',
    },
    {
      title: 'The Glass Ledger',
      category: 'Repertory Stage',
      year: '2024',
      role: 'Thomas Hale (Lead)',
      directorOrVenue: 'St. James Repertory · Dir. Eleanor Shaw',
      posterSrc: '/images/WhatsApp Image 2026-07-01 at 8.47.24 PM (1).jpeg',
    },
    {
      title: 'Letters Before Dawn',
      category: 'Short Film',
      year: '2023',
      role: 'Henryk (Principal)',
      directorOrVenue: 'Dir. Sofia Lindqvist · Official Selection, BFI',
      posterSrc: '/images/1.15.1_1.15.1.png',
    },
    {
      title: 'A Quiet Measure',
      category: 'Feature Film',
      year: '2023',
      role: 'Dr. Arthur Vance (Supporting)',
      directorOrVenue: 'Dir. Daniel Okafor · Northlight Pictures',
      posterSrc: '/images/WhatsApp Image 2026-07-01 at 8.47.24 PM.jpeg',
    },
  ],

  // Full credit list for the "View All Works" modal and printable 1-page CV
  credits: [
    {
      category: 'Film',
      year: '2025',
      title: 'The Rain at Ostend',
      role: 'Julian Mercer (Lead)',
      directorOrVenue: 'Dir. Claire Beaumont · Beaconhouse Films',
    },
    {
      category: 'Film',
      year: '2024',
      title: 'A Quiet Measure',
      role: 'Dr. Arthur Vance (Supporting)',
      directorOrVenue: 'Dir. Daniel Okafor · Northlight Pictures',
    },
    {
      category: 'Film',
      year: '2023',
      title: 'Letters Before Dawn',
      role: 'Henryk (Principal)',
      directorOrVenue: 'Dir. Sofia Lindqvist · Official Selection, BFI',
    },
    {
      category: 'Television',
      year: '2025',
      title: 'Paper Alibi',
      role: 'ADA Marcus Bell (Recurring, 4 Eps)',
      directorOrVenue: 'Dir. Hannah Reid · Meridian / AMC+',
    },
    {
      category: 'Television',
      year: '2023',
      title: 'The Harbour Ward',
      role: 'Inspector Finch (Guest Star)',
      directorOrVenue: 'Dir. Tomàs Navarro · BBC / Masterpiece',
    },
    {
      category: 'Theatre',
      year: '2024',
      title: 'The Glass Ledger',
      role: 'Thomas Hale',
      directorOrVenue: 'St. James Repertory · Dir. Eleanor Shaw',
    },
    {
      category: 'Theatre',
      year: '2022',
      title: 'Uncle Vanya',
      role: 'Dr. Mikhail Astrov',
      directorOrVenue: 'Hartford Stage Collective · Dir. Peter Vance',
    },
    {
      category: 'Theatre',
      year: '2021',
      title: 'Measure for Measure',
      role: 'Angelo',
      directorOrVenue: 'Riverside Classic Theatre · Dir. Miriam Cole',
    },
  ],

  gallery: [
    {
      id: 'g-1',
      src: '/images/WhatsApp Image 2026-07-01 at 8.47.20 PM.jpeg',
      title: 'Midnight Rain Still',
      caption: 'Dramatic location feature still',
    },
    {
      id: 'g-2',
      src: '/images/1.15.1_1.15.1.png',
      title: 'Boardroom Character Study',
      caption: 'Tailored suit film still',
    },
    {
      id: 'g-3',
      src: '/images/1.21.1_1.21.1.png',
      title: 'Warm Dialogue Close-Up',
      caption: 'Natural light feature frame',
    },
    {
      id: 'g-4',
      src: '/images/WhatsApp Image 2026-07-01 at 8.47.24 PM (1).jpeg',
      title: 'Rugged Character Look',
      caption: 'Contemporary outdoor portrait',
    },
    {
      id: 'g-5',
      src: '/images/WhatsApp Image 2026-07-01 at 8.47.24 PM.jpeg',
      title: 'Sunlit Candid Portrait',
      caption: 'Casual editorial session',
    },
    {
      id: 'g-6',
      src: '/images/1.56.1_1.56.1.png',
      title: 'Widescreen Night Scene',
      caption: '2.39:1 cinema production still',
    },
    {
      id: 'g-7',
      src: '/images/1.65.2_1.65.2 (1).png',
      title: 'Rain Window Study',
      caption: 'Intimate vehicle scene frame',
    },
  ],

  showreel: {
    embedUrl: '',
    posterSrc: '/images/1.65.2_1.65.2 (1).png',
    label: 'Watch My Showreel',
    duration: '02:14',
    title: '2026 Dramatic & Theatrical Showreel',
    description:
      'Selected scenes from "The Rain at Ostend", "Paper Alibi", and repertory stage performances.',
  },

  awards: [
    {
      title: 'Best Actor (Feature Film)',
      event: 'Beacon Film Festival',
      year: '2025',
    },
    {
      title: 'Critics’ Spotlight Award',
      event: 'London Stage Guild',
      year: '2024',
    },
    {
      title: 'Special Jury Mention',
      event: 'Indie Cinema Awards',
      year: '2023',
    },
  ],

  representation: [
    {
      division: 'Theatrical & Film',
      agency: 'Whitmore & Vance Associates',
      agent: 'Catherine Whitmore',
      location: 'New York · Los Angeles',
      email: 'theatrical@whitmorevance.example',
      phone: '+1 (212) 555-0148',
    },
    {
      division: 'UK & Europe',
      agency: 'Aldwych Artists Management',
      agent: 'Oliver Bennett',
      location: 'London, UK',
      email: 'oliver@aldwychartists.example',
      phone: '+44 20 7946 0192',
    },
  ],
};
