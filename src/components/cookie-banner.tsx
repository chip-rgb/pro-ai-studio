import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X, Cookie } from "lucide-react";

const CONSENT_KEY = "cookie_consent";

type Consent = "accepted" | "declined";

const applyConsent = (consent: Consent) => {
  // Hook for downstream scripts (GA, Meta Pixel) to read.
  if (typeof window === "undefined") return;
  (window as unknown as { __cookieConsent?: Consent }).__cookieConsent = consent;
  window.dispatchEvent(new CustomEvent("cookie-consent-change", { detail: consent }));
};

const CookieBanner = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const existing = localStorage.getItem(CONSENT_KEY) as Consent | null;
    if (existing === "accepted" || existing === "declined") {
      applyConsent(existing);
      return;
    }
    const timer = setTimeout(() => setShowBanner(true), 800);
    return () => clearTimeout(timer);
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
