import { Calendar, Search, Settings } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: Calendar,
      title: "Schedule a call",
      description: "We discuss how you're currently handling client inquiries and where you're losing customers.",
      step: "01"
    },
    {
      icon: Search,
      title: "Audit your support flow", 
      description: "We map your client journey, identify response gaps, and analyze your business data for chatbot integration.",
      step: "02"
    },
    {
      icon: Settings,
      title: "Deploy your AI chatbot",
      description: "We build and connect a custom AI chatbot to your database so it can answer client questions accurately, 24/7.",
      step: "03"
    }
  ];

  return (
    <section id="how-it-works" className="py-24 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            How <span className="gradient-text">AI Solutions</span> works
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our proven process helps small businesses stop losing clients by deploying intelligent chatbots connected to your data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting Lines */}
          <div className="hidden md:block absolute top-24 left-1/4 right-1/4 h-px bg-gradient-primary opacity-30"></div>
          
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <div className="bg-gradient-card border border-border/50 rounded-2xl p-8 text-center hover-lift glass-effect">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:animate-glow">
                    <step.icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-sm font-bold text-white">
                    {step.step}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
