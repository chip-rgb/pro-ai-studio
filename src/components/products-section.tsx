import { Button } from "@/components/ui/button";
import { Zap, Shield, Gauge, ArrowRight } from "lucide-react";

const ProductsSection = () => {
  const products = [
    {
      name: "Lead Machine Starter",
      description: "Essential real estate automation to capture and convert more leads. Perfect for solo agents and small teams.",
      price: "$797",
      originalPrice: "$1,097",
      savings: "Increase lead response by up to 65%",
      duration: "Live in 10 days",
      features: [
        "AI lead qualification chatbot",
        "Automated property alerts system",
        "Email nurturing sequences for buyers/sellers",
        "Basic CRM integration",
        "Lead tracking dashboard",
        "30-day implementation support"
      ],
      icon: Zap,
      popular: false,
      cta: "Start Converting More Leads"
    },
    {
      name: "Agency Growth Pro",
      description: "Complete real estate automation suite. The perfect solution for growing agencies wanting to scale efficiently.",
      price: "$2,397",
      originalPrice: "$3,397", 
      savings: "Save up to 50% of agent time weekly",
      duration: "Live in 21 days",
      features: [
        "Everything in Lead Machine +",
        "Transaction pipeline automation",
        "Client communication portal",
        "Showing coordination system",
        "Market analytics dashboard",
        "Commission tracking automation",
        "90-day optimization support",
        "Weekly strategy calls"
      ],
      icon: Gauge,
      popular: true,
      cta: "Scale My Agency"
    },
    {
      name: "Brokerage Enterprise",
      description: "Custom automation for large brokerages. Complete white-glove service with dedicated support.",
      price: "$7,897",
      originalPrice: "$12,897",
      savings: "ROI guarantee: up to 300% in year 1",
      duration: "Live in 45 days",
      features: [
        "Everything in Growth Pro +",
        "Multi-agent team management",
        "Custom MLS integrations",
        "Franchise compliance automation", 
        "Advanced performance analytics",
        "White-label client portals",
        "Dedicated account manager",
        "12 months premium support",
        "Quarterly growth reviews"
      ],
      icon: Shield,
      popular: false,
      cta: "Dominate Your Market"
    }
  ];

  return (
    <section id="products" className="py-24 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Choose Your <span className="gradient-text">Real Estate Automation</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Professional automation packages designed specifically for real estate agencies to increase conversions and agent productivity.
          </p>
          <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4 max-w-3xl mx-auto">
            <p className="text-orange-500 font-semibold text-center">⚠️ Important: Additional costs may apply for premium CRM integrations, MLS API access, or specialized real estate tools</p>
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
            <h3 className="text-2xl font-bold mb-4">Not Sure Which Package Fits Your Agency?</h3>
            <p className="text-muted-foreground mb-6">
              Book a free 15-minute real estate automation consultation. We'll analyze your current processes and recommend the perfect solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="hero" 
                size="lg"
                onClick={() => window.open('https://cal.com/aisolutions-6wtyi7', '_blank', 'noopener,noreferrer')}
              >
                Get My Real Estate Automation Plan (FREE)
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
              🏆 Trusted by real estate agencies worldwide • ⚡ Quick implementation • 🎯 Proven ROI in real estate
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
