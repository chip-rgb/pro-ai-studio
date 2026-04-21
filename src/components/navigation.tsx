import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/theme-toggle";
import MobileMenu from "@/components/mobile-menu";
import { trackEvent } from "@/lib/analytics";

interface NavigationProps {
  onBook?: () => void;
}

const Navigation = ({ onBook }: NavigationProps = {}) => {
  const handleBook = () => {
    trackEvent("booking_click", { source: "nav" });
    if (onBook) onBook();
    else window.open("https://cal.com/aisolutions-6wtyi7", "_blank", "noopener,noreferrer");
  };
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect bg-card/80 border-b border-border/20">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center space-x-2 cursor-pointer">
            <img src="/lovable-uploads/40b5ab68-3b77-4e5a-828e-ef072c40bb59.png" alt="AI Solutions Logo" className="w-8 h-8" />
            <span className="text-2xl font-bold">
              AI<span className="gradient-text">Solutions</span>
            </span>
          </a>
          
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href={window.location.pathname === '/shop' ? '/#how-it-works' : '#how-it-works'} 
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              How it works
            </a>
            <a 
              href={window.location.pathname === '/shop' ? '/#services' : '#services'} 
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Services
            </a>
            <a href="/shop" className="text-muted-foreground hover:text-primary transition-colors">
              Shop
            </a>
            <a href="/about" className="text-muted-foreground hover:text-primary transition-colors">
              About
            </a>
            <a 
              href={window.location.pathname === '/shop' ? '/#pricing' : '#pricing'} 
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Pricing & Contact
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Button 
              variant="hero" 
              size="lg" 
              className="hidden md:inline-flex"
              onClick={handleBook}
            >
              Book a Call
            </Button>
            <MobileMenu />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;