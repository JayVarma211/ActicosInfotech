# Acticos Infotech LLP — website

A React + Vite marketing site for Acticos Infotech LLP: AI-native CPaaS positioning, a live product UI, GSAP motion, and internal pages for About, Team, Certificates, Careers, Contact, Newsroom, Privacy and Terms.

## Stack

- React 19 + React Router
- Vite 6
- GSAP + ScrollTrigger via `@gsap/react`
- Plain CSS (design tokens in `src/styles.css`)
- Fonts: Inter Tight, Instrument Serif, JetBrains Mono

## Run locally

```bash
cd client
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

Production build:

```bash
npm run build
npm run preview
```

## Deploy to Cloudflare (primary)

The site deploys as a Worker with static assets:

```bash
npx wrangler login   # once
npm run deploy       # vite build + wrangler deploy
```

`wrangler.jsonc` serves `./dist`, rewrites unknown paths to `index.html` so deep links work, and declares the `acticosinfotech.com` / `www.acticosinfotech.com` custom domains. `worker.mjs` runs first and 301-redirects `www` and `http` to the canonical URL. Pushing to `main` also deploys via `.github/workflows/deploy.yml`.

## Deploy to Vercel (alternative)

1. Push the repo to Git.
2. In Vercel, import the repo and set **Root Directory** to `client`.
3. Vercel reads `client/vercel.json` (`npm run build`, output `dist`).

The rewrite in `vercel.json` sends every path to `index.html`, so direct links like `/team` and `/newsroom` work.

## Structure

```
client/
  index.html            Vite entry + meta/fonts
  public/assets/        Acticos logo crops, dashboard capture, favicon
  src/App.jsx           Routes, shared layout, scroll handling
  src/components/       Header, Hero, Workflow, Channels, CTA, Footer…
  src/pages/            About, Team, Certificates, Careers, Contact, Newsroom, legal
  src/data.js           Navigation, channels, products, footer data
  src/styles.css        Design system + responsive rules
  src/pages/pages.css   Inner-page styles
```

## Notes

- Forms validate in the browser and open a pre-filled `mailto:` message to `support@acticosinfotech.com`; wire them to a CRM/API endpoint when one is available.
- Update the `og:url` and canonical metadata if the site is deployed on a different domain.
- Logo artwork is in `src/assets/images/logo.jpeg`; transparent header/footer crops live in `public/assets/`.
- Motion respects `prefers-reduced-motion`.
- All navigation and the mobile menu are keyboard accessible.
