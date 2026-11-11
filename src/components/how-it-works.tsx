import { MessageSquare, Workflow, Wrench } from "lucide-react";
const STEPS = [
  { icon: MessageSquare, title: "Understand", desc: "We learn how your business operates, how information moves between people and tools, and where work gets delayed or lost." },
  { icon: Workflow, title: "Design", desc: "We map the current workflow, identify what needs to change, and define a practical solution around your team's actual needs." },
  { icon: Wrench, title: "Implement", desc: "We build and test the agreed solution, then introduce it into the workflow with the people who will use it." },
];
const HowItWorks = () => (
  <section id="how-it-works" className="py-14 px-6">
    <div className="container mx-auto max-w-5xl">
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">How it <span className="gradient-text">works</span></h2>
        <p className="text-lg text-muted-foreground">Understand the work first. Improve it with a clear plan.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {STEPS.map((s, i) => (
          <div key={s.title} className="bg-card border border-border rounded-2xl p-6 hover-lift">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center"><s.icon className="w-5 h-5 text-primary" /></div>
              <span className="text-sm text-muted-foreground font-mono">0{i + 1}</span>
            </div>
            <h3 className="text-xl font-bold mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
export default HowItWorks;
