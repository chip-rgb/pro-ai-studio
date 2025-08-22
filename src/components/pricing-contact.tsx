import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Mail, Phone, MessageCircle } from "lucide-react";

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
          <div className="bg-gradient-card border border-border/50 rounded-2xl p-8 glass-effect">
            <div className="flex items-center mb-6">
              <MessageCircle className="w-8 h-8 text-primary mr-3" />
              <h3 className="text-2xl font-bold">Get in Touch</h3>
            </div>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name</label>
                  <Input placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name</label>
                  <Input placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input type="email" placeholder="john@company.com" />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Company</label>
                <Input placeholder="Your Company Name" />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <Textarea 
                  placeholder="Tell us about your automation needs..." 
                  className="min-h-[120px]"
                />
              </div>
              
              <Button variant="hero" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </div>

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
              <Button variant="cta" size="lg" className="w-full mb-4">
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
              <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90">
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