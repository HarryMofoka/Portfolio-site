# harry.dev — Portfolio Architecture

## Overview

Personal developer portfolio built with **React 18**, **TypeScript (strict + `noUnusedLocals`/`noUnusedParameters`)**, **Vite 6**, **React Router v7**, **Three.js**, **Framer Motion**, and **Tailwind CSS 3**.

## Module Map

| Path | Responsibility |
| --- | --- |
| `src/App.tsx` | Multi-page React Router v7 routes (`/`, `/about`, `/work`, `/services`, `/contact`, and `*` 404) wrapped in `<MotionConfig reducedMotion="user">` and `<ThemeProvider>`. |
| `src/context/ThemeContext.tsx` | Global theme persistence (`light`, `glass`, `midnight`, `cyber`, and secret Konami-unlocked `matrix`) synchronized with `MatrixRain` and `ThreeBackground` speed multipliers. |
| `src/components/three/ThreeBackground.tsx` | Interactive 3D TorusKnot + anchored spark particles (`baseY` bobbing with zero drift), dynamic resize parallax bounds, `prefers-reduced-motion` support, and graceful WebGL fallback. |
| `src/components/layout/Navbar.tsx` | Responsive header and theme-contrast-safe mobile navigation dialog (`role="dialog"`, `Escape` close). |
| `src/hooks/useLensMagnify.ts` | Route- and resize-aware iOS-style glass rail lens magnification hook. |
| `src/components/ui/Terminal.tsx` | Interactive command terminal (`help`, `whoami`, `skills`, `contact`, `clear`, `sudo rm -rf /`) without scroll-hijacking `autoFocus`. |
| `src/components/ui/SiteWipe.tsx` | Playful simulated wipe easter egg with `Restore System` button and `Escape` recovery. |
| `src/pages/WorkPage.tsx` | Filterable project showcase (category & tech tags) linking to real GitHub repositories. |
| `src/pages/ContactPage.tsx` | Validated direct message form (`VITE_CONTACT_ENDPOINT` or offline `localStorage` fallback + honeypot), contact cards, and FAQs. |
| `vercel.json` | SPA fallback rewrite routing deep links to `/index.html`. |
