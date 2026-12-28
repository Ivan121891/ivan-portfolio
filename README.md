# Ivan Quezon — Portfolio

Source for the portfolio of **Ivan Raph C. Quezon**, a full-stack web developer focused on websites, Stripe checkout, campaign landing pages, conversion tracking and the Linux infrastructure underneath.

- **Live site:** <https://ivanquezon.vercel.app>
- **GitHub:** <https://github.com/Ivan121891>

The site is a fully static build produced by a small, dependency-free Node.js generator. There is no runtime framework, no database and no client-side tracking on this portfolio.

---

## What's inside

| Route | What it shows |
| --- | --- |
| `/` | Hero, verified stats, four featured case studies, services, live site preview and working approach |
| `/work/` | All six case studies with a category filter |
| `/work/dream-soaps/` | Dream Soaps Med Spa — 34-page static site with HighLevel booking |
| `/work/phenix-med-spa/` | Phenix Med Spa — cart, server-side 13% HST and Stripe-hosted Checkout |
| `/work/landing-page-engine/` | 160+ campaign landing pages with Meta Pixel + CAPI deduplication |
| `/work/attribution-dashboard/` | Reconciliation dashboard case study (illustrative visuals, synthetic data) |
| `/work/truffoire-alabama/` | Next.js 16 storefront migrated off Vercel with Stripe embedded checkout |
| `/work/belle-lumiere/` | Next.js 16 site with a custom admin engine and Docker deployment |
| `/live-sites/` | Filterable directory of 10 production sites and campaign pages, with live screenshots |
| `/services/` | Five service areas, process, toolkit and FAQ |
| `/about/` | Background, principles, fit and toolkit |
| `/contact/` | Direct email, what to include in a brief and working details |
| `/resume/` | Print-friendly one-page resume (Print / Save PDF button + downloadable PDF) |
| `/404.html` | Not-found page |

Also generated: `robots.txt`, `sitemap.xml`, favicons, `assets/og.png` (1200×630 social card) and `assets/ivan-quezon-resume.pdf`.

## Tech

- **Generator:** plain Node.js ESM (`scripts/build.mjs`, `scripts/ui.mjs`, `scripts/pages-*.mjs`) — no dependencies to install.
- **Content:** `src/data.mjs` is the single source of truth for projects, live sites, services, FAQs, stats and personal details.
- **Templates:** HTML builders in `scripts/`, page styles in `public/assets/css/` (bundled into one `site.css` at build time).
- **Interactions:** `public/assets/js/main.js` — mobile navigation, scroll header state, category filters and copy-email, with no third-party scripts.
- **Fonts:** Instrument Serif, Manrope and JetBrains Mono loaded from Google Fonts with system fallbacks.
- **Hosting:** static output deployed on Vercel.

## Project structure

```text
.
├─ public/                  # copied verbatim into dist/
│  ├─ assets/
│  │  ├─ css/               # base, home, pages, inner → bundled to site.css
│  │  ├─ img/               # live screenshots (WebP) + illustrative dashboard mock
│  │  ├─ js/main.js
│  │  ├─ ivan-quezon-resume.pdf
│  │  ├─ og.png
│  │  └─ favicon-32.png, apple-touch-icon.png
│  ├─ favicon.svg, favicon.ico
├─ scripts/
│  ├─ build.mjs             # copies public/, bundles CSS, writes pages + sitemap + robots
│  ├─ serve.mjs             # zero-dependency local preview server
│  ├─ ui.mjs                # layout, head/meta, JSON-LD, shared components
│  ├─ pages-main.mjs        # home, work index, case studies, live sites
│  └─ pages-inner.mjs       # services, about, contact, resume, 404
├─ src/
│  ├─ data.mjs              # all site content and structured info
│  ├─ og.html               # source for the 1200×630 OG image
│  ├─ icon.html             # source for the app icon
│  └─ mock/dashboard.html   # source for the illustrative dashboard reconstruction
├─ dist/                    # build output (git-ignored)
├─ vercel.json
└─ package.json
```

## Run locally

Requires Node.js 20 or newer.

```bash
npm run build      # writes static site to dist/
npm run preview    # serves dist/ at http://127.0.0.1:4173
```

There are no packages to install. To use a different production origin (for canonical URLs, Open Graph tags, sitemap and robots.txt), set `SITE_URL` when building:

```bash
SITE_URL=https://your-domain.example npm run build
```

## Editing content

- **Projects, services, live sites, FAQs, stats:** edit `src/data.mjs`, then `npm run build`.
- **Page structure and meta/JSON-LD:** edit the relevant `scripts/pages-*.mjs` or `scripts/ui.mjs`.
- **Design tokens and styles:** `public/assets/css/base.css` holds colours, type and shared components; `home.css`, `pages.css` and `inner.css` hold page-level styles.
- **Screenshots:** drop a new `.webp` in `public/assets/img/` and update the matching `image` fields. Desktop captures are `1200×833`, mobile captures are `390×844`.
- **Resume PDF:** open `/resume/` in the local preview, use **Print / Save PDF** (Letter, no headers, background graphics on) or headless Chrome:

```bash
chrome --headless=new --no-pdf-header-footer \
  --print-to-pdf=public/assets/ivan-quezon-resume.pdf \
  http://127.0.0.1:4173/resume/
```

Then rebuild so the new PDF is copied into `dist/`.

## Deploying to Vercel

`vercel.json` sets `buildCommand: npm run build`, `outputDirectory: dist`, clean URLs, trailing slashes, and security/cache headers. Import the GitHub repository into Vercel, or run from a machine authenticated with Vercel:

```bash
npm run build
vercel --prod
```

No environment variables are required. If the project is assigned a different production domain, rebuild with `SITE_URL` set so canonical and Open Graph URLs stay accurate.

## Accuracy and disclosure notes

- **Real work, real screenshots.** Every live-site screenshot was captured from the production URL in December 2026. Links in the directory returned HTTP 200 at that time; client-owned sites can change later.
- **Stats** (`500+` sites and landing pages managed, `160+` campaign landing pages, `18` Next.js apps, `4` years remote) are drawn from production infrastructure as of December 2026.
- **Attribution dashboard** is an internal, private tool. Its screenshot, figures and account labels are an **illustrative reconstruction** built with synthetic data; no client data or private dashboard URLs are published. The case study labels this clearly in the hero, a disclaimer banner and the image caption.
- **No private dashboards, client data or credentials** are included anywhere in this repository.
- Client names, logos and screenshots belong to their respective owners and are shown as work samples. Live links point to the clients' own public sites.
- `/resume/` and the PDF are generated from the same verified data as the rest of the site.

## License

The code in this repository is provided for reference. Written content, the resume PDF, the OG image and the illustrative dashboard are © Ivan Raph C. Quezon. Client website screenshots remain the property of their respective owners.
