import { Bot, Workflow, Database, Headphones } from "lucide-react";

const SERVICES = [
  { icon: Bot, title: "AI Assistants", desc: "24/7 chatbots that qualify leads and answer customer questions in your brand voice." },
  { icon: Workflow, title: "Workflow Automation", desc: "Connect your tools and eliminate manual handoffs across sales, ops, and support." },
  { icon: Database, title: "Data & CRM Sync", desc: "Real-time sync between your CRM, spreadsheets, and apps — no more copy/paste." },
  { icon: Headphones, title: "Smart Support", desc: "AI-first support that resolves common requests and routes the rest to your team." },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What we <span className="gradient-text">build</span>
          </h2>
          <p className="text-lg text-muted-foreground">Custom systems tailored to how your business actually works.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((s) => (
            <div key={s.title} className="bg-card border border-border rounded-2xl p-6 hover-lift">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <s.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
