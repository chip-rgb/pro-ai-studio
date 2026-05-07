## Goals

1. Make the cookie banner *actually* control tracking (GA + Meta Pixel currently load unconditionally — consent does nothing).
2. Use the uploaded chip-with-A logo as the favicon (browser tab icon) and replace the placeholder gradient square logo across the site.

---

## 1. Real cookie consent logic

**Problem today:** `index.html` loads `gtag.js` and fires `fbq('init')` + `fbq('track','PageView')` on every visit. The `CookieBanner` writes to `localStorage` but no script reads it — declining cookies changes nothing.

**Fix — Consent Mode v2 + deferred Pixel:**

- `index.html`
  - Before any tracking script, set GA Consent Mode defaults to `denied` for `ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`.
  - Keep `gtag.js` loaded (it respects consent state and won't store/send analytics until granted).
  - Remove the eager `fbq('init', …)` and `fbq('track','PageView')` calls. Define the `fbq` stub only; do NOT load `fbevents.js` yet.
  - Add a tiny inline bootstrap that, on load, reads `localStorage.cookie_consent`. If `accepted`, immediately grant consent + load Meta Pixel + fire PageView.

- `src/components/cookie-banner.tsx`
  - On **Accept**: call `gtag('consent','update', { ad_storage:'granted', analytics_storage:'granted', ad_user_data:'granted', ad_personalization:'granted' })`, dynamically inject `fbevents.js`, run `fbq('init', PIXEL_ID)` + `fbq('track','PageView')`.
  - On **Decline / X**: call `gtag('consent','update', { …:'denied' })`, ensure Pixel is not loaded, and clear any `_ga*` / `_fbp` cookies that may have been set in earlier sessions.
  - Keep the existing `applyConsent` event dispatch for any future listeners.

- `src/lib/analytics.ts`
  - Guard `trackEvent` so it no-ops when `localStorage.cookie_consent !== 'accepted'` (defense in depth).

- Add a small "Cookie settings" link in the footer (next to Privacy/Terms) that clears the stored choice and re-shows the banner, so users can change their mind.

## 2. Logo + favicon

- Copy `user-uploads://favicon.png` to `public/favicon.png` and to `src/assets/logo.png`.
- Delete `public/favicon.ico` so browsers don't fall back to the old icon.
- `index.html`: add `<link rel="icon" type="image/png" href="/favicon.png" />` and `<link rel="apple-touch-icon" href="/favicon.png" />`. Also point `og:image` / `twitter:image` to it.
- Replace the brand mark in:
  - `src/components/navigation.tsx` — currently uses `/lovable-uploads/40b5ab68-…png`; switch to the imported `@/assets/logo.png`.
  - `src/components/footer.tsx` — replace the `bg-gradient-primary` square with an `<img>` of the new logo.
  - Any other place rendering the placeholder gradient square (will grep `bg-gradient-primary rounded-lg` during build to catch stragglers, e.g. mobile menu header if present).

---

## Files touched

- `index.html` (consent defaults, deferred Pixel, favicon links, OG image)
- `public/favicon.png` (new), `public/favicon.ico` (deleted)
- `src/assets/logo.png` (new)
- `src/components/cookie-banner.tsx` (real grant/deny + Pixel loader + cookie cleanup)
- `src/lib/analytics.ts` (consent guard)
- `src/components/navigation.tsx` (use new logo asset)
- `src/components/footer.tsx` (use new logo + add "Cookie settings" link)

## Out of scope

- Replacing GA / Pixel placeholder IDs (`G-XXXXXXXXXX`, `0000000000000000`) — you'll plug those in when ready; the consent plumbing works either way.
