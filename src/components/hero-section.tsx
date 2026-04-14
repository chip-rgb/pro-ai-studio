import { Button } from "@/components/ui/button";
import { ArrowRight, Workflow, Zap, BarChart3, Bot } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-glow"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto text-center relative z-10">
        <div className="animate-fade-in max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-5 py-2 mb-8 text-sm text-primary font-medium">
            <Zap className="w-4 h-4" />
            Smart Systems for Smarter Businesses
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            Optimize Your <span className="gradient-text">Workflows</span>
            <br />
            With Intelligent Systems
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            We build customized smart systems that automate your operations, 
            streamline client communication, and help you scale — without growing your team.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <Button 
              variant="hero" 
              size="xl" 
              className="animate-glow"
              onClick={() => window.open('https://cal.com/aisolutions-6wtyi7', '_blank', 'noopener,noreferrer')}
            >
              Get a Free Workflow Audit
              <ArrowRight className="ml-2" />
            </Button>
            <Button 
              variant="outline" 
              size="xl"
              onClick={() => {
                const element = document.getElementById('free-guide');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Download Free Guide
            </Button>
          </div>
        </div>

        {/* Stats — icon-forward, minimal text */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-slide-up max-w-4xl mx-auto">
          {[
            { icon: Bot, stat: "24/7", label: "Automation" },
            { icon: BarChart3, stat: "~40%", label: "Cost Savings" },
            { icon: Workflow, stat: "~50%", label: "Faster Workflows" },
            { icon: Zap, stat: "95%", label: "Satisfaction" },
          ].map(({ icon: Icon, stat, label }) => (
            <div key={label} className="bg-card/40 backdrop-blur-sm border border-border/20 rounded-2xl p-6 hover-lift">
              <Icon className="w-6 h-6 text-primary mx-auto mb-3" />
              <div className="text-2xl font-bold">{stat}</div>
              <div className="text-muted-foreground text-xs mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
