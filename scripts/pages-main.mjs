import {
  site,
  projects,
  liveSites,
  services,
  principles,
  nextProject,
} from "../src/data.mjs";
import {
  esc,
  siteOrigin,
  absUrl,
  img,
  hostOf,
  projectFlags,
  projectCoverUrl,
  italicLast,
  personNode,
  breadcrumbNode,
  graph,
  documentHead,
  layout,
  browserFrame,
  tickerBand,
  statsBand,
  siteCard,
  projectCard,
  landingFlow,
  breadcrumbHtml,
  liveGroups,
} from "./ui.mjs";

const arrow = (char = "→") => `<span class="arrow-icon" aria-hidden="true">${char}</span>`;
const tagList = (items) =>
  `<div class="tag-list">${items.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`;

/* ==========================================================================
   HOME
   ========================================================================== */

function workRow(p, i) {
  const flag = projectFlags[p.slug];
  const secondary = p.live
    ? `<a class="link-quiet" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">Visit live site <span aria-hidden="true">↗</span></a>`
    : `<a class="link-quiet" href="/services/#tracking">Tracking &amp; attribution services <span aria-hidden="true">→</span></a>`;

  return `<article class="work-row">
      <div class="work-media">
        <span class="work-flag${flag.ink ? " is-ink" : ""}">${esc(flag.text)}</span>
        ${browserFrame({
          image: p.image,
          alt: p.imageAlt,
          url: projectCoverUrl(p),
          live: Boolean(p.live),
          label: p.live ? "Live" : "Illustrative",
          link: `/work/${p.slug}/`,
        })}
      </div>
      <div class="work-content">
        <div class="work-index">
          <span class="work-no">Case 0${i + 1}</span><span class="work-dot"></span><span>${esc(p.kicker)}</span><span class="work-dot"></span><span>${esc(p.year)}</span>
        </div>
        <h3><a href="/work/${p.slug}/">${esc(p.name)}</a></h3>
        <p class="work-summary">${esc(p.summary)}</p>
        <p class="work-result">${esc(p.result)}</p>
        ${tagList(p.stack.slice(0, 4))}
        <div class="work-links">
          <a class="link-arrow" href="/work/${p.slug}/">Read case study ${arrow("→")}</a>
          ${secondary}
        </div>
      </div>
    </article>`;
}

function miniWorkCard(p) {
  const [w, h] = [1200, 833];
  return `<a class="mini-card" href="/work/${p.slug}/">
      <div class="mini-card-media"><img src="/assets/img/${p.image}" width="${w}" height="${h}" alt="${esc(p.imageAlt)}" loading="lazy" decoding="async"></div>
      <div class="mini-card-body">
        <span class="mini-card-kicker">${esc(p.categoryLabel)} · ${esc(p.year)}</span>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.summary)}</p>
        <span class="mini-card-foot"><span>Read case study</span><span class="arrow-icon" aria-hidden="true">↗</span></span>
      </div>
    </a>`;
}

export function homePage() {
  const featured = projects.slice(0, 4);
  const more = projects.slice(4);
  const previewSites = liveSites.slice(0, 6);

  const pathSteps = [
    ["01", "Ad or search click"],
    ["02", "Site or landing page"],
    ["03", "Checkout or CRM booking"],
    ["04", "Pixel + CAPI events"],
    ["05", "Reconciled reporting"],
  ];

  const body = `
    <section class="hero">
      <div class="wrap">
        <div class="hero-grid">
          <div class="hero-copy">
            <div class="hero-top hero-anim">
              <p class="eyebrow">Independent web developer · Remote · GMT+8</p>
              <p class="status-pill"><i></i> Available for select projects</p>
            </div>
            <h1 class="hero-anim hero-anim-2">
              <span class="line">Sites that sell.</span>
              <span class="line">Checkout that clears.</span>
              <span class="line"><em>Tracking you can trust.</em></span>
            </h1>
            <p class="hero-lead hero-anim hero-anim-3">I'm Ivan Quezon. For four years I've built and run the whole conversion path for clinics, stores and agencies — the site, the payment flow, the ad tracking, and the servers underneath.</p>
            <div class="hero-actions hero-anim hero-anim-3">
              <a class="btn btn-ink" href="#selected-work">See selected work ${arrow("↓")}</a>
              <a class="btn btn-outline" href="/live-sites/">Open live sites ${arrow("↗")}</a>
            </div>
            <p class="hero-proof hero-anim hero-anim-4"><span class="status-dot"></span> Currently running 500+ sites &amp; landing pages on infrastructure I manage</p>
          </div>
          <div class="hero-visual hero-anim hero-anim-3">
            <div class="hero-stamp" aria-hidden="true">WEB<br>DEV<br>2026</div>
            <div class="hero-shot">
              ${browserFrame({
                image: "phenix.webp",
                alt: "Phenix Med Spa homepage — a live storefront built by Ivan Quezon",
                url: "phenixspa.com",
                live: true,
                eager: true,
              })}
            </div>
            <div class="hero-float">
              <span class="hero-float-icon" aria-hidden="true">↗</span>
              <div><strong>Phenix Med Spa — live storefront</strong><span>Cart → Stripe Checkout · 13% HST server-side</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    ${tickerBand()}
    ${statsBand()}

    <section class="section" id="selected-work" aria-labelledby="work-title">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-main">
            <p class="eyebrow">01 / Selected work</p>
            <h2 class="section-title" id="work-title">Work that ships — and <em>keeps working.</em></h2>
          </div>
          <div class="section-head-side">
            <p>Six projects that show the range: clinic sites, a live Stripe storefront, a 160-page campaign engine, and the dashboard that checks whether any of it actually booked.</p>
            <a class="link-arrow" href="/work/">All six case studies ${arrow("→")}</a>
          </div>
        </div>

        <div class="work-list">
          ${featured.map(workRow).join("\n")}
        </div>

        <div class="more-work">
          <div class="more-head">
            <h3>Also in the portfolio</h3>
            <p>Storefront migrations and a brand-forward Next.js build.</p>
          </div>
          <div class="more-grid">
            ${more.map(miniWorkCard).join("\n")}
            <a class="mini-card is-directory" href="/live-sites/">
              <div class="directory-top"><span>Live site directory</span><span class="status-pill"><i></i> 10 verified links</span></div>
              <h3>Open the work. <em>Literally.</em></h3>
              <p>Ten production sites and campaign pages, live right now — with screenshots taken straight from the browser.</p>
              <span class="mini-card-foot"><span>Browse the directory</span><span class="arrow-icon" aria-hidden="true">↗</span></span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="dark-band" aria-labelledby="capabilities-title">
      <div class="wrap">
        <div class="dark-grid">
          <div class="dark-lead">
            <p class="eyebrow eyebrow-light">02 / What I do</p>
            <h2 id="capabilities-title">From first click to <em>booked appointment.</em></h2>
            <p>Most projects don't need another specialist to hand things off to. They need one developer who can hold the site, checkout, tracking and server in their head at once.</p>
            <a class="link-arrow" href="/services/">Explore services ${arrow("→")}</a>
          </div>
          <div class="service-rows">
            ${services
              .map(
                (s) => `<a class="service-row" href="/services/#${s.slug}">
              <span class="service-no">${s.no}</span>
              <div><h3>${esc(s.title)}</h3><p>${esc(s.summary)}</p></div>
              <span class="row-arrow" aria-hidden="true">↗</span>
            </a>`
              )
              .join("\n")}
          </div>
        </div>

        <div class="path-strip">
          <p class="path-label">The path I own</p>
          <div class="path-flow">
            ${pathSteps
              .map(
                ([no, label], i) =>
                  `${i > 0 ? '<span class="path-arrow" aria-hidden="true">→</span>' : ""}<span class="path-step${
                    i === pathSteps.length - 1 ? " is-end" : ""
                  }"><i>${no}</i>${esc(label)}</span>`
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="live-title">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-main">
            <p class="eyebrow">03 / Live on the web</p>
            <h2 class="section-title" id="live-title">Don't take my word for it. <em>Open them.</em></h2>
          </div>
          <div class="section-head-side">
            <p>Ten production sites and campaign pages, checked live in December 2026. No mockups in this row — every screenshot was taken from the real URL.</p>
            <a class="link-arrow" href="/live-sites/">Browse all 10 live sites ${arrow("→")}</a>
          </div>
        </div>
        <div class="site-grid">
          ${previewSites.map((s) => siteCard(s)).join("\n")}
        </div>
        <div class="directory-note">
          <span><span class="status-dot"></span> Last verified 28 December 2026</span>
          <span>Client-owned sites · links open in a new tab</span>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="approach-title">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-main">
            <p class="eyebrow">04 / How I work</p>
            <h2 class="section-title" id="approach-title">Fewer hand-offs. <em>More ownership.</em></h2>
          </div>
          <div class="section-head-side">
            <p>I quote clearly, I don't disappear, and I tell you when something is the wrong move before I build it.</p>
          </div>
        </div>
        <div class="approach-grid">
          <p class="approach-quote">I'd rather own the <em>whole path</em> than hand you three vendors and a maybe.</p>
          <div class="approach-copy">
            <p>Most of the problems I get called in for live in the seams — between the page and the booking form, between the booking and the CRM, between what the ad platform reports and what actually showed up.</p>
            <p>So that's where I work: one developer who can design the front end, wire the payment or booking flow, set up the tracking, and keep the server alive afterwards.</p>
            <div class="approach-points">
              ${principles
                .slice(0, 3)
                .map(
                  (p) => `<div class="approach-point">
                <span class="no">${p.n}</span>
                <div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>
              </div>`
                )
                .join("\n")}
            </div>
            <a class="link-arrow" href="/about/">More about how I work ${arrow("→")}</a>
          </div>
        </div>
      </div>
    </section>`;

  const jsonLd = graph(
    personNode(),
    {
      "@type": "WebSite",
      "@id": `${siteOrigin}/#website`,
      url: `${siteOrigin}/`,
      name: `${site.name} — Portfolio`,
      description: site.defaultDescription,
      inLanguage: "en",
      publisher: { "@id": `${siteOrigin}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteOrigin}/#webpage`,
      url: `${siteOrigin}/`,
      name: site.defaultTitle,
      isPartOf: { "@id": `${siteOrigin}/#website` },
      about: { "@id": `${siteOrigin}/#person` },
      primaryImageOfPage: absUrl("/assets/og.png"),
    }
  );

  return layout({
    head: documentHead({
      title: site.defaultTitle,
      description: site.defaultDescription,
      path: "/",
      jsonLd,
      extraHead: '<link rel="preload" as="image" href="/assets/img/phenix.webp" fetchpriority="high">',
    }),
    active: "home",
    body,
    bodyClass: "page-home",
  });
}

/* ==========================================================================
   WORK INDEX
   ========================================================================== */

export function workPage() {
  const categories = [
    { key: "all", label: "All", count: projects.length },
    { key: "websites", label: "Websites", count: projects.filter((p) => p.category === "websites").length },
    { key: "commerce", label: "Commerce", count: projects.filter((p) => p.category === "commerce").length },
    { key: "campaigns", label: "Campaigns", count: projects.filter((p) => p.category === "campaigns").length },
    { key: "systems", label: "Systems", count: projects.filter((p) => p.category === "systems").length },
  ];

  const description =
    "Six case studies by Ivan Quezon: med spa websites, a live Stripe storefront, a 160+ page campaign engine, an attribution dashboard and Next.js migrations.";

  const body = `
    <section class="page-hero">
      <div class="wrap">
        ${breadcrumbHtml([{ name: "Home", path: "/" }, { name: "Work" }])}
        <div class="page-hero-grid">
          <div>
            <p class="eyebrow">Portfolio · 2026</p>
            <h1>Selected work. <em>Real receipts.</em></h1>
          </div>
          <div class="page-hero-lead">
            <p>Clinic sites, Stripe storefronts, a campaign-page engine and an attribution tool — all built for real traffic, real bookings and real money. Filter by what you need to see.</p>
            <div class="page-hero-meta">
              <span><strong>06</strong> case studies</span>
              <span><strong>10</strong> live links</span>
              <span><strong>Dec 2026</strong> verified</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-tight" aria-label="Projects">
      <div class="wrap" data-filter-scope>
        <div class="filter-bar" data-filter-bar role="group" aria-label="Filter projects by category">
          ${categories
            .map(
              (c, i) =>
                `<button class="filter-btn" type="button" data-filter="${c.key}" aria-pressed="${
                  i === 0 ? "true" : "false"
                }">${c.label} <sup>${String(c.count).padStart(2, "0")}</sup></button>`
            )
            .join("\n          ")}
          <span class="filter-count" data-filter-count aria-live="polite">Showing ${projects.length} of ${projects.length} projects</span>
        </div>
        <div class="work-grid" data-filter-grid data-count-noun="projects" data-count-singular="project">
          ${projects.map(projectCard).join("\n")}
        </div>

        <div class="callout callout-dark">
          <div>
            <p class="eyebrow eyebrow-light">More proof, one click away</p>
            <h2>Prefer to see them <em>in the wild?</em></h2>
            <p>Ten production sites and campaign pages, all live and linked — from Las Vegas med spas to an Etobicoke checkout and a Tulsa spa storefront.</p>
          </div>
          <div class="btn-row">
            <a class="btn btn-accent" href="/live-sites/">Open the live directory ${arrow("↗")}</a>
          </div>
        </div>
      </div>
    </section>`;

  const jsonLd = graph(
    personNode(),
    {
      "@type": "CollectionPage",
      "@id": absUrl("/work/#page"),
      url: absUrl("/work/"),
      name: "Work — Ivan Quezon",
      description,
      isPartOf: { "@id": `${siteOrigin}/#website` },
      about: { "@id": `${siteOrigin}/#person` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: absUrl(`/work/${p.slug}/`),
          name: p.name,
        })),
      },
    },
    breadcrumbNode([{ name: "Home", path: "/" }, { name: "Work", path: "/work/" }])
  );

  return layout({
    head: documentHead({
      title: "Work — Ivan Quezon | Websites, checkout & tracking case studies",
      description,
      path: "/work/",
      jsonLd,
    }),
    active: "work",
    body,
    bodyClass: "page-work",
  });
}

/* ==========================================================================
   CASE STUDY
   ========================================================================== */

export function casePage(p, index) {
  const isDashboard = p.slug === "attribution-dashboard";
  const coverUrl = projectCoverUrl(p);

  const disclaimer = isDashboard
    ? `<div class="case-disclaimer" role="note">
          <span class="disc-mark" aria-hidden="true">i</span>
          <div><strong>Illustrative reconstruction.</strong> The live dashboard and client data are private. Every account label, figure and chart on this page is synthetic; no client names or real numbers appear.</div>
        </div>`
    : "";

  const sectionHtml = p.sections
    .map((s, i) => {
      let extra = "";
      if (s.html) extra += s.html;
      if (s.list && s.list.length) {
        extra += `${s.listTitle ? `<h3>${esc(s.listTitle)}</h3>` : ""}<ul>${s.list
          .map((item) => `<li>${item}</li>`)
          .join("")}</ul>`;
      }
      if (s.extra === "landing-flow") extra += landingFlow();
      return `<section class="case-section" id="section-${i + 1}">
          <p class="label">${esc(s.label)}</p>
          <h2>${s.title}</h2>
          ${extra}
        </section>`;
    })
    .join("\n        ");

  const hasGallery = Array.isArray(p.gallery) && p.gallery.length > 0;
  const phonesOnly = hasGallery && p.gallery.every((g) => g.kind === "phone");
  const single = hasGallery && p.gallery.length === 1;

  const galleryHtml = hasGallery
    ? `<section class="case-gallery" aria-label="Screenshots from the project">
          <div class="gallery-head"><p class="label">From the live site</p></div>
          <div class="gallery-grid${phonesOnly ? " is-phones" : ""}">
            ${p.gallery
              .map((g) => {
                if (g.kind === "wide") {
                  return `<figure class="gallery-item kind-wide">
                ${browserFrame({
                  image: g.src,
                  alt: g.alt,
                  url: coverUrl,
                  live: Boolean(p.live),
                  label: p.live ? "Live" : "Illustrative",
                })}
                <figcaption>${esc(g.caption)}</figcaption>
              </figure>`;
                }
                return `<figure class="gallery-item kind-phone${phonesOnly && single ? " kind-single" : ""}">
                <div class="phone-frame">${img(g.src, g.alt)}</div>
                <figcaption>${esc(g.caption)}</figcaption>
              </figure>`;
              })
              .join("\n            ")}
          </div>
        </section>`
    : "";

  const noteHtml =
    p.note && !isDashboard
      ? `<p class="case-note${phonesOnly ? " case-note-center" : ""}">${esc(p.note)}</p>`
      : "";

  const asideNote = isDashboard
    ? "Private internal tool. No live link is published; the screen at the top is an illustrative reconstruction."
    : p.live
    ? `Live at ${hostOf(p.live)} — screenshots captured from the live site in December 2026.`
    : "";

  const next = nextProject(p.slug);
  const nextCase = `<a class="next-case" href="/work/${next.slug}/" aria-label="Next project: ${esc(next.name)}">
        <div class="next-case-copy">
          <p class="eyebrow eyebrow-light">Next project</p>
          <h2>${italicLast(next.name)}</h2>
          <p>${esc(next.summary)}</p>
          <span class="link-arrow">Read case study ${arrow("→")}</span>
        </div>
        <div class="next-case-media">
          ${img(next.image, next.imageAlt)}
        </div>
      </a>`;

  const body = `
    <section class="case-hero">
      <div class="wrap">
        ${breadcrumbHtml([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work/" },
          { name: p.name },
        ])}
        <div class="case-head">
          <div>
            <p class="eyebrow">Case ${String(index + 1).padStart(2, "0")} · ${esc(p.kicker)}</p>
            <h1>${esc(p.name)}</h1>
          </div>
          <div class="case-head-side">
            <p class="case-headline">${esc(p.headline)}</p>
            <p class="case-summary">${esc(p.summary)}</p>
            <div class="case-head-actions">
              ${
                p.live
                  ? `<a class="btn btn-ink" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">Visit live site ${arrow("↗")}</a>`
                  : ""
              }
              <a class="btn btn-outline" href="/contact/">Start a similar project</a>
            </div>
          </div>
        </div>

        <figure class="case-cover">
          ${browserFrame({
            image: p.image,
            alt: p.imageAlt,
            url: coverUrl,
            live: Boolean(p.live),
            label: isDashboard ? "Illustrative" : "Live",
            eager: true,
          })}
          <figcaption>
            <span>${
              isDashboard
                ? "Illustrative reconstruction · synthetic figures · client names removed"
                : `Live capture · ${coverUrl} · December 2026`
            }</span>
            <span>${esc(p.categoryLabel)} / ${esc(p.year)}</span>
          </figcaption>
        </figure>

        ${disclaimer}

        <div class="case-metrics">
          ${p.metrics
            .map(([value, label]) => `<div class="case-metric"><strong>${esc(value)}</strong><span>${esc(label)}</span></div>`)
            .join("\n          ")}
        </div>
      </div>
    </section>

    <div class="wrap">
      <div class="case-layout">
        <aside class="case-aside" aria-label="Project details">
          <dl class="case-meta-list">
            <div class="case-meta"><dt>Client / context</dt><dd>${esc(p.client)}</dd></div>
            <div class="case-meta"><dt>Role</dt><dd>${esc(p.role)}</dd></div>
            <div class="case-meta"><dt>Year</dt><dd>${esc(p.year)}</dd></div>
            <div class="case-meta"><dt>${p.live ? "Live site" : "Status"}</dt><dd>${
              p.live
                ? `<a href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">${esc(hostOf(p.live))} ↗</a>`
                : esc(p.browserUrl)
            }</dd></div>
          </dl>
          ${tagList(p.stack)}
          ${asideNote ? `<p class="case-aside-note">${esc(asideNote)}</p>` : ""}
        </aside>

        <article class="case-article">
        ${sectionHtml}
        ${galleryHtml}
        ${noteHtml}
        </article>
      </div>

      ${nextCase}
    </div>`;

  const description = p.summary.length > 200 ? `${p.summary.slice(0, 197).trim()}…` : p.summary;
  const jsonLd = graph(
    personNode(),
    {
      "@type": "CreativeWork",
      "@id": absUrl(`/work/${p.slug}/#case-study`),
      url: absUrl(`/work/${p.slug}/`),
      name: `${p.name} — case study`,
      headline: p.headline,
      description: p.summary,
      genre: "Case study",
      keywords: p.stack.join(", "),
      image: absUrl(`/assets/img/${p.image}`),
      creator: { "@id": `${siteOrigin}/#person` },
      isPartOf: { "@id": `${siteOrigin}/#website` },
      about: p.client,
      ...(p.live ? { sameAs: [p.live] } : {}),
    },
    breadcrumbNode([
      { name: "Home", path: "/" },
      { name: "Work", path: "/work/" },
      { name: p.name, path: `/work/${p.slug}/` },
    ])
  );

  return layout({
    head: documentHead({
      title: `${p.name} — Case study | Ivan Quezon`,
      description,
      path: `/work/${p.slug}/`,
      type: "article",
      image: `/assets/img/${p.image}`,
      imageAlt: p.imageAlt,
      jsonLd,
    }),
    active: "work",
    body,
    bodyClass: `page-case page-case-${p.slug}`,
  });
}

/* ==========================================================================
   LIVE SITES
   ========================================================================== */

export function liveSitesPage() {
  const groupMeta = [
    { key: "all", label: "All", count: liveSites.length },
    { key: "sites", label: "Clinic & spa sites", count: liveSites.filter((s) => liveGroups[s.name] === "sites").length },
    { key: "commerce", label: "Storefronts & payments", count: liveSites.filter((s) => liveGroups[s.name] === "commerce").length },
    { key: "campaigns", label: "Campaign pages", count: liveSites.filter((s) => liveGroups[s.name] === "campaigns").length },
  ];

  const description =
    "Ten live websites and campaign pages built by Ivan Quezon — med spa sites, Stripe storefronts and a tracked landing page, all verified live in December 2026.";

  const body = `
    <section class="page-hero">
      <div class="wrap">
        ${breadcrumbHtml([{ name: "Home", path: "/" }, { name: "Live sites" }])}
        <div class="page-hero-grid">
          <div>
            <p class="eyebrow">Live site directory · 10 verified links</p>
            <h1>Ten live sites. <em>Open them yourself.</em></h1>
          </div>
          <div class="page-hero-lead">
            <p>No mockups, no dead links. Every site below was checked live on 28 December 2026 — clinic and spa sites, storefronts with real payments, and a campaign landing page.</p>
            <div class="page-hero-meta">
              <span><strong>10 / 10</strong> returned HTTP 200</span>
              <span><strong>Dec 28, 2026</strong> last checked</span>
              <span><strong>Captured live</strong> screenshots</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-tight" aria-label="Live sites directory">
      <div class="wrap" data-filter-scope>
        <div class="filter-bar" data-filter-bar role="group" aria-label="Filter live sites">
          ${groupMeta
            .map(
              (g, i) =>
                `<button class="filter-btn" type="button" data-filter="${g.key}" aria-pressed="${
                  i === 0 ? "true" : "false"
                }">${g.label} <sup>${String(g.count).padStart(2, "0")}</sup></button>`
            )
            .join("\n          ")}
          <span class="filter-count" data-filter-count aria-live="polite">Showing ${liveSites.length} of ${liveSites.length} live sites</span>
        </div>

        <div class="site-grid" data-filter-grid data-count-noun="live sites" data-count-singular="live site">
          ${liveSites.map((s) => siteCard(s, { showTags: true })).join("\n")}
        </div>

        <div class="directory-note">
          <span><span class="status-dot"></span> Last verified 28 December 2026</span>
          <span>Client-owned sites may change over time · if a link misbehaves, <a class="text-link" href="mailto:${site.email}">tell me</a></span>
        </div>

        <div class="callout callout-dark">
          <div>
            <p class="eyebrow eyebrow-light">Behind the public list</p>
            <h2>160+ landing pages. 18 Next.js apps. <em>One server.</em></h2>
            <p>Most of the fleet runs behind agency accounts, so this directory is only a slice. The case studies go deeper: how the pages book appointments, how the checkouts charge the right tax, and how the tracking is reconciled.</p>
          </div>
          <div class="btn-row">
            <a class="btn btn-accent" href="/work/landing-page-engine/">Read the landing page case study ${arrow("→")}</a>
            <a class="btn btn-outline-light" href="/work/">See all work</a>
          </div>
        </div>
      </div>
    </section>`;

  const jsonLd = graph(
    personNode(),
    {
      "@type": "CollectionPage",
      "@id": absUrl("/live-sites/#page"),
      url: absUrl("/live-sites/"),
      name: "Live sites — Ivan Quezon",
      description,
      isPartOf: { "@id": `${siteOrigin}/#website` },
      about: { "@id": `${siteOrigin}/#person` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: liveSites.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.name,
          url: s.url,
        })),
      },
    },
    breadcrumbNode([{ name: "Home", path: "/" }, { name: "Live sites", path: "/live-sites/" }])
  );

  return layout({
    head: documentHead({
      title: "Live sites — Ivan Quezon | Websites & landing pages to open now",
      description,
      path: "/live-sites/",
      jsonLd,
    }),
    active: "live",
    body,
    bodyClass: "page-live",
  });
}
