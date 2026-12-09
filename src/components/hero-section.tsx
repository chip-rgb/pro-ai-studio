import { Button } from "@/components/ui/button";
import { ArrowRight, LayoutDashboard } from "lucide-react";

const HeroSection = ({ onPrimary }: { onPrimary: () => void }) => (
  <section className="relative pt-28 pb-16 px-6 overflow-hidden">
    <div className="container mx-auto relative">
      <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-center">
        <div className="space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-sm">
            <LayoutDashboard className="w-3.5 h-3.5 text-primary" />
            <span className="text-primary font-medium">One platform for your day-to-day operations</span>
          </div>
          <h1 className="font-bold leading-[1.05]">Know what’s happening across <span className="gradient-text">every department.</span></h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            Track orders, materials, tasks and follow-ups in one place. AISolutions builds a platform around the way your teams work, so everyone can see what’s in progress, what’s waiting and what needs attention.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button variant="hero" size="xl" onClick={onPrimary}>Book a Call <ArrowRight className="ml-1 w-5 h-5" /></Button>
            <Button variant="outline" size="xl" onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}>See how it works</Button>
          </div>
          <p className="text-sm text-muted-foreground">Built around your operation, not a generic one-size-fits-all tool.</p>
        </div>
        <div className="relative animate-scale-in">
          <div className="relative rounded-2xl overflow-hidden border border-border shadow-elegant motion-safe:animate-[heroFloat_9s_ease-in-out_infinite] motion-reduce:animate-none">
            <img
              src="/hero-operations.png"
              alt="A visual overview of tasks, orders and work moving across business departments"
              width={1536}
              height={1024}
              // React 18 only passes the lowercase HTML attribute through to the DOM.
              {...{ fetchpriority: "high" }}
              className="w-full aspect-[4/3] object-cover object-center"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);
export default HeroSection;
