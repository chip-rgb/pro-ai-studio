import { Mail } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const openCookieSettings = () => {
    window.dispatchEvent(new CustomEvent("open-cookie-settings"));
  };

  return (
    <footer className="bg-card border-t border-border/20 py-10 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <img src={logo} alt="AI Solutions Logo" className="w-7 h-7" />
              <span className="text-xl font-bold">AI<span className="gradient-text">Solutions</span></span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Custom smart systems that optimize your workflows and scale your business.
            </p>
          </div>

          <div className="flex gap-12">
            <div>
              <h4 className="font-bold text-sm mb-3">Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
                <li><a href="/shop" className="hover:text-primary transition-colors">Shop</a></li>
                <li><a href="/faqs" className="hover:text-primary transition-colors">FAQs</a></li>
                <li><a href="/#pricing" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/terms" className="hover:text-primary transition-colors">Terms</a></li>
                <li><a href="/privacy" className="hover:text-primary transition-colors">Privacy</a></li>
                <li>
                  <button
                    type="button"
                    onClick={openCookieSettings}
                    className="hover:text-primary transition-colors text-left"
                  >
                    Cookie settings
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-border/20 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-muted-foreground">
          <span>© 2024 AI Solutions. All rights reserved.</span>
          <div className="flex items-center">
            <Mail className="w-3 h-3 mr-1" />
            aisolutions963@gmail.com
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
