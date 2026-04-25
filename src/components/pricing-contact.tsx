import { Button } from "@/components/ui/button";
import { Calendar, Mail } from "lucide-react";
import ContactForm from "./contact-form";

const PricingContact = () => {
  return (
    <section id="pricing" className="py-16 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Let's <span className="gradient-text">Talk</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Book a free call or send us a message — no strings attached.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <ContactForm />

          <div className="space-y-6">
            <div className="bg-card border border-border/50 rounded-2xl p-7 hover-lift glass-effect">
              <div className="flex items-center mb-3">
                <Calendar className="w-6 h-6 text-primary mr-3" />
                <h3 className="text-xl font-bold">Free Consultation</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-5">
                30 minutes to explore how smart systems can optimize your workflows.
              </p>
              <Button 
                variant="cta" size="lg" className="w-full"
                onClick={() => window.open('https://cal.com/aisolutions-6wtyi7', '_blank', 'noopener,noreferrer')}
              >
                Schedule Call
              </Button>
            </div>

            <div className="bg-card border border-border/50 rounded-2xl p-7 hover-lift glass-effect">
              <h3 className="text-lg font-bold mb-4">Other Ways to Reach Us</h3>
              <div className="flex items-center text-sm">
                <Mail className="w-4 h-4 text-primary mr-3" />
                <span className="text-muted-foreground">aisolutions963@gmail.com</span>
              </div>
            </div>

            <div className="bg-gradient-primary text-white rounded-2xl p-7 text-center">
              <h3 className="text-xl font-bold mb-2">Ready to Optimize?</h3>
              <p className="text-sm opacity-90 mb-5">Join businesses already running smarter with custom AI systems.</p>
              <Button 
                variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90"
                onClick={() => window.open('https://cal.com/aisolutions-6wtyi7', '_blank', 'noopener,noreferrer')}
              >
                Start Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingContact;
