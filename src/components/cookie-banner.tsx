import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X, Cookie } from "lucide-react";

const CookieBanner = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const cookieConsent = localStorage.getItem('cookie_consent');
    if (!cookieConsent) {
      // Show banner after a brief delay
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie_consent', 'accepted');
    setShowBanner(false);
  };

  const declineCookies = () => {
    localStorage.setItem('cookie_consent', 'declined');
    setShowBanner(false);
  };

  const dismissBanner = () => {
    localStorage.setItem('cookie_consent', 'dismissed');
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 animate-slide-up">
      <div className="container mx-auto max-w-4xl">
        <div className="bg-gradient-card border border-border/50 rounded-2xl p-6 glass-effect shadow-elegant">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-4 flex-1">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <Cookie className="w-5 h-5 text-primary" />
              </div>
              
              <div className="flex-1">
                <h3 className="font-semibold mb-2">We use cookies to enhance your experience</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  We use cookies to analyze website traffic, provide personalized content, and improve our services. 
                  By clicking "Accept All", you consent to our use of cookies. You can manage your preferences or learn more in our{" "}
                  <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    variant="hero" 
                    size="sm"
                    onClick={acceptCookies}
                    className="sm:w-auto"
                  >
                    Accept All Cookies
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={declineCookies}
                    className="sm:w-auto"
                  >
                    Decline Optional
                  </Button>
                  <a 
                    href="/privacy" 
                    className="text-sm text-primary hover:underline self-center"
                  >
                    Cookie Settings
                  </a>
                </div>
              </div>
            </div>
            
            <Button 
              variant="ghost" 
              size="icon"
              onClick={dismissBanner}
              className="flex-shrink-0 ml-4"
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