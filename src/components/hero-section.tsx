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
            Stop Losing <span className="gradient-text">Up To 40%</span> Of Revenue
            <br />
            To Manual Real Estate Tasks
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed">
            Real estate agencies waste <span className="text-primary font-semibold">up to 60% of their time</span> on lead follow-ups, data entry, and client communications that AI can handle automatically.
            <br />
            <span className="text-white font-semibold">Transform your agency with intelligent real estate automation.</span>
          </p>
          
          <div className="bg-card/80 backdrop-blur-sm border border-primary/20 rounded-2xl p-6 mb-8 max-w-2xl mx-auto">
            <p className="text-lg font-semibold text-primary mb-2">Get Your FREE Real Estate Automation Audit ($200 Value)</p>
            <p className="text-muted-foreground text-sm">
              We'll analyze your current processes and show you how to automate lead nurturing, client follow-ups, and transaction management
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Button 
              variant="hero" 
              size="xl" 
              className="animate-glow"
              onClick={() => window.open('https://cal.com/aisolutions-6wtyi7', '_blank', 'noopener,noreferrer')}
            >
              Get My FREE Real Estate Audit Now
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

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16 animate-slide-up">
          <div className="bg-card/50 backdrop-blur-sm border border-border/20 rounded-xl p-6 hover-lift">
            <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-bold mb-2">Up to 65%</div>
            <div className="text-muted-foreground text-sm">Faster Lead Response</div>
          </div>
          
          <div className="bg-card/50 backdrop-blur-sm border border-border/20 rounded-xl p-6 hover-lift">
            <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-lg mx-auto mb-4">
              <DollarSign className="w-6 h-6 text-accent" />
            </div>
            <div className="text-3xl font-bold mb-2">Up to 40%</div>
            <div className="text-muted-foreground text-sm">Cost Savings</div>
          </div>
          
          <div className="bg-card/50 backdrop-blur-sm border border-border/20 rounded-xl p-6 hover-lift">
            <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-4">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-bold mb-2">Up to 50%</div>
            <div className="text-muted-foreground text-sm">Time Reclaimed Weekly</div>
          </div>
          
          <div className="bg-card/50 backdrop-blur-sm border border-border/20 rounded-xl p-6 hover-lift">
            <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-lg mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <div className="text-3xl font-bold mb-2">150+</div>
            <div className="text-muted-foreground text-sm">Real Estate Agencies</div>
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