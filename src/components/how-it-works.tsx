import { Calendar, Search, Rocket } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: Calendar,
      title: "Discovery Call",
      description: "We learn your workflows and pinpoint bottlenecks.",
      step: "01"
    },
    {
      icon: Search,
      title: "System Design",
      description: "We map the ideal automation architecture for your business.",
      step: "02"
    },
    {
      icon: Rocket,
      title: "Build & Launch",
      description: "We deploy your custom smart system — fully integrated and ready to scale.",
      step: "03"
    }
  ];

  return (
    <section id="how-it-works" className="py-28 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Three simple steps from chaos to clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-20 left-1/4 right-1/4 h-px bg-gradient-primary opacity-20"></div>
          
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <div className="bg-gradient-card border border-border/50 rounded-2xl p-8 text-center hover-lift glass-effect">
                <div className="relative mb-6 inline-block">
                  <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto group-hover:animate-glow">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 bg-accent rounded-full flex items-center justify-center text-xs font-bold text-white">
                    {step.step}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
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
