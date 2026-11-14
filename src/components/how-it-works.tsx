import { MessageSquare, LayoutDashboard, Wrench } from "lucide-react";
const STEPS = [
  { icon: MessageSquare, title: "Understand your operation", desc: "We learn how orders move through your business, what each department needs to track and where updates or follow-ups are currently handled." },
  { icon: LayoutDashboard, title: "Shape your platform", desc: "We agree what should be visible in one place: for example, order status, material readiness, assigned tasks, responsibilities and pending actions." },
  { icon: Wrench, title: "Build and introduce it", desc: "We configure and build the agreed system, test it with your team and help put it into everyday use." },
];
const HowItWorks = () => (
  <section id="how-it-works" className="py-14 px-6">
    <div className="container mx-auto max-w-5xl">
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">A platform shaped around <span className="gradient-text">your operation</span></h2>
        <p className="text-lg text-muted-foreground">We agree what your teams need to follow, then build the right system around it.</p>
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
