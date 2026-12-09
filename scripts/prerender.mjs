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
      const html = template.replace(
        '<div id="root"></div>',
        `<div id="root">${appHtml}</div>`
      );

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
