import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import HowItWorks from "@/components/how-it-works";
import ServicesSection from "@/components/services-section";
import FreeGuideSection from "@/components/free-guide-section";
import PricingContact from "@/components/pricing-contact";
import FaqSection from "@/components/faq-section";
import Footer from "@/components/footer";
import ChatWidget from "@/components/chat-widget";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <HowItWorks />
      <ServicesSection />
      <FreeGuideSection />
      <PricingContact />
      <FaqSection />
      <Footer />
      <ChatWidget />
    </main>
  );
};

export default Index;