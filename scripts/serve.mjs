#!/usr/bin/env node
/**
 * Tiny zero-dependency static preview server for dist/.
 * Usage: npm run preview  (PORT=4173 by default)
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "127.0.0.1";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, { "Cache-Control": "no-store", ...headers });
  res.end(body);
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return send(res, 405, "Method not allowed", { Allow: "GET, HEAD" });
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    return send(res, 400, "Bad request");
  }

  if (pathname.includes("\0")) return send(res, 400, "Bad request");

  // /work -> /work/ so relative links and canonical URLs line up.
  if (!path.extname(pathname) && !pathname.endsWith("/")) {
    return send(res, 301, "", { Location: `${pathname}/` });
  }

  let filePath = path.resolve(distDir, `.${pathname}`);
  if (filePath !== distDir && !filePath.startsWith(distDir + path.sep)) {
    return send(res, 403, "Forbidden");
  }

  try {
    let stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      filePath = path.join(filePath, "index.html");
      stat = fs.statSync(filePath);
    }
    const ext = path.extname(filePath).toLowerCase();
    const body = req.method === "HEAD" ? "" : fs.readFileSync(filePath);
    const headers = {
      "Content-Type": types[ext] || "application/octet-stream",
      "Content-Length": stat.size,
    };
    return send(res, 200, body, headers);
  } catch {
    try {
      const body = req.method === "HEAD" ? "" : fs.readFileSync(path.join(distDir, "404.html"));
      return send(res, 404, body, { "Content-Type": "text/html; charset=utf-8" });
    } catch {
      return send(res, 404, "Not found");
    }
  }
});

server.listen(port, host, () => {
  console.log(`Preview: http://${host}:${port}/`);
});
