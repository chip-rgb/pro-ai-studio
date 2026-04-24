import { useState } from "react";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import ChatWidget from "@/components/chat-widget";
import BookingModal from "@/components/booking-modal";
import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, BarChart3, Settings, Rocket, Target, Heart, Sparkles } from "lucide-react";
import aboutHero from "@/assets/automation-padel.png";
import { trackEvent } from "@/lib/analytics";

const PILLARS = [
  { icon: Brain, label: "AI Automation" },
  { icon: BarChart3, label: "Data & Insights" },
  { icon: Settings, label: "Integration" },
  { icon: Rocket, label: "Scalability" },
];

const VALUES = [
  {
    icon: Target,
    title: "Outcomes over features",
    desc: "We don't ship tech for tech's sake. Every system we build ties back to revenue, retention, or hours saved.",
  },
  {
    icon: Heart,
    title: "Built around your team",
    desc: "Our systems plug into the tools you already use — no rip-and-replace, no steep learning curve.",
  },
  {
    icon: Sparkles,
    title: "Craft, then scale",
    desc: "We start small, prove the impact, then expand. You see results in weeks, not quarters.",
  },
];

const About = () => {
  const [bookingOpen, setBookingOpen] = useState(false);
  const openBooking = () => {
    trackEvent("booking_click", { source: "about" });
    setBookingOpen(true);
  };

  return (
    <main className="min-h-screen">
      <Navigation onBook={openBooking} />

      {/* Hero */}
      <section className="relative pt-28 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-glow opacity-40 pointer-events-none" />
        <div className="container mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-sm">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span className="text-primary font-medium">About AI Solutions</span>
              </div>

              <h1 className="font-bold leading-[1.05]">
                <span className="gradient-text">AI</span> Solutions
              </h1>

              <p className="text-sm font-semibold tracking-[0.3em] text-muted-foreground uppercase">
                Automate. Innovate. Elevate.
              </p>

              <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
                We help businesses streamline operations, integrate intelligent systems,
                and scale with AI-powered automation.
              </p>

              <p className="text-base md:text-lg font-semibold text-primary tracking-wide">
                Smarter workflows. Stronger growth.
              </p>

              <div className="w-16 h-0.5 bg-primary rounded-full" />

              {/* Pillars */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                {PILLARS.map((p) => (
                  <div key={p.label} className="flex flex-col items-center text-center gap-2">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <p.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-[11px] font-semibold tracking-wider uppercase text-muted-foreground">
                      {p.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Button variant="hero" size="lg" onClick={openBooking}>
                  Book a Call <ArrowRight className="ml-1 w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="relative animate-scale-in">
              <div className="absolute -inset-6 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
              <div className="relative rounded-3xl overflow-hidden border border-border shadow-premium">
                <img
                  src={aboutHero}
                  alt="AI automation visualized on a padel court"
                  width={1536}
                  height={864}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="gradient-text">mission</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Small and mid-sized businesses lose hours every week to manual work, missed leads,
            and disconnected tools. We exist to fix that — building custom AI systems that quietly
            do the busywork so your team can focus on the work that actually grows the business.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              How we <span className="gradient-text">work</span>
            </h2>
            <p className="text-muted-foreground">The principles behind every system we build.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {VALUES.map((v) => (
              <div key={v.title} className="bg-card border border-border rounded-2xl p-6 hover-lift">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <v.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to <span className="gradient-text">automate what's slowing you down?</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            Book a free 30-minute strategy call and we'll map out your highest-impact automations.
          </p>
          <Button variant="hero" size="xl" onClick={openBooking}>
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

export default About;
