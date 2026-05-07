import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    product: "",
    message: ""
  });
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Length validation (mirrors maxLength on inputs)
    const limits = { firstName: 100, lastName: 100, email: 254, company: 150, message: 2000 } as const;
    for (const [k, max] of Object.entries(limits)) {
      if ((formData[k as keyof typeof formData] || "").length > max) {
        toast({
          title: "Input too long",
          description: `${k} must be ${max} characters or fewer.`,
          variant: "destructive",
        });
        return;
      }
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://hook.eu2.make.com/d2817dbpjm6c6mnuj8wfoyay3r0lqvvc', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          product: formData.product,
          message: formData.message.trim(),
          timestamp: new Date().toISOString(),
          type: 'contact_form'
        })
      });

      if (response.ok) {
        toast({
          title: "Message sent!",
          description: "Thank you for your message. We'll get back to you within 24 hours.",
        });

        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          company: "",
          product: "",
          message: ""
        });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      toast({
        title: "Error sending message",
        description: "Please try again or contact us directly at aisolutions963@gmail.com",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gradient-card border border-border/50 rounded-2xl p-8 glass-effect">
      <div className="flex items-center mb-6">
        <MessageCircle className="w-8 h-8 text-primary mr-3" />
        <h3 className="text-2xl font-bold">Get in Touch</h3>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">First Name</label>
            <Input 
              name="firstName"
              placeholder="John" 
              value={formData.firstName}
              onChange={handleChange}
              maxLength={100}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Last Name</label>
            <Input 
              name="lastName"
              placeholder="Doe" 
              value={formData.lastName}
              onChange={handleChange}
              maxLength={100}
              required
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <Input 
            name="email"
            type="email" 
            placeholder="john@company.com" 
            value={formData.email}
            onChange={handleChange}
            maxLength={254}
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Company</label>
          <Input 
            name="company"
            placeholder="Your Company Name" 
            value={formData.company}
            onChange={handleChange}
            maxLength={150}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Product Interest</label>
          <Select value={formData.product} onValueChange={(value) => setFormData({...formData, product: value})}>
            <SelectTrigger>
              <SelectValue placeholder="Select a product or service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="consultation">Book a Consultation</SelectItem>
              <SelectItem value="quick-start">AI chat bot integration - $299</SelectItem>
              <SelectItem value="business-growth">Leads generation automation - $399</SelectItem>
              <SelectItem value="business-growth">Data syncing solutions - $299</SelectItem>
              <SelectItem value="business-growth">Email follow-up automation - $249</SelectItem>
              <SelectItem value="business-growth">Business Growth Suite - $1,497</SelectItem>
              <SelectItem value="enterprise">Enterprise Domination - $4,997</SelectItem>
              <SelectItem value="custom">Custom Solution</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Message</label>
          <Textarea 
            name="message"
            placeholder="Tell us about your automation needs..." 
            className="min-h-[120px]"
            value={formData.message}
            onChange={handleChange}
            maxLength={2000}
            required
          />
        </div>
        
        <Button 
          type="submit"
          variant="hero" 
          size="lg" 
          className="w-full" 
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;
