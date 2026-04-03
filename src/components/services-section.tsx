import { Search, Bot, Plug, TrendingUp, Brain } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Search,
      title: "Customer Service Audit",
      description: "We analyze your current client communication flow to find where you're losing customers and how to fix it.",
      features: ["Response Time Analysis", "Client Drop-off Mapping", "Support Gap Identification"]
    },
    {
      icon: Bot,
      title: "AI Chatbot Development", 
      description: "We build custom AI chatbots trained on your business data to handle client inquiries instantly and accurately.",
      features: ["Custom AI Training", "Natural Conversations", "24/7 Availability"]
    },
    {
      icon: Plug,
      title: "Database & System Integration",
      description: "Connect your chatbot directly to your business database, CRM, and tools so it always has the right answers.",
      features: ["Database Connection", "CRM Sync", "API Integration"]
    },
    {
      icon: TrendingUp,
      title: "Client Retention Automation",
      description: "Automate follow-ups, reminders, and personalized outreach to keep clients engaged and coming back.",
      features: ["Automated Follow-ups", "Smart Reminders", "Re-engagement Campaigns"]
    },
    {
      icon: Brain,
      title: "Intelligent Agent Handoff",
      description: "When the chatbot can't help, it seamlessly transfers the conversation to a human agent with full context.",
      features: ["Smart Escalation", "Context Preservation", "Agent Dashboard"]
    }
  ];

  return (
    <section id="services" className="py-24 px-6 bg-gradient-card">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            AI Chatbot <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            End-to-end chatbot solutions that connect to your business data and provide real customer service — not generic replies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 3).map((service, index) => (
            <div key={index} className="bg-card border border-border/50 rounded-2xl p-8 hover-lift glass-effect group">
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center mb-6 group-hover:animate-glow">
                <service.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          
          <div className="md:col-span-2 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.slice(3).map((service, index) => (
              <div key={index + 3} className="bg-card border border-border/50 rounded-2xl p-8 hover-lift glass-effect group">
                <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center mb-6 group-hover:animate-glow">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
