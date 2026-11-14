import { Package, ListChecks, Workflow, Bell } from "lucide-react";
const FEATURES = [
  { icon: Package, title: "Materials & purchasing", desc: "Track what has been requested, ordered, received or is still missing, so material readiness is easier to check." },
  { icon: ListChecks, title: "Tasks & responsibilities", desc: "See who is responsible for each task, what has been completed and what still needs to happen." },
  { icon: Workflow, title: "Orders & department progress", desc: "Follow each order as it moves between sales, design, procurement, production and delivery." },
  { icon: Bell, title: "Pending work & follow-ups", desc: "Keep approvals, outstanding questions and next actions visible instead of relying on memory or scattered messages." },
];
const ServicesSection = () => (
  <section id="services" className="py-14 px-6 bg-muted/30">
    <div className="container mx-auto max-w-6xl">
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">What can you <span className="gradient-text">keep track of?</span></h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">Bring the information your teams need into one shared platform. The exact features and views are agreed around your business and the way work moves through it.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FEATURES.map((s) => (
          <div key={s.title} className="bg-card border border-border rounded-2xl p-6 hover-lift">
            <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4"><s.icon className="w-5 h-5 text-primary" /></div>
            <h3 className="text-lg font-bold mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted-foreground text-center mt-8">Designed for the realities of manufacturing, joinery and project-based operations.</p>
    </div>
  </section>
);
export default ServicesSection;
