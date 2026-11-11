import { ClipboardList, LayoutDashboard, Users } from "lucide-react";
const CAPABILITIES = [
  { icon: LayoutDashboard, title: "Role-based operational views", desc: "Dedicated views for fixing, SED, fabrication, and management." },
  { icon: ClipboardList, title: "A clearer view of ongoing work", desc: "A shared system for tracking operational work instead of relying on scattered updates." },
  { icon: Users, title: "Designed around the team's workflow", desc: "The system structure reflects the different stages and responsibilities involved in the operation." },
];
const ProofSection = () => (
  <section className="py-16 px-6">
    <div className="container mx-auto max-w-6xl">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
        <div>
          <p className="text-sm font-semibold tracking-wide uppercase text-primary mb-3">Featured project</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-5">A system built around <span className="gradient-text">real operations.</span></h2>
          <p className="text-lg text-muted-foreground mb-5">WoodWings is a furniture operations project focused on giving different teams a more structured way to follow work across key production stages.</p>
          <p className="text-sm text-muted-foreground leading-relaxed">Rather than starting with a generic tool, the work centres on understanding the operational stages, responsibilities, and information each team needs.</p>
        </div>
        <div className="grid gap-4">
          {CAPABILITIES.map((item) => (
            <div key={item.title} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
              <div className="w-11 h-11 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center"><item.icon className="w-5 h-5 text-primary" /></div>
              <div><h3 className="font-bold mb-1">{item.title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
export default ProofSection;
