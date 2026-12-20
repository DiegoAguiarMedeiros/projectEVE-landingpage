# AGENTS.md — projectEVE-landingpage

Guidance for AI coding agents working in `projectEVE-landingpage/` (public marketing landing page).

## Tech Stack

- **Core:** React 19, Vite 8 (SWC), TypeScript 5.7
- **UI & Motion:** MUI v6 (`@mui/material`, `@mui/icons-material`), Emotion, Iconify, Swiper 11, `@fontsource-variable/dm-sans`, `@fontsource/barlow`
- **Routing & i18n:** React Router 7, i18next / `react-i18next` (`pt`, `en`, `es`)
- **Code Quality:** ESLint (Airbnb + TypeScript + Prettier + Perfectionist), Prettier

## Commands

```bash
npm run dev                # Start Vite dev server
npm run dev:host           # Dev server accessible on local network
npm run build              # TypeScript check (tsc) + Vite production build
npm run start              # Preview production build on port 3040
npm run lint               # ESLint check
npm run lint:fix           # ESLint autofix
npm run fm:check           # Prettier check
npm run fm:fix             # Prettier autofix
```

## Directory Structure (`src/`)

```text
src/
├── pages/           # Main entry page (landing.tsx)
├── sections/        # Landing page sections:
│                    # navbar, hero, trust-bar, how-it-works, features,
│                    # feature-spotlight, mobile-app, security, pricing, testimonials,
│                    # faq, final-cta, footer
├── layouts/         # Page layout wrapper
├── shared/          # Cross-section reusable ui/ (Atomic Design: atoms, molecules, organisms)
├── hooks/           # Custom hooks
├── context/         # React contexts (e.g., theme/mode)
├── locales/         # i18n translations (pt, en, es)
├── theme/           # MUI theme configuration
└── global.css       # Base global styles
```

## Conventions & Rules

- **Static marketing focus:** No backend API dependency; CTAs link to the main app via `VITE_APP_URL` (defaults to `http://localhost:3039` in Docker).
- **Imports:** Always use the `src/` path alias and respect `eslint-plugin-perfectionist` import sorting.
- **Styling:** Use MUI `sx` prop and theme tokens; keep sections responsive across mobile, tablet, and desktop.
- **Translations:** Keep all marketing copy in `src/locales/` (`pt`, `en`, `es`) using `useTranslation()`.
- **Atomic Design:** Place shared UI primitives in `src/shared/ui/` organized into `atoms/`, `molecules/`, and `organisms/`, exported via barrel `index.ts` files.
- **Verification:** Run `npm run build`, `npm run lint`, and `npm run fm:check` after changes.
