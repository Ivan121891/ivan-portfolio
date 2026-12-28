import {
  site,
  projects,
  services,
  processSteps,
  faqs,
  principles,
  toolkit,
  facts,
  stats,
} from "../src/data.mjs";
import {
  esc,
  siteOrigin,
  absUrl,
  hostOf,
  personNode,
  breadcrumbNode,
  graph,
  documentHead,
  layout,
  breadcrumbHtml,
} from "./ui.mjs";

const arrow = (char = "→") => `<span class="arrow-icon" aria-hidden="true">${char}</span>`;
const tagList = (items) =>
  `<div class="tag-list">${items.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`;

/* ==========================================================================
   SERVICES
   ========================================================================== */

function serviceBlock(s) {
  const related = s.related ? projects.find((p) => p.slug === s.related) : null;
  return `<article class="service-block" id="${s.slug}">
      <div class="service-block-head">
        <span class="service-no">${s.no} / Service</span>
        <h2>${esc(s.title)}</h2>
        <p class="service-summary">${esc(s.summary)}</p>
        ${tagList(s.tags)}
      </div>
      <div class="service-block-body">
        ${s.body.map((p) => `<p>${esc(p)}</p>`).join("\n        ")}
        <ul class="check-list">
          ${s.bullets.map((b) => `<li>${esc(b)}</li>`).join("\n          ")}
        </ul>
        ${
          related
            ? `<a class="link-arrow" href="/work/${related.slug}/">${esc(s.relatedLabel || `See ${related.name}`)} ${arrow("→")}</a>`
            : ""
        }
      </div>
    </article>`;
}

export function servicesPage() {
  const description =
    "Websites and storefronts, Stripe checkout, campaign landing pages, conversion tracking and Linux hosting — built and run by Ivan Quezon.";

  const body = `
    <section class="page-hero">
      <div class="wrap">
        ${breadcrumbHtml([{ name: "Home", path: "/" }, { name: "Services" }])}
        <div class="page-hero-grid">
          <div>
            <p class="eyebrow">Services · What I build &amp; run</p>
            <h1>One developer for the <em>whole path.</em></h1>
          </div>
          <div class="page-hero-lead">
            <p>Most projects need a site, a working payment or booking flow, tracking you can trust, and someone who keeps the server alive. That's the job — and I do all of it.</p>
            <div class="page-hero-meta">
              <span><strong>05</strong> service areas</span>
              <span><strong>Direct</strong> or white-label</span>
              <span><strong>Remote</strong> from GMT+8</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="wrap">
      <div class="service-list">
        ${services.map(serviceBlock).join("\n")}
      </div>
    </div>

    <section class="process-band" aria-labelledby="process-title">
      <div class="wrap">
        <div class="process-head">
          <div>
            <p class="eyebrow">How an engagement runs</p>
            <h2 id="process-title">Trace it. Build it. <em>Own it.</em></h2>
          </div>
          <p>No black boxes and no disappearing acts. You'll know what I'm doing, why I'm doing it, and how we'll know it works before launch.</p>
        </div>
        <div class="process-grid">
          ${processSteps
            .map(
              (step) => `<div class="process-step">
            <span class="step-no">STEP ${step.n}</span>
            <h3>${esc(step.title)}</h3>
            <p>${esc(step.text)}</p>
          </div>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>

    <section class="toolkit-section" id="toolkit" aria-labelledby="toolkit-title">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-main">
            <p class="eyebrow">Toolkit</p>
            <h2 class="section-title" id="toolkit-title">Tools I reach for. <em>Chosen for fit.</em></h2>
          </div>
          <div class="section-head-side">
            <p>I pick the smallest stack that solves the problem and that you can reasonably own afterwards — not the one with the longest list of logos.</p>
          </div>
        </div>
        <div class="toolkit-grid">
          ${toolkit
            .map(
              (group) => `<div class="toolkit-group">
            <h3>${esc(group.group)}</h3>
            ${tagList(group.items)}
          </div>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>

    <section class="faq-section" id="faq" aria-labelledby="faq-title">
      <div class="wrap">
        <div class="faq-grid">
          <div class="faq-intro">
            <p class="eyebrow">FAQ</p>
            <h2 id="faq-title">Straight answers, <em>before the kickoff call.</em></h2>
            <p>Still unsure whether your project fits? Send a short note with the URL and what needs to work — I'll tell you honestly.</p>
            <a class="link-arrow" href="/contact/">Ask a question ${arrow("→")}</a>
          </div>
          <div class="faq-list">
            ${faqs
              .map(
                (f, i) => `<details class="faq-item"${i === 0 ? " open" : ""}>
              <summary>${esc(f.q)}</summary>
              <p>${esc(f.a)}</p>
            </details>`
              )
              .join("\n            ")}
          </div>
        </div>
      </div>
    </section>`;

  const jsonLd = graph(
    personNode(),
    {
      "@type": "CollectionPage",
      "@id": absUrl("/services/#page"),
      url: absUrl("/services/"),
      name: "Services — Ivan Quezon",
      description,
      isPartOf: { "@id": `${siteOrigin}/#website` },
      about: { "@id": `${siteOrigin}/#person` },
      hasPart: services.map((s) => ({
        "@type": "Service",
        name: s.title,
        description: s.summary,
        url: absUrl(`/services/#${s.slug}`),
        provider: { "@id": `${siteOrigin}/#person` },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": absUrl("/services/#faq"),
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    breadcrumbNode([{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }])
  );

  return layout({
    head: documentHead({
      title: "Services — Ivan Quezon | Websites, Stripe checkout, landing pages & tracking",
      description,
      path: "/services/",
      jsonLd,
    }),
    active: "services",
    body,
    bodyClass: "page-services",
  });
}

/* ==========================================================================
   ABOUT
   ========================================================================== */

export function aboutPage() {
  const description =
    "Ivan Raph C. Quezon is a full-stack web developer in the Philippines with 4 years of remote experience in Next.js, WordPress/WooCommerce, Stripe checkout, landing pages and conversion tracking.";

  const goodFit = [
    "Clinics and local businesses running paid ads that need booking and tracking to line up.",
    "Agencies that want white-label builds, landing pages and hosting they can rely on.",
    "Storefronts moving off managed platforms, or needing Stripe, Affirm or PayPal wired in properly.",
    "Rescue jobs: broken checkout, lost database, blank pages, or tracking that doesn't add up.",
  ];

  const notFit = [
    "Logo, brand identity or illustration as a standalone project.",
    "Native iOS or Android app development.",
    "Full-time in-house roles — I work freelance and through agency partnerships.",
  ];

  const body = `
    <section class="page-hero">
      <div class="wrap">
        ${breadcrumbHtml([{ name: "Home", path: "/" }, { name: "About" }])}
        <div class="page-hero-grid">
          <div>
            <p class="eyebrow">About · Ivan Raph C. Quezon</p>
            <h1>I build the unglamorous parts that make the website <em>work.</em></h1>
          </div>
          <div class="page-hero-lead">
            <p>Four years of remote web development for US and European agencies, clinics and stores — from the front end to the server, and the numbers in between.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="wrap">
        <div class="about-grid">
          <aside class="about-card">
            <div class="about-monogram" aria-hidden="true">
              <span class="mono-tag">Web developer · PH · GMT+8</span>
              <span class="monogram-big">IQ</span>
            </div>
            <div class="about-card-body">
              <dl class="facts-list">
                ${facts
                  .map(
                    ([key, value]) =>
                      `<div class="fact-row"><dt>${esc(key)}</dt><dd>${esc(value)}</dd></div>`
                  )
                  .join("\n                ")}
              </dl>
              <div class="about-card-actions">
                <a class="btn btn-sm btn-ink" href="/resume/">View print resume</a>
                <a class="link-arrow" href="${site.resumePdf}" download>Download PDF ${arrow("↓")}</a>
              </div>
            </div>
          </aside>

          <div class="about-prose">
            <p>I'm <strong>Ivan Raph C. Quezon</strong>, a full-stack web developer from the Philippines. For the last four years I've worked remotely with agencies and businesses across the US and Europe — mostly in med spas, beauty, wellness and e-commerce.</p>
            <p>My work usually starts where a template stops: a booking form that has to write into a clinic's real calendar, a cart that has to charge the right tax, a pixel that keeps missing conversions when iOS blocks it, a Next.js store that needs to move off Vercel without losing checkout. I like those problems because they have a right answer and you can test it.</p>
            <p>Today I design, build and operate a fleet of more than 500 sites and landing pages — including 18 Next.js apps and 160+ tracked campaign pages — on Linux infrastructure I manage, with automatic HTTPS, process supervision, backups and monitoring. Some of that work is direct; a lot of it is white-label through agency partners.</p>

            <div class="about-subhead">
              <p class="eyebrow">How I work</p>
              <h2>Four rules I don't <em>bend.</em></h2>
              <div class="about-points">
                ${principles
                  .map(
                    (p) => `<div class="about-point">
                  <span class="no">${p.n}</span>
                  <div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>
                </div>`
                  )
                  .join("\n                ")}
              </div>
            </div>

            <div class="about-subhead">
              <p class="eyebrow">Good fit</p>
              <h2>Where I'm <em>most useful.</em></h2>
              <div class="fit-grid">
                <div class="fit-card is-yes">
                  <h3>Good fit</h3>
                  <ul>${goodFit.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
                </div>
                <div class="fit-card is-no">
                  <h3>Probably not me</h3>
                  <ul>${notFit.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
                </div>
              </div>
            </div>

            <div class="about-subhead">
              <p class="eyebrow">Toolkit</p>
              <h2>The stack behind the <em>work.</em></h2>
              <div class="about-toolkit">
                ${toolkit
                  .map(
                    (group) => `<div class="toolkit-group">
                  <h3>${esc(group.group)}</h3>
                  ${tagList(group.items)}
                </div>`
                  )
                  .join("\n                ")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`;

  const jsonLd = graph(
    personNode(),
    {
      "@type": "ProfilePage",
      "@id": absUrl("/about/#page"),
      url: absUrl("/about/"),
      name: "About — Ivan Quezon",
      description,
      isPartOf: { "@id": `${siteOrigin}/#website` },
      mainEntity: { "@id": `${siteOrigin}/#person` },
    },
    breadcrumbNode([{ name: "Home", path: "/" }, { name: "About", path: "/about/" }])
  );

  return layout({
    head: documentHead({
      title: "About — Ivan Quezon | Full-stack web developer in the Philippines",
      description,
      path: "/about/",
      jsonLd,
    }),
    active: "about",
    body,
    bodyClass: "page-about",
  });
}

/* ==========================================================================
   CONTACT
   ========================================================================== */

export function contactPage() {
  const subject = "Project enquiry";
  const bodyTemplate = `Hi Ivan,

What I'm launching or fixing:


Current site or reference:


What has to work on day one:


Deadline (if any):


Who owns the domain / hosting / payment accounts:


Thanks,
`;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyTemplate)}`;
  const description = `Tell Ivan Quezon what you're launching or what's broken. Email ${site.email} — replies usually within one business day (GMT+8).`;

  const sendList = [
    "What you're launching or fixing — the goal in a sentence or two.",
    "A link to the current site, staging build, ad account or reference you like.",
    "What has to work on day one: bookings, Stripe checkout, tracking, CRM sync…",
    "Any deadline or campaign launch date.",
    "Who controls the domain, hosting and payment accounts.",
    "Anything already tried or ruled out.",
  ];

  const body = `
    <section class="page-hero">
      <div class="wrap">
        ${breadcrumbHtml([{ name: "Home", path: "/" }, { name: "Contact" }])}
        <div class="page-hero-grid">
          <div>
            <p class="eyebrow">Contact · Available for select projects</p>
            <h1>Tell me what you're <em>building.</em></h1>
          </div>
          <div class="page-hero-lead">
            <p>Send the URL, the goal, and any deadline. I'll reply with a straight answer on fit, scope and the fastest sensible route to launch.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="wrap">
        <div class="contact-grid">
          <div class="contact-main">
            <p class="eyebrow">Email me directly</p>
            <a class="contact-email" href="${esc(mailto)}">${esc(site.email)}</a>
            <div class="contact-actions">
              <a class="btn btn-ink" href="${esc(mailto)}">Compose an email ${arrow("↗")}</a>
              <button class="contact-copy-btn" type="button" data-copy="${esc(site.email)}" data-label="Copy address">Copy address</button>
            </div>
            <p>Email is the fastest way to reach me. Tell me what you're trying to launch or fix, and include anything that helps me understand the shape of it — even if the brief is still rough.</p>
            <p class="status-pill"><i></i> Available for select projects</p>

            <div class="contact-send">
              <h2>What to send</h2>
              <ul>
                ${sendList.map((item) => `<li>${esc(item)}</li>`).join("\n                ")}
              </ul>
            </div>

            <div class="contact-alt">
              <span>Find me on <a href="${site.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></span>
              <span>Prefer to browse first? <a href="/work/">See selected work</a></span>
              <span><a href="${site.resumePdf}" download>Download resume (PDF) ↓</a></span>
            </div>
          </div>

          <aside class="contact-card" aria-label="Working details">
            <p class="eyebrow eyebrow-light">The details</p>
            <dl class="contact-facts">
              <div class="contact-fact"><dt>Based</dt><dd>Philippines · GMT+8</dd></div>
              <div class="contact-fact"><dt>Works with</dt><dd>US &amp; European teams, fully remote</dd></div>
              <div class="contact-fact"><dt>Engagements</dt><dd>Fixed-scope builds, retainers, white-label &amp; agency overflow</dd></div>
              <div class="contact-fact"><dt>Reply time</dt><dd>Usually within one business day</dd></div>
              <div class="contact-fact"><dt>Status</dt><dd><span class="status-dot"></span>Available for new projects</dd></div>
            </dl>
            <div class="contact-card-foot">
              <span>Want the longer version?</span>
              <a href="/about/">About &amp; how I work ${arrow("→")}</a>
            </div>
          </aside>
        </div>
      </div>
    </section>`;

  const jsonLd = graph(
    personNode(),
    {
      "@type": "ContactPage",
      "@id": absUrl("/contact/#page"),
      url: absUrl("/contact/"),
      name: "Contact — Ivan Quezon",
      description,
      isPartOf: { "@id": `${siteOrigin}/#website` },
      mainEntity: { "@id": `${siteOrigin}/#person` },
    },
    breadcrumbNode([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact/" }])
  );

  return layout({
    head: documentHead({
      title: "Contact — Ivan Quezon | Start a project",
      description,
      path: "/contact/",
      jsonLd,
    }),
    active: "contact",
    body,
    bodyClass: "page-contact",
  });
}

/* ==========================================================================
   PRINT RESUME (standalone page)
   ========================================================================== */

export function resumePage() {
  const displayUrl = hostOf(siteOrigin);
  const title = "Resume — Ivan Raph C. Quezon | Web developer";
  const description =
    "Resume of Ivan Raph C. Quezon — full-stack web developer with 4 years of remote experience in Next.js, WordPress/WooCommerce, Stripe checkout, landing pages and conversion tracking.";

  const statsHtml = stats
    .map(
      (s) => `<div><strong>${esc(s.value)}${esc(s.suffix || "")}</strong><span>${esc(
        s.label
      )}</span></div>`
    )
    .join("");

  const skills = [
    ["WordPress", "WordPress, WooCommerce, Elementor, Astra &amp; child themes, PHP, REST API, migrations, backups, speed &amp; security"],
    ["Front end", "HTML5, CSS3, JavaScript, TypeScript, React, Next.js, Node.js, responsive design, Core Web Vitals"],
    ["Payments", "Stripe (hosted &amp; embedded Checkout, webhooks), Affirm, PayPal, Klarna, Afterpay"],
    ["Tracking", "Meta Pixel, Conversions API, event deduplication, Google Analytics 4, Google Tag Manager"],
    ["Hosting", "Linux VPS, Caddy, Nginx, PM2, systemd, Docker, DNS, Cloudflare, Vercel"],
    ["CRM &amp; tools", "GoHighLevel, Git/GitHub, ClickUp, Asana, Slack"],
  ]
    .map(([k, v]) => `<div><h4>${k}</h4><p>${v}</p></div>`)
    .join("");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${esc(absUrl("/resume/"))}">
  <meta name="theme-color" content="#151611">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --ink: #151611;
      --soft: #3c3d35;
      --muted: #646258;
      --line: rgba(21, 22, 17, 0.16);
      --line-strong: rgba(21, 22, 17, 0.42);
      --accent: #e94b1c;
      --accent-deep: #b63812;
      --bone: #f2eee4;
      --paper: #fffdf8;
      --display: "Instrument Serif", "Iowan Old Style", Georgia, serif;
      --body: "Manrope", ui-sans-serif, system-ui, sans-serif;
      --mono: "JetBrains Mono", ui-monospace, Consolas, monospace;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      background: var(--bone);
      color: var(--ink);
      font-family: var(--body);
      font-size: 13.5px;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .resume-toolbar {
      position: sticky;
      top: 0;
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 12px clamp(16px, 3vw, 32px);
      background: var(--ink);
      color: #f2eee4;
      font-size: 12px;
    }
    .resume-toolbar a { color: inherit; text-decoration: none; }
    .tb-back { font-weight: 700; display: inline-flex; align-items: center; gap: 8px; }
    .tb-back:hover { color: #ff6b3b; }
    .tb-title { font-family: var(--mono); font-size: 10.5px; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(242, 238, 228, 0.55); }
    .tb-actions { display: flex; gap: 8px; align-items: center; }
    .tb-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: 999px;
      border: 1px solid rgba(242, 238, 228, 0.3);
      background: transparent;
      color: #f2eee4;
      font-family: var(--body);
      font-size: 11.5px;
      font-weight: 700;
      text-decoration: none;
      white-space: nowrap;
      cursor: pointer;
      transition: background-color 0.2s, color 0.2s, border-color 0.2s;
    }
    .tb-btn:hover { border-color: #f2eee4; }
    .tb-btn.tb-dark { background: #ff6b3b; border-color: #ff6b3b; color: var(--ink); }
    .tb-btn.tb-dark:hover { background: #f2eee4; border-color: #f2eee4; }
    .resume-tip {
      width: 8.5in;
      max-width: calc(100% - 32px);
      margin: 22px auto 0;
      font-family: var(--mono);
      font-size: 10px;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--muted);
      display: flex;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    .sheet {
      width: 8.5in;
      max-width: calc(100% - 32px);
      min-height: 11in;
      margin: 14px auto 48px;
      padding: 0.5in 0.58in 0.46in;
      background: var(--paper);
      box-shadow: 0 24px 60px -30px rgba(21, 22, 17, 0.45), 0 0 0 1px rgba(21, 22, 17, 0.08);
    }
    .r-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 24px;
      padding-bottom: 12px;
      border-bottom: 2px solid var(--ink);
    }
    .r-head h1 {
      font-family: var(--display);
      font-weight: 400;
      font-size: 30pt;
      line-height: 0.95;
      letter-spacing: -0.025em;
    }
    .r-head h1 em { color: var(--accent); }
    .r-role {
      margin-top: 7px;
      max-width: 4.15in;
      font-size: 8.8pt;
      font-weight: 700;
      line-height: 1.4;
      color: var(--soft);
    }
    .r-contact {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 2px;
      flex: none;
      padding-top: 2px;
      font-size: 8.1pt;
      line-height: 1.45;
      color: var(--soft);
      text-align: right;
    }
    .r-contact a { color: var(--ink); font-weight: 600; text-decoration: none; }
    .r-summary {
      display: grid;
      grid-template-columns: 0.95in 1fr;
      gap: 12px;
      padding-top: 11px;
    }
    .r-label {
      font-family: var(--mono);
      font-size: 6.7pt;
      font-weight: 600;
      letter-spacing: 0.13em;
      text-transform: uppercase;
      color: var(--accent-deep);
      padding-top: 2px;
    }
    .r-summary p { font-size: 8.8pt; line-height: 1.5; color: var(--soft); }
    .r-summary strong { color: var(--ink); font-weight: 700; }
    .r-stats {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      margin-top: 11px;
      border-block: 1px solid var(--line-strong);
    }
    .r-stats div { padding: 8px 12px 8px 0; border-right: 1px solid var(--line); }
    .r-stats div + div { padding-left: 12px; }
    .r-stats div:last-child { border-right: 0; padding-right: 0; }
    .r-stats strong {
      display: block;
      font-family: var(--display);
      font-weight: 400;
      font-size: 20pt;
      line-height: 1;
      letter-spacing: -0.02em;
    }
    .r-stats span {
      display: block;
      margin-top: 3px;
      font-size: 7pt;
      font-weight: 600;
      line-height: 1.3;
      color: var(--muted);
    }
    .r-section { margin-top: 13px; }
    .r-section-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
      padding-bottom: 5px;
      border-bottom: 1px solid var(--line-strong);
      margin-bottom: 7px;
    }
    .r-date { font-family: var(--mono); font-size: 6.6pt; letter-spacing: 0.07em; text-transform: uppercase; color: var(--muted); }
    .r-section h3 { font-size: 9.6pt; font-weight: 800; line-height: 1.3; }
    .r-sub { margin-top: 1px; font-size: 8pt; color: var(--muted); font-weight: 600; }
    .r-bullets { margin: 6px 0 0; padding: 0; list-style: none; }
    .r-bullets li {
      position: relative;
      padding-left: 12px;
      margin-bottom: 3.5px;
      font-size: 8.6pt;
      line-height: 1.48;
      color: var(--soft);
    }
    .r-bullets li::before {
      content: "";
      position: absolute;
      left: 1px;
      top: 0.56em;
      width: 4px;
      height: 4px;
      background: var(--accent);
    }
    .r-bullets strong { color: var(--ink); font-weight: 700; }
    .r-projects {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px 18px;
    }
    .r-project {
      padding: 7px 9px 8px;
      border: 1px solid var(--line);
      border-left: 2px solid var(--accent);
      background: rgba(242, 238, 228, 0.32);
      break-inside: avoid;
    }
    .r-project h3 {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 2px 8px;
      font-size: 8.9pt;
    }
    .r-project h3 span {
      font-family: var(--mono);
      font-size: 6.2pt;
      font-weight: 500;
      letter-spacing: 0.04em;
      color: var(--accent-deep);
    }
    .r-project p { margin-top: 3px; font-size: 7.75pt; line-height: 1.45; color: var(--soft); }
    .r-skills { display: grid; grid-template-columns: 1fr; gap: 0; }
    .r-skills > div {
      display: grid;
      grid-template-columns: 0.95in 1fr;
      gap: 12px;
      padding: 4.5px 0;
      border-bottom: 1px dotted var(--line);
      break-inside: avoid;
    }
    .r-skills > div:last-child { border-bottom: 0; }
    .r-skills h4 {
      font-family: var(--mono);
      font-size: 6.9pt;
      font-weight: 600;
      letter-spacing: 0.1em;
      line-height: 1.7;
      text-transform: uppercase;
      color: var(--ink);
    }
    .r-skills p { font-size: 8.1pt; line-height: 1.48; color: var(--soft); }
    .r-foot {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      margin-top: 12px;
      padding-top: 7px;
      border-top: 1px solid var(--line-strong);
      font-family: var(--mono);
      font-size: 6.4pt;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--muted);
    }
    .r-foot a { color: var(--ink); text-decoration: none; }
    @media screen and (max-width: 820px) {
      .tb-title { display: none; }
      .resume-toolbar { gap: 8px; padding: 10px 14px; flex-wrap: wrap; }
      .tb-back { font-size: 11px; }
      .tb-btn { padding: 7px 11px; font-size: 10.5px; }
      .tb-actions { margin-left: auto; }
      .r-head { flex-direction: column; gap: 10px; }
      .r-contact { align-items: flex-start; text-align: left; }
      .r-projects { grid-template-columns: 1fr; }
      .sheet { padding: 28px 22px; }
      .r-summary, .r-skills > div { grid-template-columns: 1fr; gap: 4px; }
    }
    @page { size: Letter; margin: 0; }
    @media print {
      html, body { background: #fff; }
      .resume-toolbar, .resume-tip { display: none !important; }
      .sheet {
        width: 8.5in;
        max-width: none;
        min-height: 0;
        margin: 0;
        padding: 0.46in 0.56in 0.4in;
        box-shadow: none;
        background: #fff;
      }
      .r-section, .r-stats, .r-head, .r-summary { break-inside: avoid; }
      a { color: inherit !important; }
    }
  </style>
</head>
<body>
  <div class="resume-toolbar">
    <a class="tb-back" href="/"><span aria-hidden="true">←</span> Back to portfolio</a>
    <span class="tb-title">Resume · Ivan Raph C. Quezon</span>
    <div class="tb-actions">
      <a class="tb-btn" href="${site.resumePdf}" download>Download PDF <span aria-hidden="true">↓</span></a>
      <button class="tb-btn tb-dark" type="button" onclick="window.print()">Print / Save PDF</button>
    </div>
  </div>
  <p class="resume-tip"><span>One-page resume · updated December 2026</span><span>Use “Print / Save PDF” for a fresh copy</span></p>

  <main class="sheet">
    <header class="r-head">
      <div>
        <h1>Ivan Raph C. Quezon</h1>
        <p class="r-role">Web Developer · Next.js &amp; WordPress/WooCommerce · Stripe Checkout · Conversion Tracking</p>
      </div>
      <div class="r-contact">
        <a href="mailto:${site.email}">${site.email}</a>
        <span>${esc(displayUrl)}</span>
        <a href="${site.github}">github.com/Ivan121891</a>
        <span>Philippines (GMT+8) · Remote · Fluent English</span>
      </div>
    </header>

    <section class="r-summary">
      <h2 class="r-label">Summary</h2>
      <p>Full-stack web developer with <strong>4 years of remote experience</strong> building and running websites for US and European agencies, med spas and e-commerce brands. I build WordPress/WooCommerce sites and Next.js applications, wire live Stripe checkout and CRM booking, and set up conversion tracking that can be reconciled against real bookings. I currently manage <strong>500+ sites and landing pages</strong> on Linux infrastructure I run.</p>
    </section>

    <div class="r-stats">${statsHtml}</div>

    <section class="r-section">
      <div class="r-section-head"><h2 class="r-label">Experience</h2><span class="r-date">Remote · 4 years – Present</span></div>
      <h3>Freelance Web Developer &amp; WordPress Specialist</h3>
      <p class="r-sub">Agencies and small businesses in the US and Europe · Direct and white-label</p>
      <ul class="r-bullets">
        <li>Design, build and operate <strong>500+ sites and landing pages</strong> across clinic, med-spa and e-commerce accounts, including <strong>18 Next.js apps</strong> in production.</li>
        <li>Built <strong>160+ mobile-first booking landing pages</strong> with live appointment slots posted into GoHighLevel, each tracking browser events and server-side events through the Meta Conversions API with event-ID deduplication.</li>
        <li>Build <strong>Next.js storefronts and sites</strong> with working carts and Stripe checkout; migrated production applications off Vercel onto managed Linux VPS infrastructure behind Caddy with automatic HTTPS and supervised processes.</li>
        <li>Built an internal <strong>reconciliation dashboard</strong> that compares ad-platform conversion reports with CRM bookings per client and timezone — exposing 2–3× over-reporting on several accounts and an inactive CRM account still receiving ad spend.</li>
        <li>Build WordPress/WooCommerce sites (Elementor + Astra child themes), load catalogues through the REST API, and rescue broken stores: database restores, blank-page fixes, malware cleanup, payment gateway setup and host migrations.</li>
        <li>Run Linux hosting with Caddy, PM2 and systemd: automatic HTTPS, daily backups, uptime monitoring and alerting.</li>
      </ul>
    </section>

    <section class="r-section">
      <div class="r-section-head"><h2 class="r-label">Selected work</h2><span class="r-date">Public case studies</span></div>
      <div class="r-projects">
        <div class="r-project">
          <h3>Dream Soaps Med Spa <span>spadreamsoaps.com</span></h3>
          <p>34-page Las Vegas med spa site rebuilt as a fast static front end; a 3-step booking flow posts directly into the clinic's HighLevel calendars.</p>
        </div>
        <div class="r-project">
          <h3>Phenix Med Spa <span>phenixspa.com</span></h3>
          <p>Clinic storefront with a browser cart and Stripe-hosted Checkout. Prices and 13% HST are validated server-side; webhooks handle completed and async payments.</p>
        </div>
        <div class="r-project">
          <h3>Campaign landing page engine <span>160+ pages</span></h3>
          <p>Repeatable single-offer template with live appointment slots, GoHighLevel handoff and deduplicated Pixel + server-side CAPI events.</p>
        </div>
        <div class="r-project">
          <h3>Attribution reconciliation dashboard <span>Internal tool</span></h3>
          <p>Compares ad-reported conversions with CRM bookings per client and timezone; surfaced 2–3× over-reporting and an inactive CRM integration.</p>
        </div>
      </div>
    </section>

    <section class="r-section">
      <div class="r-section-head"><h2 class="r-label">Skills</h2></div>
      <div class="r-skills">${skills}</div>
    </section>

    <footer class="r-foot">
      <span>Portfolio · ${esc(displayUrl)}</span>
      <span>Live work · ${esc(displayUrl)}/live-sites/</span>
    </footer>
  </main>
</body>
</html>
`;
}

/* ==========================================================================
   404
   ========================================================================== */

export function notFoundPage() {
  const body = `
    <section class="notfound">
      <div class="wrap">
        <p class="eyebrow">Error 404</p>
        <h1>This page took a <em>wrong turn.</em></h1>
        <p>The link may be old, or the page may have moved. The work, the live sites and the way to reach me are all one click away.</p>
        <div class="btn-row">
          <a class="btn btn-ink" href="/">Back to home ${arrow("→")}</a>
          <a class="btn btn-outline" href="/work/">See selected work</a>
        </div>
        <div class="notfound-links">
          <a class="link-arrow" href="/live-sites/">Live sites ${arrow("→")}</a>
          <a class="link-arrow" href="/services/">Services ${arrow("→")}</a>
          <a class="link-arrow" href="/contact/">Contact ${arrow("→")}</a>
        </div>
      </div>
    </section>`;

  return layout({
    head: documentHead({
      title: "Page not found — Ivan Quezon",
      description: "That page could not be found. Explore Ivan Quezon's selected work, live sites or get in touch.",
      path: "",
      noindex: true,
    }),
    active: "",
    body,
    bodyClass: "page-404",
  });
}
