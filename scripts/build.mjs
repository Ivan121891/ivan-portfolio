#!/usr/bin/env node
/**
 * Static site generator for ivan-portfolio.
 * No external dependencies — reads HTML builders, bundles CSS, copies public/
 * into dist/ and writes every route as a directory index.html.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { site, projects } from "../src/data.mjs";
import { absUrl, siteOrigin } from "./ui.mjs";
import { homePage, workPage, casePage, liveSitesPage } from "./pages-main.mjs";
import {
  servicesPage,
  aboutPage,
  contactPage,
  resumePage,
  notFoundPage,
} from "./pages-inner.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const publicDir = path.join(root, "public");
const distDir = path.join(root, "dist");
const cssSourceDir = path.join(publicDir, "assets", "css");

const written = [];

function writeRoute(route, html) {
  const isFile = /\.[a-z0-9]+$/i.test(route);
  const filePath = isFile
    ? path.join(distDir, route.replace(/^\//, ""))
    : path.join(distDir, route.replace(/^\//, ""), "index.html");
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, html, "utf8");
  written.push({ route, bytes: Buffer.byteLength(html), file: path.relative(distDir, filePath) });
}

/* 1. Clean + copy public ------------------------------------------------- */
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });
fs.cpSync(publicDir, distDir, { recursive: true });

/* 2. Bundle CSS ---------------------------------------------------------- */
const cssFiles = ["base.css", "home.css", "pages.css", "inner.css"];
const bundle = cssFiles
  .map((file) => `/* ---- ${file} ---- */\n${fs.readFileSync(path.join(cssSourceDir, file), "utf8")}`)
  .join("\n\n");
fs.writeFileSync(path.join(distDir, "assets", "css", "site.css"), bundle, "utf8");
for (const file of cssFiles) {
  fs.rmSync(path.join(distDir, "assets", "css", file), { force: true });
}

/* 3. Pages --------------------------------------------------------------- */
writeRoute("/", homePage());
writeRoute("/work/", workPage());
projects.forEach((project, index) => {
  writeRoute(`/work/${project.slug}/`, casePage(project, index));
});
writeRoute("/live-sites/", liveSitesPage());
writeRoute("/services/", servicesPage());
writeRoute("/about/", aboutPage());
writeRoute("/contact/", contactPage());
writeRoute("/resume/", resumePage());
writeRoute("/404.html", notFoundPage());

/* 4. robots.txt + sitemap.xml ------------------------------------------- */
const lastmod = new Date().toISOString().slice(0, 10);
const sitemapRoutes = [
  { path: "/", priority: "1.0", changefreq: "monthly" },
  { path: "/work/", priority: "0.9", changefreq: "monthly" },
  ...projects.map((p) => ({ path: `/work/${p.slug}/`, priority: "0.8", changefreq: "monthly" })),
  { path: "/live-sites/", priority: "0.9", changefreq: "weekly" },
  { path: "/services/", priority: "0.8", changefreq: "monthly" },
  { path: "/about/", priority: "0.7", changefreq: "monthly" },
  { path: "/contact/", priority: "0.7", changefreq: "yearly" },
  { path: "/resume/", priority: "0.5", changefreq: "monthly" },
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapRoutes
  .map(
    (r) => `  <url>
    <loc>${absUrl(r.path)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap, "utf8");

const robots = `User-agent: *
Allow: /

Sitemap: ${siteOrigin}/sitemap.xml
`;
fs.writeFileSync(path.join(distDir, "robots.txt"), robots, "utf8");

/* 5. Report -------------------------------------------------------------- */
const totalHtml = written.reduce((sum, w) => sum + w.bytes, 0);
console.log(`Built ${written.length} HTML routes for ${siteOrigin}`);
for (const item of written) {
  console.log(`  ${item.route.padEnd(34)} ${String(Math.round(item.bytes / 1024)).padStart(4)} KB  ->  ${item.file}`);
}
console.log(`  CSS bundle: ${Math.round(Buffer.byteLength(bundle) / 1024)} KB`);
console.log(`  HTML total: ${Math.round(totalHtml / 1024)} KB`);
