import { Button } from "@/components/ui/button";
import { Zap, Shield, Gauge, ArrowRight } from "lucide-react";

const ProductsSection = () => {
  const products = [
    {
      name: "Chatbot Starter",
      description: "A simple AI chatbot for your website that answers common client questions using your business data.",
      price: "$797",
      originalPrice: "$1,097",
      savings: "Respond to clients instantly, 24/7",
      duration: "Live in 10 days",
      features: [
        "Custom AI chatbot for your website",
        "Connected to your business database",
        "Handles FAQs & common inquiries",
        "Basic CRM integration",
        "Performance dashboard",
        "30-day support"
      ],
      icon: Zap,
      popular: false,
      cta: "Start Retaining More Clients"
    },
    {
      name: "Smart Agent Pro",
      description: "A full customer service AI agent that manages conversations, escalates to humans, and learns from every interaction.",
      price: "$2,397",
      originalPrice: "$3,397", 
      savings: "Reduce support workload by up to 50%",
      duration: "Live in 21 days",
      features: [
        "Everything in Chatbot Starter +",
        "Multi-channel support (web, email, SMS)",
        "Intelligent human agent handoff",
        "Client conversation history",
        "Automated follow-up sequences",
        "Advanced analytics & insights",
        "90-day optimization support",
        "Weekly strategy calls"
      ],
      icon: Gauge,
      popular: true,
      cta: "Upgrade My Customer Service"
    },
    {
      name: "Enterprise Suite",
      description: "Complete AI-powered customer service infrastructure for growing businesses with complex needs.",
      price: "$7,897",
      originalPrice: "$12,897",
      savings: "Full customer service transformation",
      duration: "Live in 45 days",
      features: [
        "Everything in Smart Agent Pro +",
        "Multi-department routing",
        "Custom API & database integrations",
        "White-label chatbot interface",
        "Advanced reporting & compliance",
        "Team training & onboarding",
        "Dedicated account manager",
        "12 months premium support",
        "Quarterly performance reviews"
      ],
      icon: Shield,
      popular: false,
      cta: "Transform My Business"
    }
  ];

  return (
    <section id="products" className="py-24 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Choose Your <span className="gradient-text">AI Chatbot</span> Package
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Custom AI chatbots built for your business, connected to your data, and ready to serve your clients around the clock.
          </p>
          <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4 max-w-3xl mx-auto">
            <p className="text-orange-500 font-semibold text-center">⚠️ Important: Additional costs may apply for premium integrations, custom APIs, or specialized database connections</p>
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
            <h3 className="text-2xl font-bold mb-4">Not Sure Which Package Fits Your Business?</h3>
            <p className="text-muted-foreground mb-6">
              Book a free 15-minute consultation. We'll analyze your customer service flow and recommend the right chatbot solution.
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
              🏆 Trusted by small businesses worldwide • ⚡ Quick implementation • 🎯 Connected to your real business data
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
