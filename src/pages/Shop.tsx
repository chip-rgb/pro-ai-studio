import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import ContactForm from "@/components/contact-form";
import automationDashboard from "@/assets/automation-dashboard.jpg";
import chatbotMockup from "@/assets/chatbot-mockup.jpg";
import emailAutomation from "@/assets/email-automation.jpg";
import { 
  Bot, 
  UserPlus, 
  Mail, 
  RefreshCw, 
  MessageSquare, 
  Calendar,
  ArrowRight,
  Star,
  Clock
} from "lucide-react";

const Shop = () => {
  const products = [
    {
      id: 1,
      name: "AI Chatbot Integration",
      description: "Custom AI-powered chatbot for your website that handles customer inquiries 24/7, qualifies leads, and provides instant support.",
      price: "Starting at $299",
      duration: "2-3 weeks delivery",
      features: [
        "24/7 customer support automation",
        "Lead qualification system",
        "Natural language processing",
        "Multi-platform integration",
        "Analytics & reporting",
        "Custom training on your data"
      ],
      icon: Bot,
      popular: true,
      badge: "Most Popular",
      image: chatbotMockup
    },
    {
      id: 2,
      name: "Lead Generation Automation",
      description: "Automated lead capture, scoring, and nurturing system that converts visitors into qualified prospects.",
      price: "Starting at $399",
      duration: "3-4 weeks delivery",
      features: [
        "Automated lead capture forms",
        "Lead scoring & qualification",
        "Email integration setup",
        "Basic analytics dashboard"
      ],
      icon: UserPlus,
      popular: false,
      image: automationDashboard
    },
    {
      id: 3,
      name: "Email Follow-up Automation",
      description: "Smart email sequences that nurture leads, recover abandoned carts, and drive customer engagement.",
      price: "Starting at $249",
      duration: "1-2 weeks delivery",
      features: [
        "Automated email sequences",
        "Personalization engine",
        "Abandoned cart recovery",
        "Behavioral triggers",
        "A/B testing",
        "Performance analytics"
      ],
      icon: Mail,
      popular: false,
      image: emailAutomation
    },
    {
      id: 4,
      name: "Data Syncing Solutions",
      description: "Seamless data synchronization between your platforms, ensuring accurate and up-to-date information across all systems.",
      price: "Starting at $199",
      duration: "1-3 weeks delivery",
      features: [
        "Real-time data synchronization",
        "Error handling & monitoring",
        "Data validation & cleansing",
        "Scheduled sync operations"
      ],
      icon: RefreshCw,
      popular: false,
      image: automationDashboard
    }
  ];

  const customSolutions = [
    {
      title: "E-commerce Automation Suite",
      description: "Complete automation for inventory, orders, and customer communication",
      icon: MessageSquare
    },
    {
      title: "CRM Integration Hub",
      description: "Connect all your tools and automate your sales process",
      icon: Calendar
    },
    {
      title: "Marketing Automation Platform",
      description: "Automated campaigns across multiple channels",
      icon: Star
    }
  ];

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Automation <span className="gradient-text">Solutions</span> Shop
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Choose from our ready-to-deploy automation products or request a custom solution tailored to your business needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => window.open('https://cal.com/aisolutions-6wtyi7', '_blank', 'noopener,noreferrer')}
            >
              Request Custom Quote
            </Button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready-to-Deploy <span className="gradient-text">Products</span>
            </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            Professional automation solutions that can be implemented quickly and customized for your business.
          </p>
          <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4 max-w-3xl mx-auto">
            <p className="text-orange-500 font-semibold text-center">⚠️ Important: Additional costs may apply based on your technology stack and required third-party subscriptions (APIs, tools, etc.)</p>
          </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {products.map((product) => (
              <div 
                key={product.id}
                className={`relative bg-gradient-card border rounded-2xl p-8 hover-lift glass-effect ${
                  product.popular 
                  ? 'border-primary/50 ring-2 ring-primary/20' 
                  : 'border-border/50'
                }`}
              >
                {product.popular && (
                  <div className="absolute -top-3 left-8">
                    <Badge className="bg-gradient-primary text-white">
                      {product.badge}
                    </Badge>
                  </div>
                )}

                <div className="flex items-start justify-between mb-6">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                    product.popular ? 'bg-gradient-primary animate-glow' : 'bg-muted'
                  }`}>
                    <product.icon className={`w-7 h-7 ${product.popular ? 'text-white' : 'text-primary'}`} />
                  </div>
                  
                  <div className="text-right">
                    <div className="text-2xl font-bold gradient-text mb-1">
                      {product.price}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-1" />
                      {product.duration}
                    </div>
                  </div>
                </div>

                <div className="w-full h-32 bg-muted rounded-lg mb-4 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="text-2xl font-bold mb-3">{product.name}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {product.description}
                </p>

                <ul className="space-y-2 mb-8">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  variant={product.popular ? "hero" : "premium"} 
                  className="w-full"
                  onClick={() => window.open('https://cal.com/aisolutions-6wtyi7', '_blank', 'noopener,noreferrer')}
                >
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Solutions */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need Something <span className="gradient-text">Custom</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              We specialize in creating tailored automation solutions for unique business requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {customSolutions.map((solution, index) => (
              <div key={index} className="bg-gradient-card border border-border/50 rounded-xl p-6 glass-effect hover-lift">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <solution.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{solution.title}</h3>
                <p className="text-muted-foreground text-sm">{solution.description}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="bg-gradient-primary text-white rounded-2xl p-8 animate-glow">
              <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Business?</h3>
              <p className="mb-6 opacity-90">
                Book a free consultation to discuss your specific automation needs and get a custom quote, or order one of our ready-to-deploy products directly.
              </p>
              <Button 
                variant="secondary" 
                size="lg" 
                className="bg-white text-primary hover:bg-white/90 w-full"
                onClick={() => window.open('https://cal.com/aisolutions-6wtyi7', '_blank', 'noopener,noreferrer')}
              >
                Schedule Free Consultation
              </Button>
            </div>
            
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Shop;