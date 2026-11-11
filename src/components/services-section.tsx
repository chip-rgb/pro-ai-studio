import { Workflow, Eye, Network, Settings2 } from "lucide-react";
const SERVICES = [
  { icon: Workflow, title: "Process & Workflow Improvement", desc: "Understand how work gets done, identify bottlenecks and handoff gaps, and redesign processes to make them clearer and more reliable." },
  { icon: Eye, title: "Operational Visibility", desc: "Bring orders, projects, responsibilities, and updates into a clearer view so teams can understand what is happening and what needs attention." },
  { icon: Network, title: "Systems Integration & Automation", desc: "Connect the tools your team already uses and reduce repetitive coordination where a connected workflow makes sense." },
  { icon: Settings2, title: "Custom Operational Systems", desc: "Design and build practical software around your processes, requirements, and the way your people work." },
];
const ServicesSection = () => (
  <section id="services" className="py-14 px-6 bg-muted/30">
    <div className="container mx-auto max-w-6xl">
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Where we <span className="gradient-text">help</span></h2>
        <p className="text-lg text-muted-foreground">Practical improvements to the way information and work move through your business.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SERVICES.map((s) => (
          <div key={s.title} className="bg-card border border-border rounded-2xl p-6 hover-lift">
            <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4"><s.icon className="w-5 h-5 text-primary" /></div>
            <h3 className="text-lg font-bold mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
export default ServicesSection;
