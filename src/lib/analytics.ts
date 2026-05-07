// Analytics scaffold — replace placeholder IDs in index.html when ready.
// Events fire to Google Analytics (gtag) and Meta Pixel (fbq) if loaded.

type EventName =
  | "lead_form_submit"
  | "chatbot_qualified"
  | "booking_click"
  | "booking_opened";

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export const trackEvent = (event: EventName, params: EventParams = {}) => {
  try {
    if (typeof window === "undefined") return;
    // Respect cookie consent — no tracking until user accepts
    if (localStorage.getItem("cookie_consent") !== "accepted") {
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.log("[analytics] skipped (no consent)", event, params);
      }
      return;
    }

    // Google Analytics 4
    if (typeof window.gtag === "function") {
      window.gtag("event", event, params);
    }

    // Meta Pixel — map our events to standard pixel events
    if (typeof window.fbq === "function") {
      const fbMap: Record<EventName, string> = {
        lead_form_submit: "Lead",
        chatbot_qualified: "Lead",
        booking_click: "Schedule",
        booking_opened: "Schedule",
      };
      window.fbq("track", fbMap[event], params);
    }

    // Console fallback for local debugging
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.log("[analytics]", event, params);
    }
  } catch {
    // Never let analytics break the app
  }
};
