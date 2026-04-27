# Golden Number Compass

A playful symbolic reflection tool built with React, Vite and Tailwind CSS.

Golden Number Compass creates a local, browser-based reading from a name, birth date and intuitive answers. It blends numerology-inspired number patterns, prime numbers, phi, Fibonacci, archetype storytelling, a Gene Key inspired reflection layer and a Vedic-inspired planetary tone.

This is a symbolic reflection tool. It does not claim scientific, medical, psychological, financial or spiritual certainty.

## Features

- Guided input flow for name, birth date, intention and intuitive answers
- Golden Number calculation
- Digital root, prime/composite check, nearest prime, phi distance and Fibonacci resonance
- Top 3 archetype compass
- Original 64-theme Gene Key inspired reflection
- Symbolic Vedic-inspired planetary tone
- North Star sentence, mantra and four-direction compass model
- Copy reading
- Download Markdown
- Download printable HTML
- Print / Save as PDF through the browser
- Fully local: no backend, database, API or email

## Tech Stack

- React
- Vite
- Tailwind CSS
- JavaScript
- lucide-react icons

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
src/
  App.jsx
  components/
    CompassModel.jsx
    InputFlow.jsx
    Results.jsx
  utils/
    archetypes.js
    calculations.js
    geneKeyInspiredThemes.js
    planetaryTones.js
  main.jsx
  styles.css
```

## Important Notes

- The Vedic-inspired layer is symbolic only and does not calculate a real Vedic chart.
- A full Vedic chart would require exact birth time, birth place and astronomical calculation.
- The Gene Key inspired layer uses original simplified themes and is not an official Gene Keys calculation.
- The reading language is intentionally reflective, not deterministic.

## Future Ideas

- Backend
- Email delivery
- Stripe payment
- Real PDF generation
- Real Vedic chart calculation
- Official Gene Keys calculation if legally and technically appropriate
- Saved user readings
