import { MessageSquare, Wrench, Rocket } from "lucide-react";

const STEPS = [
  {
    icon: MessageSquare,
    title: "Discover",
    desc: "30-min call to map your workflow and find the highest-impact automation opportunities.",
  },
  {
    icon: Wrench,
    title: "Design & Build",
    desc: "We design and build a custom system that plugs into your tools — no rip-and-replace.",
  },
  {
    icon: Rocket,
    title: "Launch & Scale",
    desc: "Live in 2–4 weeks with training, monitoring, and ongoing support included.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-14 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How it <span className="gradient-text">works</span>
          </h2>
          <p className="text-lg text-muted-foreground">Three steps from first call to fully operational.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {STEPS.map((s, i) => (
            <div key={s.title} className="bg-card border border-border rounded-2xl p-6 hover-lift">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                  <s.icon className="w-5 h-5 text-primary" />
                </div>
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
};

export default HowItWorks;
