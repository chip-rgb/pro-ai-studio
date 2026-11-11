import { Button } from "@/components/ui/button";
import { ArrowRight, Workflow } from "lucide-react";

const HeroSection = ({ onPrimary }: { onPrimary: () => void }) => (
  <section className="relative pt-28 pb-16 px-6 overflow-hidden">
    <div className="container mx-auto relative">
      <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-center">
        <div className="space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-sm">
            <Workflow className="w-3.5 h-3.5 text-primary" />
            <span className="text-primary font-medium">Better-connected business operations</span>
          </div>
          <h1 className="font-bold leading-[1.05]">Your operations should work <span className="gradient-text">as one system.</span></h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            Bring clarity to your workflows, connect disconnected operations, and build systems that fit the way your team works.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button variant="hero" size="xl" onClick={onPrimary}>Book a Call <ArrowRight className="ml-1 w-5 h-5" /></Button>
            <Button variant="outline" size="xl" onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}>See how it works</Button>
          </div>
        </div>
        <div className="relative animate-scale-in">
          <div className="relative rounded-2xl overflow-hidden border border-border shadow-elegant motion-safe:animate-[heroFloat_9s_ease-in-out_infinite] motion-reduce:animate-none">
            <img
              src="/images/hero-operations.png"
              alt="A modern workspace with a visual overview of connected business operations"
              width={1536}
              height={1024}
              fetchPriority="high"
              className="w-full aspect-[4/3] object-cover object-center"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);
export default HeroSection;
