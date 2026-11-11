import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, CheckCircle, Mail, User, Building } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const FreeGuideSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', company: '' });
  const { toast } = useToast();
  
  const benefits = [
    "Spot the workflow gaps costing you clients",
    "See how smart automation drives retention",
    "Reduce support costs without sacrificing quality",
    "Actionable steps you can implement this week"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email) {
      toast({ title: "Missing Information", description: "Please enter your name and email.", variant: "destructive" });
      return;
    }
    const limits = { name: 100, email: 254, company: 150 } as const;
    for (const [k, max] of Object.entries(limits)) {
      if ((formData[k as keyof typeof formData] || "").length > max) {
        toast({ title: "Input too long", description: `${k} must be ${max} characters or fewer.`, variant: "destructive" });
        return;
      }
    }
    setIsSubmitting(true);
    try {
      const response = await fetch('https://hook.eu2.make.com/a5drq12s43m98moybfy7bs6ig8kavgpm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formData.name.trim(), email: formData.email.trim(), company: formData.company.trim(), timestamp: new Date().toISOString(), action: 'download_guide', source: 'website' })
      });
      if (response.ok) {
        toast({ title: "Guide Sent!", description: "Check your email (and spam folder)." });
        setFormData({ name: '', email: '', company: '' });
      } else { throw new Error('Failed'); }
    } catch {
      toast({ title: "Temporary Issue", description: "Email us at contactus@aisolutions963.com and we'll send it.", variant: "destructive" });
    } finally { setIsSubmitting(false); }
  };

  return (
    <section id="free-guide" className="py-16 px-6 bg-gradient-card">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Stop the Hidden Leaks</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            A free guide to finding and fixing the workflow gaps draining your business.
          </p>
        </div>

        <div className="bg-card border border-border/50 rounded-2xl p-8 md:p-10 glass-effect">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left: cover + benefits */}
            <div className="flex flex-col items-center md:items-start gap-6">
              <div className="w-36 h-48 overflow-hidden rounded-lg shadow-lg animate-glow">
                <img 
                  src="/lovable-uploads/8f255dc7-4b23-4d45-bdfc-3a84bd81158e.png" 
                  alt="Stop the Hidden Leaks - Business Automation Guide"
                  className="w-full h-full object-cover"
                />
              </div>
              <ul className="space-y-3">
                {benefits.map((b, i) => (
                  <li key={i} className="flex items-start text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Right: form */}
            <div className="space-y-4">
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input type="text" name="name" placeholder="Your Name*" value={formData.name} onChange={handleInputChange} maxLength={100} className="pl-10" />
              </div>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input type="email" name="email" placeholder="Email*" value={formData.email} onChange={handleInputChange} maxLength={254} className="pl-10" />
              </div>
              <div className="relative">
                <Building className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input type="text" name="company" placeholder="Company (Optional)" value={formData.company} onChange={handleInputChange} maxLength={150} className="pl-10" />
              </div>
              <Button variant="hero" size="xl" className="w-full" disabled={isSubmitting} onClick={handleSubmit}>
                <Download className="mr-2 w-4 h-4" />
                {isSubmitting ? "Sending..." : "Get the Free Guide"}
              </Button>
              <p className="text-xs text-muted-foreground text-center">🔒 No spam. Unsubscribe anytime.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeGuideSection;
