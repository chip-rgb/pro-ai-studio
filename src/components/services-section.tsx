import { Search, Bot, Plug, TrendingUp, Brain } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Search,
      title: "Workflow Audit",
      description: "We find the bottlenecks costing you time and clients.",
      features: ["Process Mapping", "Gap Analysis", "Priority Roadmap"]
    },
    {
      icon: Bot,
      title: "AI Assistants",
      description: "Custom chatbots trained on your data for instant, accurate responses.",
      features: ["Custom Training", "24/7 Availability", "Natural Conversations"]
    },
    {
      icon: Plug,
      title: "System Integration",
      description: "Connect your tools, databases, and CRM into one seamless flow.",
      features: ["Database Sync", "CRM Connection", "API Bridges"]
    },
    {
      icon: TrendingUp,
      title: "Smart Automation",
      description: "Automate follow-ups, reminders, and outreach on autopilot.",
      features: ["Auto Follow-ups", "Smart Triggers", "Re-engagement"]
    },
    {
      icon: Brain,
      title: "Intelligent Handoff",
      description: "AI escalates to your team with full context — nothing gets lost.",
      features: ["Context Passing", "Smart Routing", "Agent Dashboard"]
    }
  ];

  return (
    <section id="services" className="py-28 px-6 bg-gradient-card">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What We <span className="gradient-text">Build</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            End-to-end smart systems tailored to your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 3).map((service, index) => (
            <div key={index} className="bg-card border border-border/50 rounded-2xl p-7 hover-lift glass-effect group">
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mb-5 group-hover:animate-glow">
                <service.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm mb-5">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((f, i) => (
                  <li key={i} className="flex items-center text-xs text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
          {services.slice(3).map((service, index) => (
            <div key={index + 3} className="bg-card border border-border/50 rounded-2xl p-7 hover-lift glass-effect group">
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mb-5 group-hover:animate-glow">
                <service.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm mb-5">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((f, i) => (
                  <li key={i} className="flex items-center text-xs text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
