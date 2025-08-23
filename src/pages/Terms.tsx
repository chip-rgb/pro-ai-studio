import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Mail } from "lucide-react";

const Terms = () => {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      <div className="pt-32 pb-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-gradient-card border border-border/50 rounded-2xl p-8 md:p-12 glass-effect">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Terms of <span className="gradient-text">Use</span>
            </h1>
            <p className="text-muted-foreground mb-8">
              <em>Last Updated: June 2024</em>
            </p>

            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using AiSolutions ("Service"), you agree to be bound by these Terms of Use and our Privacy Policy. 
                  If you disagree, please discontinue use immediately.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">2. Service Description</h2>
                <p className="text-muted-foreground mb-4">AiSolutions provides AI-powered automation services for e-commerce businesses, including but not limited to:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Workflow automation development</li>
                  <li>Process optimization consulting</li>
                  <li>Custom integration solutions</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">3. User Responsibilities</h2>
                <p className="text-muted-foreground mb-4">You agree to:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Provide accurate information during onboarding</li>
                  <li>Maintain security of your account credentials</li>
                  <li>Comply with all applicable laws and regulations</li>
                  <li>Not reverse-engineer or misuse our services</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">4. Intellectual Property</h2>
                <p className="text-muted-foreground">
                  All content, software, and materials provided through our Service are owned by or licensed to AiSolutions and protected by intellectual property laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">5. Payments and Refunds</h2>
                <p className="text-muted-foreground mb-4">Service fees are outlined during onboarding. We offer:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Custom quotes based on project scope</li>
                  <li>Monthly maintenance plans</li>
                  <li>30-day money-back guarantee for unsatisfied clients</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">6. Termination</h2>
                <p className="text-muted-foreground mb-4">Either party may terminate service with 30 days written notice. Upon termination:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>All outstanding fees become immediately due</li>
                  <li>We will return or destroy your confidential information</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">7. Limitation of Liability</h2>
                <p className="text-muted-foreground mb-4">AiSolutions shall not be liable for:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                  <li>Indirect, incidental, or consequential damages</li>
                  <li>Loss of profits or data</li>
                  <li>Downtime resulting from third-party services</li>
                </ul>
                <p className="text-muted-foreground">
                  Maximum liability is limited to fees paid in the preceding 12 months.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">8. Governing Law</h2>
                <p className="text-muted-foreground">
                  These Terms shall be governed by the laws of [Your Country/State]. Any disputes shall be resolved in the courts of [Your Jurisdiction].
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">9. Changes to Terms</h2>
                <p className="text-muted-foreground">
                  We reserve the right to modify these Terms at any time. Continued use after changes constitutes acceptance.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">10. Contact Information</h2>
                <p className="text-muted-foreground mb-4">For questions about these Terms:</p>
                <div className="flex items-center space-x-2 text-primary">
                  <Mail className="w-4 h-4" />
                  <span className="font-medium">Email:</span>
                  <a href="mailto:aisolutions963@gmail.com" className="hover:underline">
                    aisolutions963@gmail.com
                  </a>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default Terms;