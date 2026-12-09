// Static-prerendering build step.
//
// Runs after `vite build`. It loads the real route tree (src/entry-server.tsx)
// through Vite's SSR module loader and renders each route to an HTML string
// with react-dom/server, then writes that markup into a copy of the built
// index.html for each route (dist/<route>/index.html). This gives crawlers
// and link-preview bots real content in the first HTTP response, without
// changing how the app runs once client JS takes over.
import { createServer } from "vite";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");

// Keep this in sync with the routes in src/AppRoutes.tsx that should be
// publicly indexable (matches public/sitemap.xml, plus /demo).
const routes = ["/", "/solutions", "/about", "/faqs", "/privacy", "/terms", "/demo"];

// Each route is written as <route>/index.html, so Netlify serves it at
// "/<route>/" and 301-redirects "/<route>" there. Canonical URLs (here and in
// public/sitemap.xml) use the trailing-slash form to match.
const SITE_URL = "https://aisolutions963.com";
const CANONICAL_TAG = '<link rel="canonical" href="https://aisolutions963.com/" />';
const OG_URL_TAG = '<meta property="og:url" content="https://aisolutions963.com/" />';

function pageUrl(route) {
  return route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}/`;
}

function replaceOnce(html, search, replacement) {
  if (!html.includes(search)) {
    throw new Error(`Expected to find ${search} in dist/index.html`);
  }
  return html.replace(search, replacement);
}

async function main() {
  const templatePath = path.join(distDir, "index.html");
  if (!fs.existsSync(templatePath)) {
    throw new Error(`${templatePath} not found — run "vite build" first.`);
  }
  const template = fs.readFileSync(templatePath, "utf-8");

  const vite = await createServer({
    root,
    mode: "production",
    server: { middlewareMode: "ssr" },
    appType: "custom",
  });

  try {
    const { render } = await vite.ssrLoadModule("/src/entry-server.tsx");

    for (const url of routes) {
      const appHtml = render(url);
      const canonicalUrl = pageUrl(url);
      let html = replaceOnce(template, '<div id="root"></div>', `<div id="root">${appHtml}</div>`);
      html = replaceOnce(html, CANONICAL_TAG, `<link rel="canonical" href="${canonicalUrl}" />`);
      html = replaceOnce(html, OG_URL_TAG, `<meta property="og:url" content="${canonicalUrl}" />`);

      const outPath =
        url === "/"
          ? path.join(distDir, "index.html")
          : path.join(distDir, url.slice(1), "index.html");

      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, html);
      console.log(`Prerendered ${url} -> ${path.relative(root, outPath)}`);
    }
  } finally {
    await vite.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
