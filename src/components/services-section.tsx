import { Search, Bot, Plug, TrendingUp, Brain } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Search,
      title: "Business consultation service",
      description: "We help you identify what is holding your profit back.",
      features: ["Process Analysis", "ROI Assessment", "Strategic Planning"]
    },
    {
      icon: Bot,
      title: "Business Process Automation", 
      description: "Streamline repetitive tasks and workflows using custom automation tools.",
      features: ["Custom Workflows", "Task Automation", "Integration Setup"]
    },
    {
      icon: Plug,
      title: "Custom API Integrations",
      description: "Connect your business apps seamlessly to improve data flow and accuracy.",
      features: ["API Development", "Data Synchronization", "System Integration"]
    },
    {
      icon: TrendingUp,
      title: "Workflow Optimization",
      description: "Identify bottlenecks and optimize operations for maximum efficiency.",
      features: ["Performance Monitoring", "Bottleneck Analysis", "Efficiency Improvements"]
    },
    {
      icon: Brain,
      title: "AI Solutions for Operations",
      description: "Implement AI-driven tools to elevate decision-making and automate processes.",
      features: ["Machine Learning", "Predictive Analytics", "Intelligent Automation"]
    }
  ];

  return (
    <section id="services" className="py-24 px-6 bg-gradient-card">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive automation solutions tailored to transform your business operations and maximize efficiency.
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