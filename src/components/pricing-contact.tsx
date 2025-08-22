import { Button } from "@/components/ui/button";
import { Calendar, Mail, Phone } from "lucide-react";
import ContactForm from "./contact-form";

const PricingContact = () => {
  return (
    <section id="pricing" className="py-24 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Pricing</span> & Contact
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get a free audit or a custom quote. Book a no-obligation call to discuss your business automation needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <ContactForm />

          {/* Contact Options */}
          <div className="space-y-8">
            <div className="bg-card border border-border/50 rounded-2xl p-8 hover-lift glass-effect">
              <div className="flex items-center mb-4">
                <Calendar className="w-8 h-8 text-primary mr-3" />
                <h3 className="text-2xl font-bold">Book a Free Consultation</h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Schedule a 30-minute call to discuss your business needs and get personalized automation recommendations.
              </p>
              <Button 
                variant="cta" 
                size="lg" 
                className="w-full mb-4"
                onClick={() => window.open('https://cal.com/aisolutions-6wtyi7', '_blank', 'noopener,noreferrer')}
              >
                Schedule Free Call
              </Button>
              <div className="text-sm text-muted-foreground text-center">
                Usually available within 24 hours
              </div>
            </div>

            <div className="bg-card border border-border/50 rounded-2xl p-8 hover-lift glass-effect">
              <h3 className="text-xl font-bold mb-6">Other Ways to Reach Us</h3>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-primary mr-3" />
                  <div>
                    <div className="font-medium">Email</div>
                    <div className="text-muted-foreground">hello@aisolutions4you.com</div>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-primary mr-3" />
                  <div>
                    <div className="font-medium">Phone</div>
                    <div className="text-muted-foreground">+1 (555) 123-4567</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-primary text-white rounded-2xl p-8 text-center animate-glow">
              <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
              <p className="mb-6 opacity-90">
                Join 250+ businesses that have already transformed their operations with our solutions.
              </p>
              <Button 
                variant="secondary" 
                size="lg" 
                className="bg-white text-primary hover:bg-white/90"
                onClick={() => window.open('https://cal.com/aisolutions-6wtyi7', '_blank', 'noopener,noreferrer')}
              >
                Start Your Automation Journey
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingContact;