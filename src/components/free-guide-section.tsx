import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, CheckCircle, Mail, User, Building } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const FreeGuideSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: ''
  });
  const { toast } = useToast();
  
  const benefits = [
    "Identify where you're losing clients to slow responses",
    "Learn how AI chatbots connected to your data retain customers", 
    "Automate follow-ups and client communications",
    "Reduce support costs while improving service quality",
    "Proven methods to increase client retention by up to 40%"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email) {
      toast({
        title: "Missing Information",
        description: "Please enter your name and email to get the guide.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('https://hook.eu2.make.com/a5drq12s43m98moybfy7bs6ig8kavgpm', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          timestamp: new Date().toISOString(),
          action: 'download_guide',
          source: 'website'
        })
      });

      if (response.ok) {
        toast({
          title: "Guide Sent!",
          description: "Check your email - your automation guide is on its way (check spam folder too).",
        });
        setFormData({ name: '', email: '', company: '' });
      } else {
        throw new Error('Failed to process request');
      }
    } catch (error) {
      console.log('Download failed:', error);
      toast({
        title: "Temporary Issue",
        description: "Please email us at aisolutions963@gmail.com and we'll send it manually.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="free-guide" className="py-24 px-6 bg-gradient-card">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Stop the Hidden Leaks</span> in Your Business
          </h2>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            <span className="text-primary font-semibold">Discover the automation gaps costing your business time and money.</span>
          </p>
          <div className="bg-primary/10 border border-primary/20 rounded-xl p-6 mb-12 max-w-3xl mx-auto">
            <p className="text-muted-foreground leading-relaxed">
              This free guide reveals the most common hidden inefficiencies in small businesses and shows you exactly how to fix them with smart automation — so you can retain more clients without burning out your team.
            </p>
          </div>

          <div className="bg-card border border-border/50 rounded-2xl p-8 md:p-12 glass-effect hover-lift mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="text-left">
                <h3 className="text-2xl font-bold mb-6">What's inside:</h3>
                <ul className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-6 h-6 text-primary mr-3 flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="space-y-6">
                <div className="w-40 h-52 mx-auto mb-6 overflow-hidden rounded-lg shadow-lg animate-glow">
                  <img 
                    src="/lovable-uploads/8f255dc7-4b23-4d45-bdfc-3a84bd81158e.png" 
                    alt="Stop the Hidden Leaks - Business Automation Guide Cover"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="text-sm text-muted-foreground mb-4">
                  More clients • Better service • Less burnout
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      type="text"
                      name="name"
                      placeholder="Your Name*"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="pl-10"
                      required
                    />
                  </div>

                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      type="email"
                      name="email"
                      placeholder="Business Email*"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="pl-10"
                      required
                    />
                  </div>

                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      type="text"
                      name="company"
                      placeholder="Company Name (Optional)"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <Button 
                  variant="hero" 
                  size="xl" 
                  className="w-full"
                  disabled={isSubmitting}
                  onClick={handleSubmit}
                >
                  <Download className="mr-2" />
                  {isSubmitting ? "Sending Guide..." : "Send Me The Free Guide"}
                </Button>
                
                <div className="text-xs text-muted-foreground">
                  🔒 No spam ever. Unsubscribe with 1-click anytime.
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-muted-foreground">
              ✅ Trusted by small businesses worldwide • ⭐ Proven automation systems • 💰 Guaranteed ROI
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeGuideSection;
