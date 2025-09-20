import { Search, Bot, Plug, TrendingUp, Brain } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Search,
      title: "Real Estate Process Analysis",
      description: "We audit your agency's lead management, client communication, and transaction workflows to identify automation opportunities.",
      features: ["Lead Flow Analysis", "Conversion Rate Assessment", "Agent Productivity Review"]
    },
    {
      icon: Bot,
      title: "Lead Generation Automation", 
      description: "Deploy AI chatbots and automated lead qualification systems to capture and nurture prospects 24/7.",
      features: ["AI Chatbot Setup", "Lead Scoring", "Automated Follow-ups"]
    },
    {
      icon: Plug,
      title: "CRM & MLS Integrations",
      description: "Connect your CRM, MLS, and marketing tools for seamless data flow and automated lead distribution.",
      features: ["CRM Automation", "MLS Data Sync", "Marketing Integration"]
    },
    {
      icon: TrendingUp,
      title: "Transaction Management",
      description: "Automate your entire transaction pipeline from initial contact to closing with smart workflow optimization.",
      features: ["Pipeline Automation", "Document Management", "Milestone Tracking"]
    },
    {
      icon: Brain,
      title: "AI-Powered Client Management",
      description: "Implement intelligent systems for client communication, property recommendations, and market analysis.",
      features: ["Smart Property Matching", "Market Analytics", "Automated Communications"]
    }
  ];

  return (
    <section id="services" className="py-24 px-6 bg-gradient-card">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Real Estate <span className="gradient-text">Automation Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive automation solutions designed specifically for real estate agencies to increase lead conversion and streamline operations.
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
          
          {/* Full-width cards for last two services */}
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