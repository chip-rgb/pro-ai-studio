import { Button } from "@/components/ui/button";
import { Zap, Shield, Gauge, ArrowRight } from "lucide-react";

const ProductsSection = () => {
  const products = [
    {
      name: "Quick Start Automation",
      description: "Get 3 high-impact automations that save time and boost efficiency. Perfect for testing the waters.",
      price: "$547",
      originalPrice: "$607",
      savings: "Save 30%+ on operational costs",
      duration: "Done in 7 days",
      features: [
        "Email automation that saves 10 hours/week",
        "Lead capture system (converts 40% better)",
        "Basic reporting dashboard",
        "1 training session included",
        "30-day support"
      ],
      icon: Zap,
      popular: false,
      cta: "Start Saving Money"
    },
    {
      name: "Business Growth Suite",
      description: "Complete automation overhaul. The sweet spot for most businesses wanting serious results.",
      price: "$1,647",
      originalPrice: "$1,830", 
      savings: "Save 50%+ on workflow costs",
      duration: "Done in 21 days",
      features: [
        "Everything in Quick Start +",
        "Advanced workflow automation (saves 25+ hrs/week)",
        "AI-powered customer service bot",
        "Sales pipeline automation",
        "Advanced analytics & reporting",
        "3 months support & optimization",
        "Weekly strategy calls"
      ],
      icon: Gauge,
      popular: true,
      cta: "Transform My Business"
    },
    {
      name: "Enterprise Domination",
      description: "White-glove service for businesses serious about scaling. We build everything custom.",
      price: "$5,497",
      originalPrice: "$6,108",
      savings: "Save 70%+ on operational overhead",
      duration: "Done in 45 days",
      features: [
        "Everything in Growth Suite +",
        "Custom AI solutions built for your business",
        "Advanced security & compliance automation", 
        "Multi-department integration",
        "Dedicated automation specialist",
        "6 months premium support",
        "Quarterly optimization reviews",
        "Priority 24/7 support"
      ],
      icon: Shield,
      popular: false,
      cta: "Scale to 8 Figures"
    }
  ];

  return (
    <section id="products" className="py-24 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Choose Your <span className="gradient-text">Profit Boost</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Professional automation packages designed to streamline your business operations and increase efficiency.
          </p>
          <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4 max-w-3xl mx-auto">
            <p className="text-orange-500 font-semibold text-center">⚠️ Important: Additional costs may apply based on your technology stack and required third-party subscriptions (APIs, tools, etc.)</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div 
              key={index} 
              className={`relative bg-gradient-card border rounded-2xl p-8 hover-lift glass-effect ${
                product.popular 
                ? 'border-primary/50 ring-2 ring-primary/20' 
                : 'border-border/50'
              }`}
            >
              {product.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-primary text-white px-6 py-2 rounded-full text-sm font-bold animate-pulse">
                    🔥 MOST POPULAR - BEST VALUE
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <div className={`w-16 h-16 mx-auto rounded-xl flex items-center justify-center mb-4 ${
                  product.popular ? 'bg-gradient-primary animate-glow' : 'bg-muted'
                }`}>
                  <product.icon className={`w-8 h-8 ${product.popular ? 'text-white' : 'text-primary'}`} />
                </div>
                
                <h3 className="text-2xl font-bold mb-3">{product.name}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {product.description}
                </p>
                
                <div className="mb-4">
                  <div className="text-sm text-muted-foreground line-through mb-1">
                    Was {product.originalPrice}
                  </div>
                  <div className="text-4xl font-bold gradient-text mb-2">
                    {product.price}
                  </div>
                  <div className="text-primary font-semibold text-sm mb-2">
                    {product.savings}
                  </div>
                  <div className="text-accent text-sm font-medium">
                    ⚡ {product.duration}
                  </div>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={product.popular ? "hero" : "premium"} 
                className="w-full"
                size="lg"
                onClick={() => window.open('https://cal.com/aisolutions-6wtyi7', '_blank', 'noopener,noreferrer')}
              >
                {product.cta}
                <ArrowRight className="ml-2" />
              </Button>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-card/80 backdrop-blur-sm border border-primary/20 rounded-2xl p-8 max-w-3xl mx-auto mb-8">
            <h3 className="text-2xl font-bold mb-4">Still Not Sure Which One Is Right?</h3>
            <p className="text-muted-foreground mb-6">
              Book a free 15-minute strategy call. We'll analyze your business and recommend the perfect package.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="hero" 
                size="lg"
                onClick={() => window.open('https://cal.com/aisolutions-6wtyi7', '_blank', 'noopener,noreferrer')}
              >
                Get My Custom Recommendation (FREE)
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.location.href = '/shop'}
              >
                See More Solutions
              </Button>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              🏆 Professional automation solutions • ⚡ Quick implementation • 🎯 Custom tailored to your needs
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
