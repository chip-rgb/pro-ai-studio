import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, ShieldCheck, Zap } from "lucide-react";
import heroImg from "@/assets/hero-consultant.png";

const HeroSection = ({ onPrimary }: { onPrimary: () => void }) => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-glow opacity-40 pointer-events-none" />
      <div className="container mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-sm">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-primary font-medium">AI automation for growing businesses</span>
            </div>

            <h1 className="font-bold leading-[1.05]">
              Automate the busywork.{" "}
              <span className="gradient-text">Grow without hiring.</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              We build custom AI systems that handle leads, support, and operations for SMBs —
              so your team can focus on what actually moves revenue.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button variant="hero" size="xl" onClick={onPrimary}>
                Book a Call <ArrowRight className="ml-1 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="xl"
                onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
              >
                See how it works
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" /> Free strategy call
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" /> Live in 2–4 weeks
              </div>
            </div>
          </div>

          <div className="relative animate-scale-in">
            <div className="absolute -inset-6 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
            <div className="relative rounded-3xl overflow-hidden border border-border shadow-premium">
              <img
                src={heroImg}
                alt="AI automation consultant meeting with a client to plan automations"
                width={1536}
                height={1024}
                className="w-full h-[420px] md:h-[520px] object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent p-5 md:p-6">
                <p className="text-sm md:text-base font-medium text-foreground/90">
                  Welcome — let's map out your highest-impact automations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
