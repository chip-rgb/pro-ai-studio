import { useState } from "react";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import ChatWidget from "@/components/chat-widget";
import BookingModal from "@/components/booking-modal";
import FaqSection from "@/components/faq-section";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const Faqs = () => {
  const [bookingOpen, setBookingOpen] = useState(false);
  const openBooking = () => {
    trackEvent("booking_click", { source: "faqs" });
    setBookingOpen(true);
  };

  return (
    <main className="min-h-screen">
      <Navigation onBook={openBooking} />

      <section className="relative pt-28 pb-10 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-glow opacity-40 pointer-events-none" />
        <div className="container mx-auto max-w-3xl text-center relative animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-sm mb-5">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-primary font-medium">FAQs</span>
          </div>
          <h1 className="font-bold leading-[1.05] mb-4">
            Frequently asked <span className="gradient-text">questions</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Everything you need to know before getting started.
          </p>
        </div>
      </section>

      <FaqSection />

      <section className="py-14 px-6 bg-muted/30">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Still have <span className="gradient-text">questions?</span>
          </h2>
          <p className="text-muted-foreground mb-6">
            Book a free 30-minute strategy call and we'll walk you through it.
          </p>
          <Button variant="hero" size="lg" onClick={openBooking}>
            Book a Call <ArrowRight className="ml-1 w-5 h-5" />
          </Button>
        </div>
      </section>

      <Footer />
      <ChatWidget />
      <BookingModal open={bookingOpen} onOpenChange={setBookingOpen} />
    </main>
  );
};

export default Faqs;
