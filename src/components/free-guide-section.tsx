import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const FreeGuideSection = () => {
  const [isDownloading, setIsDownloading] = useState(false);
  const { toast } = useToast();
  
  const benefits = [
    "Identify hidden inefficiencies costing you thousands",
    "Step-by-step process optimization framework", 
    "Real case studies with measurable results",
    "ROI calculator to estimate your savings potential",
    "Actionable automation opportunities checklist"
  ];

  return (
    <section className="py-24 px-6 bg-gradient-card">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Find the leaks costing you <span className="gradient-text">thousands</span> with our free guide
          </h2>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            Download our comprehensive PDF guide to spot hidden inefficiencies in your business 
            and discover automation opportunities that could save you $18,500+ annually.
          </p>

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
              
              <div className="text-center">
                <div className="w-40 h-52 bg-gradient-primary rounded-lg mx-auto mb-6 flex items-center justify-center animate-glow">
                  <div className="text-white font-bold text-lg">
                    FREE<br/>GUIDE<br/>PDF
                  </div>
                </div>
                
                <div className="text-sm text-muted-foreground mb-4">
                  47-page comprehensive guide
                </div>
                
                <Button 
                  variant="hero" 
                  size="xl" 
                  className="w-full"
                  disabled={isDownloading}
                  onClick={async () => {
                    setIsDownloading(true);
                    try {
                      const response = await fetch('https://hook.eu2.make.com/a5drq12s43m98moybfy7bs6ig8kavgpm', {
                        method: 'POST',
                        headers: {
                          'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                          timestamp: new Date().toISOString(),
                          action: 'download_guide',
                          source: 'website'
                        })
                      });

                      if (response.ok) {
                        // Check if the response contains a file or download link
                        const contentType = response.headers.get('content-type');
                        
                        if (contentType && contentType.includes('application/pdf')) {
                          // Direct PDF download
                          const blob = await response.blob();
                          const url = window.URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = 'AiSolutions-Business-Automation-Guide.pdf';
                          document.body.appendChild(a);
                          a.click();
                          window.URL.revokeObjectURL(url);
                          document.body.removeChild(a);
                          
                          toast({
                            title: "Download started!",
                            description: "Your free guide is downloading now.",
                          });
                        } else {
                          // Webhook processed, show success message
                          toast({
                            title: "Guide requested!",
                            description: "Check your email - we'll send you the download link within a few minutes.",
                          });
                        }
                      } else {
                        throw new Error('Failed to process request');
                      }
                    } catch (error) {
                      console.log('Download failed:', error);
                      toast({
                        title: "Download temporarily unavailable",
                        description: "Please contact us at aisolutions963@gmail.com to get your free guide.",
                        variant: "destructive",
                      });
                    } finally {
                      setIsDownloading(false);
                    }
                  }}
                >
                  <Download className="mr-2" />
                  {isDownloading ? "Processing..." : "Download the Free Guide"}
                </Button>
                
                <div className="text-xs text-muted-foreground mt-3">
                  No spam, unsubscribe anytime
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-muted-foreground">
              Join 1,200+ business owners who have already downloaded this guide
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeGuideSection;