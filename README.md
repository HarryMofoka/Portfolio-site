# harry.dev — Harry Mofoka Portfolio

A multi-page developer portfolio built with **React 18**, **TypeScript**, **Vite 6**, **React Router v7**, **Three.js**, **Framer Motion**, and **Tailwind CSS**.

## Features

- **5-Theme Glassmorphic System:** Switch between `Light`, `Glass Aurora`, `Midnight Gold`, and `Cyber Neon` via the accessible `ThemeSwitcher`, plus a secret Konami-Code `Matrix` mode that synchronizes `MatrixRain` and 15x `ThreeBackground` overclocking.
- **Interactive 3D Background:** Custom Three.js TorusKnot and spark particle system with mouse parallax, zero vertical drift, GPU resource disposal, `prefers-reduced-motion` support, and WebGL fallback.
- **Filterable Work Showcase (`/work`):** Filter projects by category or technology tag with links to real repositories.
- **Interactive Terminal & Easter Eggs (`/about`):** Run `help`, `whoami`, `skills`, `contact`, `clear`, or `sudo rm -rf /` (with one-click `Restore System` / `Escape` recovery).
- **Direct Contact Form (`/contact`):** Validated inquiry form supporting `VITE_CONTACT_ENDPOINT` or local `localStorage` persistence alongside LinkedIn, Email, and GitHub cards.
- **SEO, Fonts & SPA Routing:** Loads `Geist` and `Geist Mono`, includes favicon, Open Graph/Twitter metadata, `robots.txt`, `sitemap.xml`, and `vercel.json` SPA rewrites.

## Getting Started

```bash
npm install
cp .env.example .env # optional: configure VITE_CONTACT_ENDPOINT
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run typecheck` | Run strict TypeScript check (`tsc --noEmit`) |
| `npm test` | Run automated Node test suite (`tests/portfolio.test.mjs`) |
| `npm run build` | Typecheck (`tsc -b`) and build production bundle into `dist/` |
| `npm run preview` | Preview production build |

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the module map.

## License

[MIT](LICENSE)
