# Antriksh Dubey Portfolio

Production-ready personal portfolio for Antriksh Dubey, built with React, TypeScript and Vite.

The design is an original Western-inspired interface using custom CSS, typography, route-map layouts, paper textures and dossier-style cards. It does not contain official Red Dead Redemption, Rockstar Games, extracted game fonts, screenshots, music, fan artwork or trademarked assets.

# Portfolio

portfolio-vnzj.onrender.com

## Stack

- React
- TypeScript
- Vite
- Framer Motion
- Lucide React
- Vitest and React Testing Library
- Plain global CSS with design tokens

## Structure

```text
src/
  data/
  styles/
  types/
  App.tsx
  main.tsx
public/
  Antriksh_Dubey_Resume.pdf
  favicon.svg
  manifest.webmanifest
  og.svg
  robots.txt
tests/
  portfolio.test.tsx
  setup.ts
```

## Local Setup

```bash
npm install
npm run dev
```

## Commands

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run preview
```

## Environment Variables

Copy `.env.example` to `.env` when configuring local form handling.

```text
VITE_FORMSPREE_ENDPOINT=
VITE_CANONICAL_URL=https://example.com/
```

When `VITE_FORMSPREE_ENDPOINT` is empty, the contact form validates fields and then falls back to an email link. It does not show a false success message.

## Updating Content

- Profile, education, experience and skills: `src/data/portfolio.ts`
- GitHub projects: `src/data/projects.ts`
- Research cards, process trail and architecture stages: `src/data/research.ts`
- Resume file: replace `public/Antriksh_Dubey_Resume.pdf`

Project cards should only use verified repositories. Forks should not be presented as original work. Research items must not use a published status unless a future source conclusively verifies that status.

## Render Deployment

Render static-site settings:

- Build command: `npm ci && npm run build`
- Publish directory: `dist`

`render.yaml` is included for static deployment and SPA fallback.

## Accessibility and Performance

The site includes semantic sections, descriptive links, visible focus states, mobile tap targets, form error alerts, reduced-motion support and responsive layouts down to 320px. Decorative effects are implemented with CSS and small SVG assets to avoid heavy media.

## Verified Project Sources

Featured project descriptions were based on public GitHub metadata and README/source structure for:

- Shopify AI Automation POC
- SHL Assessment Recommender
- Multimodal Eating Disorder Meme Analysis
- HeartGuard ECG Image Analysis
- LLM-based RAG Search
- Comment Analyst

Metrics, publication claims, acceptance claims and unresolved dataset counts were intentionally omitted where the supplied brief required conservative public wording.
