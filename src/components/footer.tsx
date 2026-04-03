import { Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border/20 py-12 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg"></div>
              <span className="text-2xl font-bold">
                AI<span className="gradient-text">Solutions</span>
              </span>
            </div>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              AI chatbots that know your business — connected to your data, serving your clients 24/7.
            </p>
            <div className="text-sm text-muted-foreground">
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                aisolutions963@gmail.com
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="/shop" className="hover:text-primary transition-colors">Shop</a></li>
              <li><a href="/#pricing" className="hover:text-primary transition-colors">Pricing & Contact</a></li>
              <li><a href="/terms" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/20 pt-6 text-center">
          <div className="text-muted-foreground text-sm">
            © 2024 AI Solutions. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;