import LeadForm from "@/components/lead-form";
import { CheckCircle2 } from "lucide-react";

const POINTS = [
  "Free 30-minute strategy call",
  "Custom automation roadmap",
  "No pressure, no commitment",
  "Reply within 24 hours",
];

const ConversionSection = () => {
  return (
    <section id="book" className="py-14 px-6 bg-muted/30">
      <div className="container mx-auto max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Let's automate <span className="gradient-text">what's slowing you down</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Tell us what you want to automate and we'll show you exactly how — on a free 30-minute call.
            </p>
            <ul className="space-y-3">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <LeadForm source="home_form" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConversionSection;
