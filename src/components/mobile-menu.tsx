import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const MobileMenu = () => {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild><Button variant="ghost" size="icon" className="md:hidden"><Menu className="h-6 w-6" /></Button></SheetTrigger>
      <SheetContent side="right" className="w-[300px] sm:w-[400px]">
        <nav className="mt-8 flex flex-col space-y-4">
          <a href="/#how-it-works" className="py-2 text-lg text-foreground hover:text-primary" onClick={() => setOpen(false)}>How it works</a>
          <a href="/#services" className="py-2 text-lg text-foreground hover:text-primary" onClick={() => setOpen(false)}>Services</a>
          <a href="/solutions" className="py-2 text-lg text-foreground hover:text-primary" onClick={() => setOpen(false)}>Solutions</a>
          <a href="/about" className="py-2 text-lg text-foreground hover:text-primary" onClick={() => setOpen(false)}>About</a>
          <a href="/faqs" className="py-2 text-lg text-foreground hover:text-primary" onClick={() => setOpen(false)}>FAQs</a>
          <a href="/demo" className="py-2 text-lg font-semibold text-primary" onClick={() => setOpen(false)}>Live Demo</a>
          <div className="border-t border-border pt-4">
            <Button variant="hero" size="lg" className="w-full" onClick={() => { window.open("https://cal.com/aisolutions-6wtyi7", "_blank", "noopener,noreferrer"); setOpen(false); }}>Book a Call</Button>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileMenu;
