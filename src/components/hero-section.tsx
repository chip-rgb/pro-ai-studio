import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Workflow } from "lucide-react";
import heroImg from "@/assets/hero-consultant.png";

const HeroSection = ({ onPrimary }: { onPrimary: () => void }) => (
  <section className="relative pt-28 pb-14 px-6 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-glow opacity-40 pointer-events-none" />
    <div className="container mx-auto relative">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-sm">
            <Workflow className="w-3.5 h-3.5 text-primary" />
            <span className="text-primary font-medium">Better-connected business operations</span>
          </div>
          <h1 className="font-bold leading-[1.05]">Your operations should work <span className="gradient-text">as one system.</span></h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            We help growing businesses bring clarity to their workflows, connect disconnected operations,
            and build systems around the way their teams actually work.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button variant="hero" size="xl" onClick={onPrimary}>Book a Call <ArrowRight className="ml-1 w-5 h-5" /></Button>
            <Button variant="outline" size="xl" onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}>See how it works</Button>
          </div>
          <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-primary" /> Start with understanding your workflow</div>
            <div className="flex items-center gap-2"><Workflow className="w-4 h-4 text-primary" /> Solutions built around your operations</div>
          </div>
        </div>
        <div className="relative animate-scale-in">
          <div className="absolute -inset-6 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
          <div className="relative rounded-3xl overflow-hidden border border-border shadow-premium">
            <img src={heroImg} alt="Business team reviewing an operational workflow" width={1536} height={1024} className="w-full h-[420px] md:h-[520px] object-cover object-center" />
          </div>
        </div>
      </div>
    </div>
  </section>
);
export default HeroSection;
