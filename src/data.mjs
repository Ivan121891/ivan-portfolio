export const site = {
  url: process.env.SITE_URL || 'https://ivanquezon.vercel.app',
  name: 'Ivan Quezon',
  fullName: 'Ivan Raph C. Quezon',
  role: 'Full-stack web developer',
  email: 'ivanralphquezon@gmail.com',
  github: 'https://github.com/Ivan121891',
  resumePdf: '/assets/ivan-quezon-resume.pdf',
  location: 'Philippines · GMT+8 · Remote',
  defaultTitle: 'Ivan Quezon — Web developer, checkout & conversion tracking',
  defaultDescription:
    'Ivan Quezon is a full-stack web developer with 4 years of remote experience building Next.js and WordPress sites, Stripe checkout, campaign landing pages, and conversion tracking.',
};

export const stats = [
  { value: '500', suffix: '+', label: 'Sites & landing pages managed' },
  { value: '160', suffix: '+', label: 'Campaign landing pages shipped' },
  { value: '18', suffix: '', label: 'Next.js apps in production' },
  { value: '4', suffix: '', label: 'Years working remotely' },
];

export const ticker = [
  'Next.js',
  'WordPress',
  'WooCommerce',
  'Stripe',
  'Meta Conversions API',
  'GoHighLevel',
  'Caddy',
  'Docker',
  'Linux VPS',
  'Affirm',
];

export const projects = [
  {
    slug: 'dream-soaps',
    name: 'Dream Soaps Med Spa',
    shortName: 'Dream Soaps',
    headline: '34 pages, one clear path to a booked visit.',
    kicker: 'Med spa website',
    category: 'websites',
    categoryLabel: 'Websites',
    year: '2026',
    image: 'dreamsoaps.webp',
    imageAlt: 'Dream Soaps Med Spa homepage — “Skin, laser and injectables, planned around you”',
    live: 'https://spadreamsoaps.com',
    browserUrl: 'spadreamsoaps.com',
    summary:
      'A 34-page Las Vegas med spa site rebuilt around treatment discovery and a booking flow wired straight into the clinic’s own calendars.',
    result: '34 pages live · booking connected to HighLevel',
    client: 'Dream Soaps Med Spa — Las Vegas, NV',
    role: 'Design engineering, front end, booking integration, deployment',
    stack: ['Static HTML/CSS/JS', 'HighLevel calendars', 'Node.js', 'Caddy', 'Local SEO'],
    metrics: [
      ['34', 'pages live'],
      ['3-step', 'booking flow'],
      ['Dec 2026', 'relaunch'],
    ],
    sections: [
      {
        label: '01 — The brief',
        title: 'A clinic that had outgrown its WordPress site.',
        html: `<p>Dream Soaps is a busy Las Vegas med spa with a deep menu: injectables, lasers, facials, body treatments, a membership and rotating first-visit offers. The old WordPress site made all of it feel heavier than it needed to be — plugin overhead, patchwork templates, and a booking step that lived away from the offer a patient had just read.</p>
        <p>The goal was straightforward: make the site fast, make each offer easy to understand, and let a visitor go from “I want that” to “I’m booked” without leaving the site.</p>`,
      },
      {
        label: '02 — What I built',
        title: 'A fast static site with booking at its centre.',
        html: `<p>I rebuilt the front end as a 34-page static site with one clean, mobile-first system. Treatment pages, special offers, before-and-after, reviews, membership, policies and patient agreements share the same typographic scale and a single obvious next action.</p>
        <p>The booking flow at <code>/book</code> lets a patient choose a treatment, pick a day and time, add their details and confirm. The form posts to a small Node integration that writes directly into Dream Soaps’ own HighLevel calendars.</p>
        <p>Around the site I handled the production details that are easy to skip: clean URLs, local SEO metadata and sitemaps, preserved legacy WordPress uploads, redirects, and automatic HTTPS behind Caddy.</p>
        <ul>
          <li>34 static pages covering treatments, offers, reviews, membership and patient policies</li>
          <li>Live date-and-time booking backed by Dream Soaps’ HighLevel calendars</li>
          <li>No page builder or plugin stack on the front end — fast pages and a simple publishing path</li>
        </ul>`,
      },
      {
        label: '03 — The outcome',
        title: 'Live, bookable, and much easier to maintain.',
        html: `<p>Dream Soaps relaunched on the new site in December 2026. Patients can browse the full menu, pick a first-visit offer and reserve a real appointment slot; the clinic sees those bookings in calendars it already uses.</p>
        <p>With the front end reduced to static files and a single booking integration, the site loads quickly, breaks less often, and is cheap to host. New offers and treatment pages fit the existing system instead of adding another plugin.</p>`,
      },
    ],
    gallery: [
      { src: 'dreamsoaps-book.webp', alt: 'Dream Soaps booking flow showing a Korean Facial offer with day and time options', caption: 'The live /book flow: offer, day and time selection in one step.', kind: 'wide' },
      { src: 'dreamsoaps-mobile.webp', alt: 'Dream Soaps mobile homepage', caption: 'Mobile-first hero with persistent booking and offers tabs.', kind: 'phone' },
    ],
  },
  {
    slug: 'phenix-med-spa',
    name: 'Phenix Med Spa',
    shortName: 'Phenix',
    headline: 'A med spa storefront that can actually take payments.',
    kicker: 'Storefront & checkout',
    category: 'commerce',
    categoryLabel: 'Commerce',
    year: '2026',
    image: 'phenix.webp',
    imageAlt: 'Phenix Med Spa homepage with warm clinic interior and treatment navigation',
    live: 'https://phenixspa.com',
    browserUrl: 'phenixspa.com',
    summary:
      'A conversion-focused med spa site with a real cart and Stripe-hosted checkout — built, tested and live in Etobicoke.',
    result: 'Cart → Stripe Checkout · prices and 13% HST validated server-side',
    client: 'Phenix Med Spa — Etobicoke, Ontario',
    role: 'Front end, Node payment service, Stripe integration, deployment',
    stack: ['Static site generator', 'Node.js', 'Stripe Checkout', 'Webhooks', 'Caddy'],
    metrics: [
      ['13%', 'HST handled server-side'],
      ['2', 'Stripe webhook events handled'],
      ['Dec 2026', 'live launch'],
    ],
    sections: [
      {
        label: '01 — The brief',
        title: 'Sell first-visit offers online without a heavy ecommerce stack.',
        html: `<p>Phenix Med Spa in Etobicoke wanted to sell first-visit facial offers online. The menu mixes fixed prices, “from” prices and in-clinic consultations, and every order needs 13% HST. Adding a full ecommerce platform would have been overkill; leaving payments out would have left money on the table.</p>
        <p>The site had to feel like a premium clinic — and the payment path had to be exact.</p>`,
      },
      {
        label: '02 — What I built',
        title: 'A small payment server behind a fast static site.',
        html: `<p>I generated the site as a fast static front end with treatment pages, prices and a browser-persisted cart. A small Node service behind Caddy owns the money part.</p>
        <p>When a customer checks out, the service reloads every line from the server-side catalogue, recalculates HST, refuses any mismatched total, creates a Stripe Checkout session and handles the <code>checkout.session.completed</code> and <code>checkout.session.async_payment_succeeded</code> webhooks. Customers get Stripe’s hosted checkout and a thank-you page; the clinic sees orders in Stripe.</p>
        <p>Adding or changing a treatment happens in one data file, without touching the payment logic. Checkout was exercised against a mock Stripe during QA, never against the live keys.</p>
        <ul>
          <li>Browser cart with server-side price and tax validation</li>
          <li>Stripe-hosted Checkout for cards, Apple Pay and Google Pay</li>
          <li>Webhook handling for completed and asynchronous payments</li>
          <li>Static treatment pages with a clear buy-or-book choice on every offer</li>
        </ul>`,
      },
      {
        label: '03 — The outcome',
        title: 'A storefront that takes payments and stays small enough to trust.',
        html: `<p>Phenix went live in December 2026 with real cart and checkout flows. Prices and 13% HST are calculated in one place, the client owns the Stripe account and the site runs on infrastructure it controls.</p>
        <p>The whole stack is deliberately small: static pages, one payment service, one catalogue. That keeps the attack surface narrow and makes maintenance predictable.</p>`,
      },
    ],
    gallery: [
      { src: 'phenix-cart.webp', alt: 'Phenix Med Spa cart with two treatments, 13% HST and CAD total', caption: 'Cart with server-validated totals and 13% HST calculated in one place.', kind: 'wide' },
      { src: 'phenix-cart-mobile.webp', alt: 'Phenix Med Spa cart on mobile', caption: 'The same checkout path on mobile.', kind: 'phone' },
    ],
  },
  {
    slug: 'landing-page-engine',
    name: 'Campaign landing page engine',
    shortName: 'Landing page engine',
    headline: '160+ landing pages. One tracking system that holds up.',
    kicker: 'Campaign landing pages',
    category: 'campaigns',
    categoryLabel: 'Campaigns',
    year: '2025 — 2026',
    image: 'lume.webp',
    imageAlt: 'Lume Aesthetics landing page for Bye Bye Eye Bags with live date picker',
    live: 'https://lume-eyebags.ilovefacialtreatment.com',
    browserUrl: 'lume-eyebags.ilovefacialtreatment.com',
    summary:
      '160+ single-offer landing pages built on one repeatable system: mobile-first booking, Meta Pixel, server-side Conversions API and CRM handoff.',
    result: '160+ pages shipped · browser + server events deduplicated · bookings into CRM',
    client: 'Aesthetics clinics & agency accounts',
    role: 'Template design, tracking architecture, CAPI service, deployment',
    stack: ['Mobile-first HTML/CSS/JS', 'Meta Pixel', 'Conversions API', 'GoHighLevel', 'Node.js', 'Caddy'],
    metrics: [
      ['160+', 'pages shipped'],
      ['2×', 'events, deduplicated'],
      ['<1 hr', 'to launch from template'],
    ],
    sections: [
      {
        label: '01 — The brief',
        title: 'Ads were clicking. Bookings and tracking were leaking.',
        html: `<p>The clinics running Meta ads didn’t have a traffic problem; they had a follow-through problem. Ads landed on generic service pages, booking took too many taps, and conversion tracking depended on a browser pixel that iOS increasingly blocks. When the pixel missed a booking, the campaign optimised on incomplete data.</p>
        <p>Every clinic also had its own pixel, calendar, timezone, business hours and offer — so a one-off build for each page wasn’t viable.</p>`,
      },
      {
        label: '02 — What I built',
        title: 'A repeatable page, wired to booking and to both sides of Meta.',
        html: `<p>I built a template for single-offer, mobile-first landing pages: the treatment, proof, FAQ, live appointment slots and a short booking form. The form posts directly into GoHighLevel, so the appointment lands in the clinic’s CRM with no manual handoff.</p>
        <p>Each page loads a Meta Pixel and sends the same conversion server-side through a Conversions API service. Both events share an event ID, so Meta deduplicates the browser and server signals instead of counting the booking twice. Pixel IDs, calendars, timezones and business hours are configured per page.</p>
        <p>A new offer can be cloned, configured and live in under an hour. Some campaigns add a new-guest gift-wheel prompt; tracking and booking stay the same.</p>`,
        extra: 'landing-flow',
        list: [],
      },
      {
        label: '03 — The outcome',
        title: 'More campaigns shipped, with conversion data that can be trusted.',
        html: `<p>More than 160 pages now run on the system across roughly 20 clinic accounts. Bookings flow into the right CRM calendars, conversion events still register when browser tracking is blocked, and launching a new offer takes under an hour instead of a new development cycle.</p>
        <p>The same architecture feeds the reconciliation work: what the ad platform reports can be checked against what the CRM actually booked.</p>`,
      },
    ],
    gallery: [
      { src: 'lume-mobile.webp', alt: 'Lume Aesthetics mobile landing page with a date picker for Bye Bye Eye Bags', caption: 'Lume Aesthetics — offer, live date picker and booking in one mobile screen.', kind: 'phone' },
      { src: 'solaire-mobile.webp', alt: 'Solaire Medical Spa mobile landing page for the Bye Bye Double Chin treatment', caption: 'Solaire Medical Spa — a second offer running the same template and tracking stack.', kind: 'phone' },
    ],
    note: 'The pages are intentionally mobile-first: the offer, live appointment slots and booking form are designed to fit one phone screen before the first scroll.',
  },
  {
    slug: 'attribution-dashboard',
    name: 'Attribution reconciliation dashboard',
    shortName: 'Attribution dashboard',
    headline: 'The dashboard that caught conversions counted 2–3×.',
    kicker: 'Internal tooling & attribution',
    category: 'systems',
    categoryLabel: 'Systems',
    year: '2026',
    image: 'dashboard.webp',
    imageAlt: 'Illustrative conversion reconciliation dashboard comparing ad-reported conversions with CRM bookings',
    live: null,
    browserUrl: 'internal · conversion reconciliation',
    summary:
      'A reconciliation dashboard that compares ad-platform conversion claims with actual CRM bookings — and exposed 2–3× over-reporting across several accounts.',
    result: '2–3× over-reporting exposed · inactive CRM account caught',
    client: 'Private agency reporting tool',
    role: 'API integrations, matching logic, dashboard UI, access control',
    stack: ['Node.js', 'Ad platform reporting API', 'CRM API', 'Auth', 'Dashboards'],
    metrics: [
      ['2–3×', 'over-reporting exposed'],
      ['1', 'inactive CRM account caught'],
      ['Per client', 'timezone-aware matching'],
    ],
    sections: [
      {
        label: '01 — The brief',
        title: 'Two dashboards. Two different truths.',
        html: `<p>The ad platform said conversions were up. The CRM said appointments weren’t. Both dashboards looked authoritative, and they disagreed by a factor of two or three. Without knowing which number was real, budget decisions were guesswork — and some accounts were paying for traffic that never reached a working CRM.</p>`,
      },
      {
        label: '02 — What I built',
        title: 'One service that pulls both sides and shows the gap.',
        html: `<p>I built an internal Node service that pulls ad-platform reporting and CRM records, matches them per client, and renders an authenticated reconciliation dashboard. Matching respects each client’s timezone and business hours, so an appointment booked late on a Friday doesn’t land in the wrong reporting day.</p>
        <p>The dashboard compares reported conversions with confirmed bookings, calculates the variance and flags accounts past a threshold. It also makes the cause visible, not just the number.</p>`,
        listTitle: 'What it surfaced',
        list: [
          'Several accounts were double-counting conversion events — reported figures ran <strong>2–3× actual bookings</strong> on affected pixels.',
          'One CRM account had silently gone inactive while still receiving ad spend.',
          'Some smaller gaps were timezone or date-boundary mismatches, corrected by per-client matching.',
        ],
      },
      {
        label: '03 — The outcome',
        title: 'A short list of fixes instead of an attribution argument.',
        html: `<p>The tool turned a philosophical debate into concrete work: duplicate events could be traced and fixed, the inactive CRM connection was surfaced, and the team gained one place to compare ad-reported conversions with booked appointments.</p>
        <p>The production tool and client data stay private. The image on this page is an illustrative reconstruction with synthetic figures; account names and client numbers have been removed.</p>`,
      },
    ],
    gallery: [],
    note: 'Illustrative reconstruction · synthetic figures · client names and client data removed.',
    coverClass: 'is-dashboard',
  },
  {
    slug: 'truffoire-alabama',
    name: 'Truffoire Alabama',
    shortName: 'Truffoire',
    headline: 'A Next.js storefront moved onto infrastructure the client owns.',
    kicker: 'Skincare storefront migration',
    category: 'commerce',
    categoryLabel: 'Commerce',
    year: '2026',
    image: 'truffoire.webp',
    imageAlt: 'Truffoire Alabama homepage — “Exceptional skin starts here”',
    live: 'https://truffoirealabama.com',
    browserUrl: 'truffoirealabama.com',
    summary:
      'A Next.js skincare storefront migrated off Vercel onto managed infrastructure, with a real Stripe checkout flow and its own domain.',
    result: 'Next.js 16 · live Stripe checkout · managed VPS',
    client: 'Truffoire Alabama — Huntsville, AL',
    role: 'Migration, checkout integration, deployment, DNS cutover',
    stack: ['Next.js 16', 'React 19', 'Stripe embedded checkout', 'Caddy', 'Linux VPS'],
    metrics: [
      ['Next.js 16', 'storefront'],
      ['Stripe', 'embedded checkout'],
      ['VPS', 'managed hosting'],
    ],
    sections: [
      {
        label: '01 — The brief',
        title: 'Off the managed platform, without a placeholder checkout.',
        html: `<p>Truffoire Alabama needed its skincare storefront off Vercel and onto infrastructure the business controls. The front end looked finished, but checkout was still a placeholder: customers could browse, not buy. The move also had to protect the live Stripe flow and keep the domain working.</p>`,
      },
      {
        label: '02 — What I built',
        title: 'A self-hosted Next.js app with real payments.',
        html: `<p>I migrated the existing Next.js application to a managed VPS behind Caddy, with automatic HTTPS and a supervised Node process. On the payment side I replaced the placeholder with a real Stripe integration — embedded checkout, server-side product and price lookup, and a checkout success flow with order confirmation.</p>
        <p>DNS was cut over once the new host was answering correctly, with Caddy issuing the certificate on the new domain.</p>`,
      },
      {
        label: '03 — The outcome',
        title: 'A storefront that can browse and sell on owned infrastructure.',
        html: `<p>Truffoire Alabama is live on its own infrastructure, with customers able to complete checkout and the team no longer bounded by managed-platform limits. Deployments follow a simple build, health-check and reload path.</p>`,
      },
    ],
    gallery: [
      { src: 'truffoire-mobile.webp', alt: 'Truffoire Alabama mobile homepage', caption: 'The migrated storefront on mobile.', kind: 'phone-single' },
    ],
  },
  {
    slug: 'belle-lumiere',
    name: 'Belle Lumière Aesthetics',
    shortName: 'Belle Lumière',
    headline: 'A brand-forward Next.js site with its own admin engine.',
    kicker: 'Next.js website & admin',
    category: 'websites',
    categoryLabel: 'Websites',
    year: '2026',
    image: 'belle.webp',
    imageAlt: 'Belle Lumière Aesthetics homepage with split light-and-dark layout',
    live: 'https://bellelumierenc.com',
    browserUrl: 'bellelumierenc.com',
    summary:
      'A polished Raleigh facial studio site on Next.js 16, paired with a custom admin engine and a Dockerized deployment behind Caddy.',
    result: 'Next.js 16 · Docker + Caddy · custom admin engine',
    client: 'Belle Lumière Aesthetics — Raleigh, NC',
    role: 'Next.js development, admin tooling, containerized deployment, domain migration',
    stack: ['Next.js 16', 'React 19', 'Docker', 'Caddy', 'Custom admin engine'],
    metrics: [
      ['Next.js 16', 'App Router'],
      ['Docker', 'behind Caddy'],
      ['Custom', 'admin engine'],
    ],
    sections: [
      {
        label: '01 — The brief',
        title: 'A high-touch studio needs more than a template.',
        html: `<p>Belle Lumière Aesthetics in Raleigh needed a site that matched the studio’s editorial, high-touch brand — and an admin layer the team could use without calling a developer for every change. The domain also changed mid-project, so DNS and deployment had to be handled cleanly.</p>`,
      },
      {
        label: '02 — What I built',
        title: 'A custom Next.js front end, admin tools and a container deploy.',
        html: `<p>I built the site on Next.js 16 with a custom component system that carries the split-screen hero, type scale and treatment catalogue across every page. Behind it sits a custom admin engine, and the whole app runs as a Docker container behind Caddy with automatic HTTPS.</p>
        <p>I moved the deployment to its final domain as part of the launch, keeping the site and admin on one manageable stack.</p>`,
      },
      {
        label: '03 — The outcome',
        title: 'Live on a modern stack the team can actually operate.',
        html: `<p>Belle Lumière is live at bellelumierenc.com with its own admin tooling and a repeatable container deployment. The studio can evolve content and design without rebuilding the platform underneath it.</p>`,
      },
    ],
    gallery: [],
    note: 'Screenshots captured from the live site in December 2026.',
  },
];

export const liveSites = [
  {
    name: 'Dream Soaps Med Spa',
    domain: 'spadreamsoaps.com',
    url: 'https://spadreamsoaps.com',
    desc: '34-page Las Vegas med spa site with a full treatment catalogue and a booking flow tied to the clinic’s HighLevel calendars.',
    tags: ['Static site', 'Booking', 'Local SEO'],
    image: 'dreamsoaps.webp',
  },
  {
    name: 'Phenix Med Spa',
    domain: 'phenixspa.com',
    url: 'https://phenixspa.com',
    desc: 'Etobicoke clinic storefront with a real cart, server-side HST and Stripe-hosted checkout.',
    tags: ['Storefront', 'Stripe', 'Node.js'],
    image: 'phenix.webp',
  },
  {
    name: 'Truffoire Alabama',
    domain: 'truffoirealabama.com',
    url: 'https://truffoirealabama.com',
    desc: 'Next.js skincare storefront migrated off Vercel onto managed infrastructure, with live Stripe checkout.',
    tags: ['Next.js', 'Stripe', 'Migration'],
    image: 'truffoire.webp',
  },
  {
    name: 'Belle Lumière Aesthetics',
    domain: 'bellelumierenc.com',
    url: 'https://bellelumierenc.com',
    desc: 'Raleigh facial studio on Next.js 16 with a custom admin engine and containerized deployment.',
    tags: ['Next.js', 'Docker', 'Admin'],
    image: 'belle.webp',
  },
  {
    name: 'Dermal Theory',
    domain: 'dermaltheoryct.com',
    url: 'https://dermaltheoryct.com',
    desc: 'Editorial med spa site for Riverside and Greenwich, Connecticut — treatment chapters, technology pages and location contact flows.',
    tags: ['Custom build', 'Treatment chapters', 'Local SEO'],
    image: 'dermaltheory.webp',
  },
  {
    name: 'Eternità Deptford',
    domain: 'eternitadeptford.com',
    url: 'https://eternitadeptford.com',
    desc: 'Gold-on-black treatment site for Deptford Mall, New Jersey — 12 treatments, packages and payment options.',
    tags: ['Custom build', 'Location site', 'Mobile-first'],
    image: 'eternita.webp',
  },
  {
    name: 'Pelle Spa',
    domain: 'pellespamishawaka.com',
    url: 'https://pellespamishawaka.com',
    desc: 'Warm, editorial spa site in Mishawaka, Indiana with a full treatment menu, packages and payment options.',
    tags: ['Custom build', 'Treatment menu', 'Packages'],
    image: 'pellespa.webp',
  },
  {
    name: 'Vine Garden',
    domain: 'vinegardenoklahoma.com',
    url: 'https://vinegardenoklahoma.com',
    desc: 'Tulsa skin and body spa with curated treatment sets, a live basket and Affirm financing.',
    tags: ['Cart', 'Affirm', 'Treatment sets'],
    image: 'vinegarden.webp',
  },
  {
    name: 'Phora Spa',
    domain: 'phoraspa.com',
    url: 'https://phoraspa.com',
    desc: 'Next.js med spa site and treatment catalogue for Gurnee, Illinois.',
    tags: ['Next.js', 'Treatment menu', 'Consultations'],
    image: 'phora.webp',
  },
  {
    name: 'Lume Aesthetics',
    domain: 'lume-eyebags.ilovefacialtreatment.com',
    url: 'https://lume-eyebags.ilovefacialtreatment.com',
    desc: 'Mobile-first campaign landing page with a live date picker, booking form and Meta CAPI tracking.',
    tags: ['Landing page', 'Booking', 'Meta CAPI'],
    image: 'lume.webp',
  },
];

export const services = [
  {
    slug: 'websites',
    no: '01',
    title: 'Websites & storefronts',
    shortTitle: 'Websites & storefronts',
    summary: 'Fast, mobile-first sites that make the next step obvious.',
    body: [
      'Your site is the first part of the sales conversation. I design and build fast, mobile-first websites that make the next step obvious — whether that’s booking a consultation, buying a product or calling the clinic.',
      'I work in Next.js, static HTML and WordPress/WooCommerce, depending on what will be easiest for you to own and maintain.',
    ],
    bullets: [
      'Custom front ends in Next.js, static HTML or WordPress',
      'WooCommerce catalogues, migrations and rescue work',
      'Speed, Core Web Vitals and technical SEO',
      'Content structure, documentation and a deploy path you own',
    ],
    tags: ['Next.js', 'WordPress', 'WooCommerce', 'Static sites', 'SEO'],
    related: 'dream-soaps',
    relatedLabel: 'See Dream Soaps Med Spa',
  },
  {
    slug: 'checkout',
    no: '02',
    title: 'Checkout & payments',
    shortTitle: 'Checkout & payments',
    summary: 'Stripe and BNPL wired into the real customer path.',
    body: [
      'A pretty storefront means nothing if the payment fails. I wire Stripe and buy-now-pay-later options into the path customers actually take, then test the live flow before launch.',
      'That includes the unglamorous parts: server-side price validation, tax calculation, webhooks and order records.',
    ],
    bullets: [
      'Stripe Checkout, embedded checkout and payment links',
      'Webhooks, order records and confirmation pages',
      'Affirm, Klarna, Afterpay and PayPal',
      'Server-side price and tax validation',
    ],
    tags: ['Stripe', 'Webhooks', 'Affirm', 'PayPal', 'Tax & pricing'],
    related: 'phenix-med-spa',
    relatedLabel: 'See Phenix Med Spa',
  },
  {
    slug: 'landing-pages',
    no: '03',
    title: 'Campaign landing pages',
    shortTitle: 'Campaign landing pages',
    summary: 'Single-offer pages built to book, not just to look good.',
    body: [
      'I build single-offer pages for paid traffic: quick to load, built to book, and instrumented so the ad platform sees real conversions.',
      'Booking slots can be live from your CRM, and every page can run browser and server-side tracking with proper deduplication.',
    ],
    bullets: [
      'Offer-specific, mobile-first page templates',
      'Live appointment slots with GoHighLevel booking',
      'Meta Pixel + Conversions API with event deduplication',
      'New-guest offers, gift wheels and A/B-ready variants',
    ],
    tags: ['Landing pages', 'GoHighLevel', 'Meta Pixel', 'Conversions API', 'CRO'],
    related: 'landing-page-engine',
    relatedLabel: 'See the landing page engine',
  },
  {
    slug: 'tracking',
    no: '04',
    title: 'Tracking & attribution',
    shortTitle: 'Tracking & attribution',
    summary: 'Know which campaigns turn into booked appointments.',
    body: [
      'If your ads report 300 leads and your CRM shows 90 appointments, you need a tie-breaker. I build tracking that connects the two — and tells you where the gap is.',
      'From server-side event pipelines to full reconciliation dashboards, the goal is the same: decisions based on bookings, not vanity numbers.',
    ],
    bullets: [
      'Meta Conversions API and server-side event pipelines',
      'Shared event IDs and event deduplication',
      'GA4, Google Tag Manager and conversion setup',
      'Reconciliation dashboards against CRM bookings',
    ],
    tags: ['Meta CAPI', 'Conversions API', 'GA4', 'GTM', 'Dashboards'],
    related: 'attribution-dashboard',
    relatedLabel: 'See the reconciliation dashboard',
  },
  {
    slug: 'hosting',
    no: '05',
    title: 'Hosting & operations',
    shortTitle: 'Hosting & operations',
    summary: 'The servers, domains and backups behind the site.',
    body: [
      'I run the servers too. That means automatic HTTPS, supervised processes, DNS, backups, monitoring and someone who can fix a 500 at short notice.',
      'If you’re moving off Vercel, fixing a broken WooCommerce store or consolidating a messy hosting setup, I’ve probably seen the failure mode before.',
    ],
    bullets: [
      'Caddy, Nginx, systemd, PM2 and Docker',
      'DNS moves and domain migrations',
      'Automated HTTPS, backups and uptime checks',
      'Emergency recovery: WooCommerce rebuilds, malware cleanup, 500s',
    ],
    tags: ['Linux', 'Caddy', 'Docker', 'Cloudflare', 'Backups'],
    related: 'truffoire-alabama',
    relatedLabel: 'See Truffoire’s platform migration',
  },
];

export const processSteps = [
  {
    n: '01',
    title: 'Trace the whole path',
    text: 'Before changing anything, I look at the page, checkout, integrations, DNS, hosting and reporting. The real problem is rarely where it first appears.',
  },
  {
    n: '02',
    title: 'Build and verify',
    text: 'I build the smallest robust system that solves it, then test the real flow — payments, webhooks, CRM handoff and conversion events, not just a pretty preview.',
  },
  {
    n: '03',
    title: 'Launch and own it',
    text: 'I deploy with HTTPS, monitoring and a clear handover. When something breaks later, I’m the person who already knows how the pieces fit together.',
  },
];

export const faqs = [
  {
    q: 'What do you need from me to get started?',
    a: 'A short description of the goal, links to any existing site or ad account, and access where it’s needed. I’ll reply with an honest view of scope, timeline and price.',
  },
  {
    q: 'Do you work with agencies?',
    a: 'Yes. A lot of my work is white-label or through agency partners. I can work inside your tools and process, or join client calls when that’s useful.',
  },
  {
    q: 'Can you take over an existing site?',
    a: 'Yes. I regularly audit, migrate, speed up and repair sites I didn’t build — from WordPress and WooCommerce stores to Next.js apps on Vercel or a VPS.',
  },
  {
    q: 'How do you price projects?',
    a: 'Fixed-scope projects for well-defined builds, or hourly for ongoing work. I outline what’s included before starting, so there are no surprise invoices.',
  },
  {
    q: 'Where are you based, and how do you communicate?',
    a: 'The Philippines, GMT+8. I work remotely with clients across the US and Europe, speak fluent English, and keep updates clear and regular.',
  },
  {
    q: 'What happens after launch?',
    a: 'You get a working site plus the access and documentation to keep it. If you’d like, I can stay on for hosting, monitoring and ongoing improvements.',
  },
];

export const principles = [
  {
    n: '01',
    title: 'Own the whole path',
    text: 'Design, front end, checkout, tracking and hosting are one system. I’d rather own the seams than hand them off and hope they line up.',
  },
  {
    n: '02',
    title: 'Test the real thing',
    text: 'A checkout isn’t done until a live transaction clears. Tracking isn’t done until the event lands where it should. I verify flows, not screenshots.',
  },
  {
    n: '03',
    title: 'Say the honest thing',
    text: 'If a request is the wrong move, I’ll tell you before I build it. Clear scope and direct communication beat a surprise invoice.',
  },
  {
    n: '04',
    title: 'Leave it maintainable',
    text: 'You get access, documentation and a stack small enough to reason about without me. No lock-in by obscurity.',
  },
];

export const toolkit = [
  { group: 'Front end', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js'] },
  { group: 'WordPress', items: ['WordPress', 'WooCommerce', 'Elementor', 'Astra child themes', 'PHP', 'REST API'] },
  { group: 'Payments', items: ['Stripe Checkout', 'Stripe embedded', 'Webhooks', 'Affirm', 'Klarna', 'PayPal'] },
  { group: 'Tracking', items: ['Meta Pixel', 'Conversions API', 'GA4', 'Google Tag Manager', 'Event deduplication'] },
  { group: 'Infrastructure', items: ['Linux VPS', 'Caddy', 'Nginx', 'PM2', 'systemd', 'Docker', 'Cloudflare', 'Vercel'] },
  { group: 'CRM & tools', items: ['GoHighLevel', 'Git / GitHub', 'ClickUp', 'Asana', 'Slack'] },
];

export const facts = [
  ['Based in', 'Philippines · GMT+8'],
  ['Experience', '4 years remote'],
  ['Fleet', '500+ sites & landing pages'],
  ['Next.js apps', '18 in production'],
  ['Availability', 'Freelance & contract'],
  ['Languages', 'English (fluent)'],
];

export const nextProject = (slug) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
