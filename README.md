# adalace website

React + Vite, bilingual (EN/ES), light/dark theme.

## Run locally
```
npm install
npm run dev
```

## Project structure
```
src/
  App.jsx              page composition, language + theme state
  config.js            email, LinkedIn, Formspree ID  <- edit this
  data/content.js      ALL copy in English and Spanish
  data/shared.js       clients list and team (names + photos)
  data/techs.js        tech logos (simple-icons paths)
  components/          one file per page section
  hooks/               usePersistentState, useReveal
  styles.css           design tokens + styles
```

## Before publishing
1. `src/config.js`: set `formspreeId` (free form at formspree.io), the LinkedIn URL and the email.
2. `src/data/shared.js`: replace the sample clients.
3. `src/data/content.js`: replace sample case studies, stats and testimonials (marked TODO).

## Deploy to GitHub Pages
1. Push this folder to a repo (branch `main`).
2. Repo → Settings → Pages → Source: **GitHub Actions**.
3. Every push to `main` builds and publishes the site (see `.github/workflows/deploy.yml`).
