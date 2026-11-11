import LeadForm from "@/components/lead-form";
import { CheckCircle2 } from "lucide-react";
const POINTS = [
  "Understand where work or information gets stuck",
  "Discuss practical ways to improve the workflow",
  "No pressure or commitment",
  "A conversation focused on your actual operations",
];
const ConversionSection = () => (
  <section id="book" className="py-14 px-6 bg-muted/30">
    <div className="container mx-auto max-w-5xl">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's understand what's happening <span className="gradient-text">inside your operations.</span></h2>
          <p className="text-lg text-muted-foreground mb-6">Tell us where coordination, information, or day-to-day workflows are creating friction. We'll start by understanding the situation before discussing possible solutions.</p>
          <ul className="space-y-3">{POINTS.map((p) => <li key={p} className="flex items-center gap-3 text-sm"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /><span>{p}</span></li>)}</ul>
        </div>
        <div><LeadForm source="home_form" /></div>
      </div>
    </div>
  </section>
);
export default ConversionSection;
