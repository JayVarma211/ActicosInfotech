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

## Neon backend (database, realtime, storage)

The API in `server/` runs on Neon Lakebase Postgres. Realtime and Object Storage are provisioned on the same branch from `neon.ts`.

### One-time setup

```bash
npm install --global neon@latest
neon init -y --project-id <project-id> --branch production --services postgres,object-storage,realtime
neon deploy --update-existing
```

`neon deploy` applies `neon.ts` (Realtime origins, `uploads` bucket) and writes `.env.local` at the repo root. The server loads `server/.env` first and then the root `.env.local`, so no secrets belong in source.

Server env: `DATABASE_URL`, `NEON_REALTIME_URL`, `NEON_REALTIME_SECRET`, `AWS_ENDPOINT_URL_S3`, `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`. The browser receives only `VITE_NEON_REALTIME_URL` from `client/.env.local`.

### What is wired

- `server/src/config/db.js` — pg pool, schema bootstrap, all CMS/submission tables plus `live_activity`
- `server/src/realtime.js` — seals the `live_activity` query with `NEON_REALTIME_SECRET`, plus the public `cms_revision` signal
- `GET /api/admin/realtime/live-activity` — returns the sealed query to an authenticated admin
- `GET /api/public/live/cms` — public sealed query for CMS revisions
- `client/src/components/LiveActivityFeed.tsx` — `useLiveQuery` subscription on Admin → Overview
- `client/src/cms/CmsProvider.tsx` — loads the public CMS, subscribes to `cms_revision`, and refreshes services, team, images, and SEO live after any admin edit
- `POST /api/admin/uploads` + `GET /api/media/*` — Neon Object Storage upload and serving; the admin image and team-photo pickers use it
- `GET /api/health` — reports `database`, `realtime`, and `objectStorage` status

### Verify

```bash
cd server
npm run smoke:realtime   # subscribes, inserts a contact, prints the row received live
npm run smoke:storage    # uploads a 1x1 PNG and downloads it back
npm run db:inspect       # tables and row counts
cd ../client && npm run build
```

The smoke tests need the API running (`cd server && npm run dev`).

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
| Variable | `CLOUDFLARE_DEPLOY_ENABLED` | `true` |

Until `CLOUDFLARE_DEPLOY_ENABLED` is set to `true`, the workflow is skipped rather than failing. You can also trigger it by hand from the Actions tab.

## Custom domain

`acticosinfotech.com` is the live domain; it lives in the same Cloudflare account as the Worker and is declared in `client/wrangler.jsonc` as a custom domain (apex + `www`), so deploying recreates the DNS records automatically.

- Apex and `www` both point at the Worker; `worker.mjs` 301-redirects `www` and plain `http` to `https://acticosinfotech.com`.
- `client/index.html` and `src/pages/usePageMeta.js` keep `canonical` and `og:url` on that domain.
- Name servers for the zone are `leonard.ns.cloudflare.com` / `mia.ns.cloudflare.com` (set at the registrar).

## Notes

- Forms validate in the browser and open a pre-filled `mailto:` to `support@acticosinfotech.com`; wire them to a CRM/API endpoint when one is available.
- Logo artwork source: `client/src/assets/images/logo.jpeg`; transparent header/footer crops live in `client/public/assets/`.
- Motion respects `prefers-reduced-motion`; navigation is keyboard accessible.
