import {
  site,
  stats,
  ticker,
  projects,
  liveSites,
  nextProject as _nextProject,
} from "../src/data.mjs";

export { site, stats, ticker, projects, liveSites, _nextProject as nextProject };

/* --------------------------------------------------------------------------
   Small utilities
   -------------------------------------------------------------------------- */

export const esc = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const siteOrigin = site.url.replace(/\/+$/, "");

export const absUrl = (path = "/") => {
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${siteOrigin}${clean}`;
};

export const hostOf = (url) => {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
};

export const imageSize = (file) =>
  file.endsWith("-mobile.webp") ? [390, 844] : [1200, 833];

export function img(file, alt, { eager = false, className = "" } = {}) {
  const [w, h] = imageSize(file);
  const loading = eager
    ? 'loading="eager" fetchpriority="high"'
    : 'loading="lazy"';
  return `<img src="/assets/img/${file}" width="${w}" height="${h}" alt="${esc(
    alt
  )}" ${loading} decoding="async"${className ? ` class="${className}"` : ""}>`;
}

export const projectFlags = {
  "dream-soaps": { text: "34 pages live", ink: false },
  "phenix-med-spa": { text: "Stripe Checkout live", ink: false },
  "landing-page-engine": { text: "160+ pages shipped", ink: false },
  "attribution-dashboard": { text: "Illustrative reconstruction", ink: true },
  "truffoire-alabama": { text: "Next.js on a VPS", ink: false },
  "belle-lumiere": { text: "Next.js 16 + Docker", ink: false },
};

export const projectCoverUrl = (p) =>
  p.live ? hostOf(p.live) : p.slug === "attribution-dashboard" ? "internal · reconciliation dashboard" : p.browserUrl;

export const italicLast = (name) => {
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2) return esc(name);
  const last = parts.pop();
  return `${esc(parts.join(" "))} <em>${esc(last)}</em>`;
};

export const jsonLdScript = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(
    /</g,
    "\\u003c"
  )}</script>`;

/* --------------------------------------------------------------------------
   Structured data
   -------------------------------------------------------------------------- */

export const personNode = () => ({
  "@type": "Person",
  "@id": `${siteOrigin}/#person`,
  name: site.fullName,
  alternateName: "Ivan Quezon",
  url: `${siteOrigin}/`,
  image: absUrl("/assets/og.png"),
  jobTitle: "Full-stack web developer",
  email: `mailto:${site.email}`,
  sameAs: [site.github],
  address: { "@type": "PostalAddress", addressCountry: "PH" },
  description: site.defaultDescription,
  knowsAbout: [
    "Web development",
    "Next.js",
    "WordPress",
    "WooCommerce",
    "Stripe Checkout",
    "Meta Conversions API",
    "Conversion tracking",
    "Linux server administration",
    "Landing page development",
  ],
});

export const breadcrumbNode = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absUrl(item.path),
  })),
});

export const graph = (...nodes) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});

/* --------------------------------------------------------------------------
   Document head
   -------------------------------------------------------------------------- */

export function documentHead({
  title,
  description = site.defaultDescription,
  path = "/",
  type = "website",
  image = "/assets/og.png",
  imageAlt = "Ivan Quezon — web developer for sites, checkout and conversion tracking",
  noindex = false,
  jsonLd = [],
  extraHead = "",
}) {
  const fullTitle = title || site.defaultTitle;
  const canonical = path ? absUrl(path) : "";
  const ogImage = absUrl(image);
  const scripts = (Array.isArray(jsonLd) ? jsonLd.flat() : [jsonLd])
    .filter(Boolean)
    .map(jsonLdScript)
    .join("\n  ");

  return `<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="author" content="${esc(site.fullName)}">
  <meta name="theme-color" content="#151611">
  <meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}">
  ${canonical ? `<link rel="canonical" href="${esc(canonical)}">` : ""}
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta property="og:locale" content="en_US">
  <meta property="og:type" content="${esc(type)}">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(description)}">
  ${canonical ? `<meta property="og:url" content="${esc(canonical)}">` : ""}
  <meta property="og:image" content="${esc(ogImage)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(imageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(fullTitle)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(ogImage)}">
  <meta name="twitter:image:alt" content="${esc(imageAlt)}">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/site.css">
  ${extraHead}
  ${scripts}`;
}

/* --------------------------------------------------------------------------
   Header / footer / layout
   -------------------------------------------------------------------------- */

const NAV = [
  { key: "work", label: "Work", href: "/work/" },
  { key: "live", label: "Live sites", href: "/live-sites/" },
  { key: "services", label: "Services", href: "/services/" },
  { key: "about", label: "About", href: "/about/" },
];

export function header(active = "") {
  const navLinks = NAV.map(
    (item) =>
      `<a href="${item.href}"${
        active === item.key ? ' aria-current="page"' : ""
      }>${item.label}</a>`
  ).join("\n        ");

  return `<a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header" data-header>
    <div class="wrap header-inner">
      <a class="brand" href="/" aria-label="Ivan Quezon — home">
        <span class="brand-mark" aria-hidden="true">IQ</span>
        <span class="brand-text"><strong>Ivan Quezon</strong><small>Web developer</small></span>
      </a>
      <nav class="site-nav" id="site-nav" aria-label="Primary">
        ${navLinks}
        <a class="nav-cta-mobile" href="/contact/"${
          active === "contact" ? ' aria-current="page"' : ""
        }>Start a project <span aria-hidden="true">↗</span></a>
      </nav>
      <div class="header-actions">
        <a class="btn btn-sm btn-ink header-cta" href="/contact/"${
          active === "contact" ? ' aria-current="page"' : ""
        }>Start a project <span class="arrow-icon" aria-hidden="true">↗</span></a>
        <button class="nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">
          <span></span><span></span>
        </button>
      </div>
    </div>
  </header>`;
}

export function footer() {
  const year = new Date().getFullYear();
  const workLinks = projects
    .slice(0, 4)
    .map((p) => `<li><a href="/work/${p.slug}/">${esc(p.shortName)}</a></li>`)
    .join("\n          ");

  return `<footer class="site-footer">
    <div class="wrap footer-inner">
      <div class="footer-cta">
        <div>
          <p class="eyebrow eyebrow-light">Have a project in mind?</p>
          <h2 class="footer-title">Let's make the whole path <em>work.</em></h2>
        </div>
        <div class="footer-cta-side">
          <p>Tell me what you're launching, what's broken, or where the tracking stopped adding up. I'll reply with a straight answer on fit, scope and next steps.</p>
          <div class="btn-row">
            <a class="btn btn-accent" href="mailto:${site.email}">Email Ivan <span class="arrow-icon" aria-hidden="true">↗</span></a>
            <a class="btn btn-outline-light" href="/contact/">More ways to reach me</a>
          </div>
        </div>
      </div>

      <div class="footer-grid">
        <div class="footer-brand">
          <a class="brand" href="/" aria-label="Ivan Quezon — home">
            <span class="brand-mark" aria-hidden="true">IQ</span>
            <span class="brand-text"><strong>Ivan Quezon</strong><small>Web developer</small></span>
          </a>
          <p>I build and run the whole conversion path — websites, checkout, landing pages, tracking and the servers underneath.</p>
          <p class="status-pill status-pill-light"><i></i> Available for select projects</p>
        </div>
        <div class="footer-col">
          <h3>Explore</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/work/">Work</a></li>
            <li><a href="/live-sites/">Live sites</a></li>
            <li><a href="/services/">Services</a></li>
            <li><a href="/about/">About</a></li>
            <li><a href="/contact/">Contact</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Case studies</h3>
          <ul>
            ${workLinks}
            <li><a href="/work/">All projects →</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Elsewhere</h3>
          <ul>
            <li><a href="${site.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
            <li><a href="mailto:${site.email}">Email ↗</a></li>
            <li><a href="/resume/">Print resume</a></li>
            <li><a href="${site.resumePdf}" download>Resume PDF ↓</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© ${year} Ivan Raph C. Quezon. All rights reserved.</span>
        <span>Built with Node.js · Deployed on Vercel</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </div>
  </footer>`;
}

export function layout({ head, active = "", body, bodyClass = "" }) {
  return `<!doctype html>
<html lang="en">
<head>
  ${head}
</head>
<body id="top"${bodyClass ? ` class="${bodyClass}"` : ""}>
  ${header(active)}
  <main id="main">
${body}
  </main>
  ${footer()}
  <div class="toast" data-toast role="status" aria-live="polite"></div>
  <script src="/assets/js/main.js" defer></script>
</body>
</html>
`;
}

/* --------------------------------------------------------------------------
   Shared components
   -------------------------------------------------------------------------- */

export function browserFrame({
  image,
  alt,
  url,
  live = true,
  label,
  eager = false,
  link = "",
  className = "",
}) {
  const [w, h] = imageSize(image);
  const loading = eager
    ? 'loading="eager" fetchpriority="high"'
    : 'loading="lazy"';
  const inner = `<div class="browser${className ? ` ${className}` : ""}">
      <div class="browser-bar" aria-hidden="true">
        <span class="browser-dots"><i></i><i></i><i></i></span>
        <span class="browser-url">${esc(url)}</span>
        <span class="browser-live">${esc(label ?? (live ? "Live" : "Mock"))}</span>
      </div>
      <div class="browser-screen"><img src="/assets/img/${image}" width="${w}" height="${h}" alt="${esc(
    alt
  )}" ${loading} decoding="async"></div>
    </div>`;
  if (!link) return inner;
  return `<a href="${link}" class="work-media-link" aria-label="${esc(alt)}">${inner}</a>`;
}

export function tickerBand() {
  const group = (hidden = false) => {
    const items = ticker
      .map(
        (item) =>
          `<span class="ticker-item">${esc(item)}</span><span class="ticker-sep" aria-hidden="true">✦</span>`
      )
      .join("");
    return `<div class="ticker-group"${hidden ? ' aria-hidden="true"' : ""}>${items}</div>`;
  };
  return `<div class="ticker">
    <div class="ticker-track">${group(false)}${group(true)}</div>
  </div>`;
}

const statNotes = [
  "Counted on production servers",
  "Pixel + server-side CAPI",
  "Self-hosted behind Caddy",
  "US & European clients",
];

export function statsBand() {
  const cells = stats
    .map(
      (s, i) => `<div class="stat">
        <div class="stat-value">${esc(s.value)}${
        s.suffix ? `<span class="stat-suffix">${esc(s.suffix)}</span>` : ""
      }</div>
        <div class="stat-label">${esc(s.label)}</div>
        <div class="stat-note">${esc(statNotes[i] || "")}</div>
      </div>`
    )
    .join("\n      ");
  return `<section class="stats" aria-label="By the numbers">
    <div class="wrap">
      <div class="stats-head"><span>By the numbers</span><span>Snapshot · live production infrastructure · December 2026</span></div>
      <div class="stats-grid">
      ${cells}
      </div>
    </div>
  </section>`;
}

export const liveGroups = {
  "Dream Soaps Med Spa": "sites",
  "Phenix Med Spa": "commerce",
  "Truffoire Alabama": "commerce",
  "Belle Lumière Aesthetics": "sites",
  "Dermal Theory": "sites",
  "Eternità Deptford": "sites",
  "Pelle Spa": "sites",
  "Vine Garden": "commerce",
  "Phora Spa": "sites",
  "Lume Aesthetics": "campaigns",
};

export function siteCard(item, { showTags = false } = {}) {
  const group = liveGroups[item.name] || "sites";
  const tags = showTags
    ? `<div class="tag-list">${item.tags
        .map((t) => `<span class="tag">${esc(t)}</span>`)
        .join("")}</div>`
    : "";
  return `<a class="site-card" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" data-group="${group}">
      <div class="site-card-media">
        ${img(item.image, `${item.name} live website screenshot`, {
          className: "site-card-img",
        })}
        <span class="site-live-badge"><i></i> Live · Dec 2026</span>
      </div>
      <div class="site-card-body">
        <div class="site-card-top">
          <h3>${esc(item.name)}</h3>
          <span class="site-card-domain">${esc(item.domain)}</span>
        </div>
        <p class="site-card-desc">${esc(item.desc)}</p>
        ${tags}
        <div class="site-card-foot"><span>Visit live site<span class="sr-only"> (opens in a new tab)</span></span><span class="visit-arrow" aria-hidden="true">↗</span></div>
      </div>
    </a>`;
}

export function projectCard(p) {
  const flag = projectFlags[p.slug] || { text: p.categoryLabel, ink: true };
  const [w, h] = imageSize(p.image);
  return `<article class="project-card" data-group="${p.category}">
      <div class="project-card-media">
        <img src="/assets/img/${p.image}" width="${w}" height="${h}" alt="${esc(
    p.imageAlt
  )}" loading="lazy" decoding="async">
        <span class="project-flag${flag.ink ? " is-ink" : ""}">${esc(flag.text)}</span>
      </div>
      <div class="project-card-body">
        <div class="project-card-meta">
          <span class="cat">${esc(p.categoryLabel)}</span><span class="sep"></span><span>${esc(
    p.year
  )}</span><span class="sep"></span><span>${esc(p.kicker)}</span>
        </div>
        <h2><a href="/work/${p.slug}/">${esc(p.name)}<span class="sr-only"> case study</span></a></h2>
        <p class="project-card-summary">${esc(p.summary)}</p>
        <p class="project-card-result">${esc(p.result)}</p>
        <div class="tag-list">${p.stack
          .slice(0, 4)
          .map((t) => `<span class="tag">${esc(t)}</span>`)
          .join("")}</div>
        <div class="project-card-cta"><span>Read case study</span><span class="cta-arrow" aria-hidden="true">→</span></div>
      </div>
    </article>`;
}

export function landingFlow() {
  return `<div class="flow" role="group" aria-label="How a landing page booking and its two tracking signals connect">
      <div class="flow-head">
        <span>The path behind every page</span>
        <span class="flow-badge">event_id shared end to end</span>
      </div>
      <div class="flow-steps">
        <div class="flow-step">
          <span class="step-no">01 / PAGE</span>
          <h4>Landing page</h4>
          <p>Single offer, live slots and a short booking form. The browser Pixel fires with a unique event ID.</p>
        </div>
        <div class="flow-step">
          <span class="step-no">02 / BOOKING</span>
          <h4>GoHighLevel</h4>
          <p>The form writes the contact and appointment straight into the clinic's calendar, with its timezone and hours.</p>
        </div>
        <div class="flow-step is-accent">
          <span class="step-no">03 / SERVER</span>
          <h4>CAPI service</h4>
          <p>The same booking is sent server-side — even when the browser pixel is blocked — carrying the same event ID.</p>
        </div>
        <div class="flow-step">
          <span class="step-no">04 / META</span>
          <h4>Deduplicated</h4>
          <p>Meta matches the browser and server events by ID and counts the booking once, not twice.</p>
        </div>
      </div>
      <div class="flow-note">
        <span><i></i> Browser event</span>
        <span><i class="is-dark"></i> Server event</span>
        <span>Per page: pixel ID · GHL calendar · timezone · business hours</span>
      </div>
    </div>`;
}

export function breadcrumbHtml(items) {
  const parts = items.map((item, index) => {
    const last = index === items.length - 1;
    const label = last
      ? `<span aria-current="page">${esc(item.name)}</span>`
      : `<a href="${item.path}">${esc(item.name)}</a>`;
    return `${label}${last ? "" : '<span aria-hidden="true">/</span>'}`;
  });
  return `<nav class="breadcrumb" aria-label="Breadcrumb">${parts.join("")}</nav>`;
}
