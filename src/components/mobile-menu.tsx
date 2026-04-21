import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const MobileMenu = () => {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] sm:w-[400px]">
        <nav className="flex flex-col space-y-4 mt-8">
          <a 
            href={window.location.pathname === '/shop' ? '/#how-it-works' : '#how-it-works'} 
            className="text-foreground hover:text-primary transition-colors py-2 text-lg"
            onClick={() => setOpen(false)}
          >
            How it works
          </a>
          <a 
            href={window.location.pathname === '/shop' ? '/#services' : '#services'} 
            className="text-foreground hover:text-primary transition-colors py-2 text-lg"
            onClick={() => setOpen(false)}
          >
            Services
          </a>
          <a 
            href="/shop" 
            className="text-foreground hover:text-primary transition-colors py-2 text-lg"
            onClick={() => setOpen(false)}
          >
            Shop
          </a>
          <a 
            href="/about" 
            className="text-foreground hover:text-primary transition-colors py-2 text-lg"
            onClick={() => setOpen(false)}
          >
            About
          </a>
          <a 
            href={window.location.pathname === '/shop' ? '/#pricing' : '#pricing'} 
            className="text-foreground hover:text-primary transition-colors py-2 text-lg"
            onClick={() => setOpen(false)}
          >
            Pricing & Contact
          </a>
          <div className="pt-4 border-t border-border">
            <Button 
              variant="hero" 
              size="lg" 
              className="w-full"
              onClick={() => {
                window.open('https://cal.com/aisolutions-6wtyi7', '_blank', 'noopener,noreferrer');
                setOpen(false);
              }}
            >
              Book a Call
            </Button>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileMenu;