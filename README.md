# Shrikanth Ganesh — Actor Portfolio

A classic, editorial light-mode actor portfolio built with React and Vite. Designed with warm ivory surfaces (`#faf8f5`), deep charcoal typography (`#1a1917`), antique bronze accents (`#8c6d46`), and a dedicated 1-page printable CV layout.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Customizing Your Portfolio

1. **Personal Details, Bio, Showreel & Credits**: Edit [src/data/actorData.js](src/data/actorData.js).
   - Toggle sections on/off via `actorData.sections`.
   - Paste your YouTube or Vimeo embed URL into `showreel.embedUrl` to stream your reel in the modal player.
2. **Headshots & Production Stills**:
   - Replace the placeholder SVG files in `public/images/` (`headshot-primary.svg`, `headshot-theatrical.svg`, `still-film.svg`, `still-stage.svg`) with your real `.jpg` or `.webp` photography and update the corresponding paths in `src/data/actorData.js`.
3. **Printable Industry CV / Resume**:
   - Click **Print CV** in the navigation bar or **Print / PDF Resume** in the Credits section to export a clean, single-page actor resume using your browser's Print / Save as PDF dialog.
