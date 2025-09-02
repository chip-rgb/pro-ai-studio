import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Clock, DollarSign } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-glow"></div>
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl animate-pulse"></div>
      
      <div className="container mx-auto text-center relative z-10">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Are You Losing <span className="gradient-text">$25,000+</span> Per Year
            <br />
            To Manual Tasks?
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed">
            Most businesses waste <span className="text-primary font-semibold">40+ hours per week</span> on repetitive tasks that AI can do in minutes.
            <br />
            <span className="text-white font-semibold">We've already saved 250+ businesses $27M+ in just 12 months.</span>
          </p>
          
          <div className="bg-card/80 backdrop-blur-sm border border-primary/20 rounded-2xl p-6 mb-8 max-w-2xl mx-auto">
            <p className="text-lg font-semibold text-primary mb-2">Get Your FREE Automation Audit ($500 Value)</p>
            <p className="text-muted-foreground text-sm">
              We'll identify exactly where you're bleeding money and show you how to save $18,500+ annually
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Button 
              variant="hero" 
              size="xl" 
              className="animate-glow"
              onClick={() => window.open('https://cal.com/aisolutions-6wtyi7', '_blank', 'noopener,noreferrer')}
            >
              Get My FREE $500 Audit Now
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
              Download Free Guide (No Email Required)
            </Button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16 animate-slide-up">
          <div className="bg-card/50 backdrop-blur-sm border border-border/20 rounded-xl p-6 hover-lift">
            <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-bold mb-2">40.2%</div>
            <div className="text-muted-foreground text-sm">Efficiency Increase</div>
          </div>
          
          <div className="bg-card/50 backdrop-blur-sm border border-border/20 rounded-xl p-6 hover-lift">
            <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-lg mx-auto mb-4">
              <DollarSign className="w-6 h-6 text-accent" />
            </div>
            <div className="text-3xl font-bold mb-2">$27M+</div>
            <div className="text-muted-foreground text-sm">Client Savings</div>
          </div>
          
          <div className="bg-card/50 backdrop-blur-sm border border-border/20 rounded-xl p-6 hover-lift">
            <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-4">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-bold mb-2">12 hrs</div>
            <div className="text-muted-foreground text-sm">Average Time Saved Daily</div>
          </div>
          
          <div className="bg-card/50 backdrop-blur-sm border border-border/20 rounded-xl p-6 hover-lift">
            <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-lg mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <div className="text-3xl font-bold mb-2">250+</div>
            <div className="text-muted-foreground text-sm">Businesses Automated</div>
          </div>
        </div>

        <div className="mt-12">
          <p className="text-lg text-muted-foreground">
            We believe in harvesting Tech for a better Quality of life.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;