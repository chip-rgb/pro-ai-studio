import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X, Cookie } from "lucide-react";

const CONSENT_KEY = "cookie_consent";
// TODO: Replace with your real Meta Pixel ID (must match index.html)
const META_PIXEL_ID = "0000000000000000";

type Consent = "accepted" | "declined";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    __metaPixelLoaded?: boolean;
    __cookieConsent?: Consent;
  }
}

const loadMetaPixel = () => {
  if (typeof window === "undefined" || window.__metaPixelLoaded) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  window.__metaPixelLoaded = true;
  if (typeof window.fbq === "function") {
    window.fbq("init", META_PIXEL_ID);
    window.fbq("track", "PageView");
  }
};

const clearTrackingCookies = () => {
  if (typeof document === "undefined") return;
  const kill = (name: string) => {
    const host = window.location.hostname;
    const parts = host.split(".");
    const domains = [host, "." + host, "." + parts.slice(-2).join(".")];
    domains.forEach((d) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${d}`;
    });
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  };
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (/^_ga|^_gid|^_gat|^_fbp|^_fbc/.test(name)) kill(name);
  });
};

const grantConsent = () => {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      ad_storage: "granted",
      analytics_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
    });
  }
  loadMetaPixel();
};

const denyConsent = () => {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      ad_storage: "denied",
      analytics_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }
  clearTrackingCookies();
};

const applyConsent = (consent: Consent) => {
  if (typeof window === "undefined") return;
  window.__cookieConsent = consent;
  if (consent === "accepted") grantConsent();
  else denyConsent();
  window.dispatchEvent(new CustomEvent("cookie-consent-change", { detail: consent }));
};

const CookieBanner = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const existing = localStorage.getItem(CONSENT_KEY) as Consent | null;
    if (existing === "accepted" || existing === "declined") {
      // index.html already granted + loaded Pixel for "accepted"; just sync state
      window.__cookieConsent = existing;
      if (existing === "declined") denyConsent();
      return;
    }
    const timer = setTimeout(() => setShowBanner(true), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const reopen = () => {
      localStorage.removeItem(CONSENT_KEY);
      setShowBanner(true);
    };
    window.addEventListener("open-cookie-settings", reopen);
    return () => window.removeEventListener("open-cookie-settings", reopen);
  }, []);

  const handleChoice = (choice: Consent) => {
    localStorage.setItem(CONSENT_KEY, choice);
    applyConsent(choice);
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="font-sans fixed bottom-0 left-0 right-0 z-50 p-4 animate-slide-up"
    >
      <div className="container mx-auto max-w-4xl">
        <div className="bg-card/95 border border-border/60 rounded-2xl p-5 md:p-6 glass-effect shadow-elegant">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4 flex-1 min-w-0">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <Cookie className="w-5 h-5 text-primary" />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold mb-1.5 tracking-tight">
                  We value your privacy
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  We use cookies to analyze traffic and improve your experience. You can accept all
                  cookies or decline optional ones. Read more in our{" "}
                  <a href="/privacy" className="text-primary hover:underline">
                    Privacy Policy
                  </a>
                  .
                </p>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <Button variant="hero" size="sm" onClick={() => handleChoice("accepted")}>
                    Accept all
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleChoice("declined")}>
                    Decline optional
                  </Button>
                </div>
              </div>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleChoice("declined")}
              aria-label="Close and decline optional cookies"
              className="flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
