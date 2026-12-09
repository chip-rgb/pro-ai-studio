# AISolutions Website

The official AISolutions website. It presents the company's business operations and workflow services, explains its approach, and gives prospective clients ways to make contact or book an introductory call.

**Website:** https://aisolutions963.com  
**Repository:** https://github.com/chip-rgb/pro-ai-studio

---

## Overview

AISolutions helps businesses improve the way work and information move across their operations. The website communicates four core areas:

- **Process and workflow improvement** — understand existing workflows, identify bottlenecks and improve handoffs.
- **Operational visibility** — make orders, projects, responsibilities and updates easier to follow.
- **Systems integration and automation** — connect existing tools and reduce repetitive coordination where appropriate.
- **Custom operational systems** — build practical software around business requirements and real working processes.

The site is designed as a responsive, multi-page business website with light and dark themes.

## Technology stack

| Area | Technology |
|---|---|
| UI framework | React 18 |
| Language | TypeScript |
| Build tool and development server | Vite 5 |
| Styling | Tailwind CSS 3 |
| Component primitives | shadcn/ui and Radix UI |
| Icons | Lucide React |
| Routing | React Router |
| Data and async state utilities | TanStack Query |
| Forms and validation dependencies | React Hook Form, Zod |
| Notifications | Sonner and project toast components |
| Hosting configuration | Netlify-compatible static deployment |

## Features

- Responsive layouts for desktop, tablet and mobile.
- Home, Solutions, About, FAQs, Privacy and Terms pages.
- Light and dark appearance modes.
- Embedded Cal.com booking experience.
- Contact form connected to a Make.com webhook.
- Website chat flow that qualifies enquiries and directs visitors to booking.
- Cookie consent interface and consent-aware analytics scaffolding.
- SEO metadata, sitemap, robots file and social sharing metadata.
- Accessible motion preferences for supported animations.

## Project structure

```text
.
├── public/                   # Static files served from the site root
│   ├── _redirects            # SPA fallback for client-side routes
│   ├── favicon.png
│   ├── logo.png
│   ├── hero-operations.png   # Homepage hero image
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/               # Imported image and other bundled assets
│   ├── components/           # Shared sections, navigation and UI
│   │   └── ui/               # Reusable UI primitives
│   ├── hooks/                # Shared React hooks
│   ├── lib/                  # Shared utilities and integrations
│   ├── pages/                # Route-level page components
│   ├── App.tsx               # Providers and application routes
│   ├── index.css             # Global styles and theme variables
│   └── main.tsx              # React application entry point
├── index.html                # HTML shell and document metadata
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

### Routes

| Path | Page |
|---|---|
| `/` | Homepage |
| `/solutions` | Solutions |
| `/about` | About AISolutions |
| `/faqs` | Frequently asked questions |
| `/privacy` | Privacy policy |
| `/terms` | Terms and conditions |
| `/shop` | Legacy route that redirects to `/solutions` |

Unknown routes display the Not Found page.

## Getting started

### Prerequisites

- Node.js (use a current LTS release)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/chip-rgb/pro-ai-studio.git
cd pro-ai-studio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Vite serves the local development site at:

```text
http://localhost:8080
```

The development server supports hot module replacement, so most code changes appear without a manual restart.

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local Vite development server. |
| `npm run build` | Build to `dist/`, then prerender each route to static HTML (see below). |
| `npm run build:dev` | Build using Vite's development mode (no prerendering). |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint across the project. |

Before publishing changes, run:

```bash
npm run lint
npm run build
```

### Prerendering

This is a client-side-rendered SPA, so `vite build` alone produces a `dist/index.html`
whose `<div id="root">` is empty until the JS bundle runs — crawlers and link-preview
bots that don't execute JavaScript would see no page content. To fix that, `npm run
build` also runs `scripts/prerender.mjs`, which loads the real route tree
(`src/entry-server.tsx` + `src/AppRoutes.tsx`) through Vite's SSR module loader,
renders each route to an HTML string with `react-dom/server`, and writes it into
`dist/<route>/index.html`. Netlify serves these per-route files for clean URLs
automatically (exact file / pretty-URL match takes precedence over the `_redirects`
SPA fallback), so the first HTTP response already contains real text, headings and
metadata, and the client bundle then takes over exactly as before.

The prerendered route list in `scripts/prerender.mjs` must stay in sync with
`src/AppRoutes.tsx` and `public/sitemap.xml`. Any component rendered by those routes
must stay SSR-safe (no `window`/`document`/`localStorage` access outside
`useEffect`/event handlers).

## Assets and public files

Files inside `public/` are served from the website root and should be referenced without the `public` directory in the URL.

For example:

- Repository path: `public/hero-operations.png`
- Code reference: `/hero-operations.png`

The homepage hero currently expects the image at that exact path. Keep the filename and path in sync if the asset is replaced.

Images imported from `src/assets/` are handled by the Vite build pipeline and should be imported into the relevant component.

## Integrations and configuration

### Booking

The booking experience uses Cal.com. The shared booking URL and helper functions are maintained in:

`src/lib/booking.ts`

Update the shared URL there if the booking destination changes. The navigation, booking modal and chat flow use this shared booking configuration.

### Contact form

The contact form sends submissions to a Make.com webhook. Its request is implemented in:

`src/components/contact-form.tsx`

If the automation endpoint or expected payload changes, update the integration and verify the receiving Make.com scenario. Do not place private credentials or secret API keys in frontend code.

### Chat widget

The chat widget is implemented in:

`src/components/chat-widget.tsx`

It collects a visitor's stated goal, timeline and email, then directs the visitor to the booking flow. Its lead submission uses the shared webhook configuration in `src/lib/booking.ts`.

### Analytics and cookie consent

Analytics helpers are in `src/lib/analytics.ts`; consent defaults and analytics script placeholders are in `index.html`.

The current HTML contains placeholder Google Analytics and Meta Pixel IDs. Replace these with the correct property IDs before relying on production analytics. Confirm that consent behaviour and the applicable privacy requirements are correct before enabling tracking.

## Deployment

The repository includes `public/_redirects` with a single-page application fallback so direct navigation to client-side routes can be served by a static host.

For a Netlify deployment, use the following build settings:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Publish directory | `dist` |
| Base directory | Repository root |

Connect the GitHub repository to Netlify and configure the production branch (currently `main`). A successful deployment should publish the generated `dist/` directory. Confirm the domain and deployment settings in the Netlify project rather than assuming they are configured.

## Development guidelines

- Keep page-specific content in `src/pages/` and reusable interface sections in `src/components/`.
- Keep shared integration URLs and helpers in `src/lib/` rather than duplicating them across components.
- Use the existing theme variables and Tailwind design tokens for colours, borders and surfaces.
- Preserve responsive behaviour and both light and dark themes when changing components.
- Respect reduced-motion preferences when adding animation.
- Keep public asset paths and references consistent.
- Do not commit credentials, private keys, access tokens or local environment files.
- Verify forms, booking, navigation and cookie consent after changing related functionality.

## Maintenance notes

- The project uses client-side routing. Keep the hosting rewrite/fallback rule in place when changing deployment configuration.
- The `/shop` path is retained as a legacy redirect to `/solutions`; do not remove it without checking existing links and search indexing.
- Analytics IDs are placeholders until configured.
- A successful local build does not by itself verify third-party integrations or production deployment.

---

## Contact

**AISolutions**  
Website: https://aisolutions963.com  
Email: contactus@aisolutions963.com

---

*This README describes the repository's current application structure and integrations. Update it when routes, scripts, deployment settings or external services change.*
