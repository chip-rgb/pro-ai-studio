import { Button } from "@/components/ui/button";
import { Zap, Shield, Gauge, ArrowRight } from "lucide-react";

const ProductsSection = () => {
  const products = [
    {
      name: "Starter",
      price: "$797",
      originalPrice: "$1,097",
      tagline: "Live in 10 days",
      features: [
        "AI chatbot for your website",
        "Connected to your database",
        "FAQ & inquiry handling",
        "Basic CRM integration",
        "30-day support"
      ],
      icon: Zap,
      popular: false,
      cta: "Get Started"
    },
    {
      name: "Pro",
      price: "$2,397",
      originalPrice: "$3,397",
      tagline: "Live in 21 days",
      features: [
        "Everything in Starter +",
        "Multi-channel (web, email, SMS)",
        "Human agent handoff",
        "Automated follow-ups",
        "90-day optimization & strategy calls"
      ],
      icon: Gauge,
      popular: true,
      cta: "Go Pro"
    },
    {
      name: "Enterprise",
      price: "$7,897",
      originalPrice: "$12,897",
      tagline: "Live in 45 days",
      features: [
        "Everything in Pro +",
        "Multi-department routing",
        "Custom API integrations",
        "White-label interface",
        "12-month premium support"
      ],
      icon: Shield,
      popular: false,
      cta: "Talk to Us"
    }
  ];

  return (
    <section id="products" className="py-28 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Pick Your <span className="gradient-text">Package</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Smart systems built for your business, ready to deploy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <div 
              key={index} 
              className={`relative bg-gradient-card border rounded-2xl p-7 hover-lift glass-effect ${
                product.popular ? 'border-primary/50 ring-2 ring-primary/20' : 'border-border/50'
              }`}
            >
              {product.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-primary text-white px-5 py-1.5 rounded-full text-xs font-bold">
                    MOST POPULAR
                  </div>
                </div>
              )}

              <div className="text-center mb-6 pt-2">
                <div className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-4 ${
                  product.popular ? 'bg-gradient-primary animate-glow' : 'bg-muted'
                }`}>
                  <product.icon className={`w-6 h-6 ${product.popular ? 'text-white' : 'text-primary'}`} />
                </div>
                
                <h3 className="text-xl font-bold mb-1">{product.name}</h3>
                <div className="text-xs text-accent font-medium mb-4">⚡ {product.tagline}</div>
                
                <div className="text-sm text-muted-foreground line-through">{product.originalPrice}</div>
                <div className="text-3xl font-bold gradient-text">{product.price}</div>
              </div>

              <ul className="space-y-3 mb-6">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                    {feature}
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
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>

        <div className="text-center mt-10 text-xs text-muted-foreground">
          ⚠️ Additional costs may apply for premium integrations or custom APIs
        </div>

        <div className="text-center mt-12">
          <div className="bg-card/80 backdrop-blur-sm border border-primary/20 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold mb-2">Not sure which fits?</h3>
            <p className="text-sm text-muted-foreground mb-5">
              Book a free 15-minute call and we'll recommend the right setup.
            </p>
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => window.open('https://cal.com/aisolutions-6wtyi7', '_blank', 'noopener,noreferrer')}
            >
              Get a Free Recommendation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
