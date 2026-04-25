import { useState } from "react";
import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import HowItWorks from "@/components/how-it-works";
import ServicesSection from "@/components/services-section";
import ProofSection from "@/components/proof-section";
import ConversionSection from "@/components/conversion-section";
import FreeGuideSection from "@/components/free-guide-section";

import Footer from "@/components/footer";
import ChatWidget from "@/components/chat-widget";
import BookingModal from "@/components/booking-modal";

const Index = () => {
  const [bookingOpen, setBookingOpen] = useState(false);

  const openBooking = () => setBookingOpen(true);

  return (
    <main className="min-h-screen">
      <Navigation onBook={openBooking} />
      <HeroSection onPrimary={openBooking} />
      <HowItWorks />
      <ServicesSection />
      <ProofSection />
      <ConversionSection />
      <FreeGuideSection />
      
      <Footer />
      <ChatWidget />
      <BookingModal open={bookingOpen} onOpenChange={setBookingOpen} />
    </main>
  );
};

export default Index;
