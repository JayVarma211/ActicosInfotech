# Acticos Infotech LLP — Website

Marketing website for Acticos Infotech LLP: AI-native CPaaS positioning, a live product UI, GSAP motion, and pages for About, Team, Certificates, Careers, Contact, Newsroom, the platform/service verticals, and legal content.

**Live:** https://acticosinfotech.com  (also https://acticos-web.digitalmrk990.workers.dev)

## Stack

- React 19 + React Router 7
- Vite 6
- GSAP + ScrollTrigger via `@gsap/react`
- Plain CSS (design tokens in `client/src/styles.css`)
- Fonts: Inter Tight, Instrument Serif, JetBrains Mono

## Repository layout

```
client/           React + Vite front end (the deployed site)
  src/            components, pages, data, styles
  public/         logos, dashboard capture, favicons, fonts
  wrangler.jsonc  Cloudflare Workers static-assets config
server/           reserved for a future API
.github/workflows/deploy.yml   auto-deploy to Cloudflare on push to main
```

## Run locally

```bash
cd client
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

```bash
cd client
npm run build      # production build to client/dist
npm run preview    # preview the build locally
```

## Deploy to Cloudflare

The site is deployed as a Cloudflare Worker with static assets (no server process needed). `client/wrangler.jsonc` points at `./dist`, uses `single-page-application` not-found handling so deep links such as `/team` or `/services/design-creative` resolve to `index.html`, and declares the custom domains. `client/worker.mjs` runs before the assets and 301-redirects `www.` and `http://` requests to `https://acticosinfotech.com`.

Manual deploy:

```bash
cd client
npx wrangler login   # once
npm run deploy       # build + wrangler deploy
```

Production URL: https://acticosinfotech.com
Worker URL: https://acticos-web.digitalmrk990.workers.dev

### Automatic deploys from GitHub

`.github/workflows/deploy.yml` builds and deploys on every push to `main` once these repo settings exist (`Settings → Secrets and variables → Actions`):

| Kind | Name | Value |
| --- | --- | --- |
| Secret | `CLOUDFLARE_API_TOKEN` | API token with _Workers Scripts: Edit_ (and _Account Settings: Read_) |
| Secret | `CLOUDFLARE_ACCOUNT_ID` | `386ab6976eaa34722ce25a494ae826a2` |
| Variable | `CLOUDFLARE_DEPLOY_ENABLED` | optional — set to `false` to pause deploys |

The workflow runs on every push to `main`; if either secret is missing it fails with a message naming the missing one, instead of silently skipping. Set the `CLOUDFLARE_DEPLOY_ENABLED` variable to `false` to pause deploys, and use the Actions tab to trigger a deploy by hand.

## Custom domain

`acticosinfotech.com` is the live domain; it lives in the same Cloudflare account as the Worker and is declared in `client/wrangler.jsonc` as a custom domain (apex + `www`), so deploying recreates the DNS records automatically.

- Apex and `www` both point at the Worker; `worker.mjs` 301-redirects `www` and plain `http` to `https://acticosinfotech.com`.
- `client/index.html` and `src/pages/usePageMeta.js` keep `canonical` and `og:url` on that domain.
- Name servers for the zone are `leonard.ns.cloudflare.com` / `mia.ns.cloudflare.com` (set at the registrar).

## Notes

- Forms validate in the browser and open a pre-filled `mailto:` to `support@acticosinfotech.com`; wire them to a CRM/API endpoint when one is available.
- Logo artwork source: `client/src/assets/images/logo.jpeg`; transparent header/footer crops live in `client/public/assets/`.
- Motion respects `prefers-reduced-motion`; navigation is keyboard accessible.
