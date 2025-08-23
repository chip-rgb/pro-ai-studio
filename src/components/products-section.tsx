import { Button } from "@/components/ui/button";
import { Zap, Shield, Gauge, ArrowRight } from "lucide-react";

const ProductsSection = () => {
  const products = [
    {
      name: "AutoFlow Pro",
      description: "Enterprise-grade workflow automation platform with AI-powered process optimization.",
      price: "Starting at $299/mo",
      features: [
        "Unlimited workflow automation",
        "AI-powered optimization",
        "Advanced analytics dashboard",
        "24/7 priority support",
        "Custom integrations"
      ],
      icon: Zap,
      popular: false
    },
    {
      name: "Business Intelligence Suite",
      description: "Comprehensive analytics and reporting platform to drive data-driven decisions.",
      price: "Starting at $199/mo", 
      features: [
        "Real-time analytics",
        "Custom reporting",
        "Predictive insights",
        "Data visualization",
        "API access"
      ],
      icon: Gauge,
      popular: true
    },
    {
      name: "Security Automation Hub",
      description: "Advanced security automation tools to protect your business operations.",
      price: "Starting at $399/mo",
      features: [
        "Threat detection & response",
        "Automated compliance",
        "Security monitoring",
        "Incident management",
        "Risk assessment"
      ],
      icon: Shield,
      popular: false
    }
  ];

  return (
    <section id="products" className="py-24 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="gradient-text">Products</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Powerful software solutions designed to automate, optimize, and secure your business operations.
          </p>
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
                  <div className="bg-gradient-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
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
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {product.description}
                </p>
                <div className="text-3xl font-bold gradient-text mb-6">
                  {product.price}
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
              >
                Get Started
                <ArrowRight className="ml-2" />
              </Button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">
            Need a custom solution? Browse our complete product catalog and request tailored automation for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => window.location.href = '/shop'}
            >
              Browse All Products
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => window.open('https://cal.com/aisolutions-6wtyi7', '_blank', 'noopener,noreferrer')}
            >
              Request Custom Quote
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;