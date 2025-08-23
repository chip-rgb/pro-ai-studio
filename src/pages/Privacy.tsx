import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Mail } from "lucide-react";

const Privacy = () => {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      <div className="pt-32 pb-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-gradient-card border border-border/50 rounded-2xl p-8 md:p-12 glass-effect">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Privacy <span className="gradient-text">Policy</span>
            </h1>
            <p className="text-muted-foreground mb-8">
              Last updated: <strong>11 August 2025</strong>
            </p>

            <div className="bg-primary/10 border border-primary/20 rounded-xl p-6 mb-8">
              <h3 className="text-lg font-semibold mb-3 text-primary">Quick Summary</h3>
              <p className="text-sm leading-relaxed">
                AiSolutions ("we", "us") helps small and medium businesses with automation integrations and implementation. 
                We collect only the data needed to operate our website and deliver services (for example: contact details, 
                encrypted API keys for integrations, and project data). We protect your data with appropriate security measures, 
                keep it only as long as needed, and respect your rights under the GDPR. For anything else, email us at{" "}
                <a href="mailto:aisolutions963@gmail.com" className="text-primary hover:underline">
                  aisolutions963@gmail.com
                </a>.
              </p>
            </div>

            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">1. Data Controller & Contact</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  AiSolutions ("we", "us", "our") acts as the <strong>Data Controller</strong> for visitors to this website 
                  and as a <strong>Data Processor</strong> when processing data on behalf of clients in connection with automation services.
                </p>
                <div className="flex items-center space-x-2 text-primary">
                  <Mail className="w-4 h-4" />
                  <span className="font-medium">Contact:</span>
                  <a href="mailto:aisolutions963@gmail.com" className="hover:underline">
                    aisolutions963@gmail.com
                  </a>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">2. Data We Collect</h2>
                
                <h3 className="text-lg font-semibold mb-3">From website visitors</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                  <li>IP address and browser/technical information (for analytics and security).</li>
                  <li>Cookies and similar tracking technologies (see Cookies section).</li>
                  <li>Information you submit voluntarily via contact forms (name, business email, message).</li>
                </ul>

                <h3 className="text-lg font-semibold mb-3">From clients (when delivering services)</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Business contact information (company name, business email, phone number).</li>
                  <li>API keys, access tokens and platform credentials required to implement integrations (we encrypt and store these securely while needed).</li>
                  <li>Operational data required by the automation (e.g., orders, customer records, product metadata) — processed only as agreed in your contract.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">3. Legal Basis for Processing (GDPR Art. 6)</h2>
                <p className="text-muted-foreground mb-4">We rely on the following legal bases under the GDPR:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li><strong>Contractual necessity</strong> — to deliver the services you have requested or that are required by a contract with us.</li>
                  <li><strong>Consent</strong> — when you opt in to marketing communications or non-essential cookies.</li>
                  <li><strong>Legitimate interests</strong> — for improving our services, ensuring security, preventing fraud, and running our business (we balance these interests against your privacy rights).</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">4. Your Rights (Under GDPR)</h2>
                <p className="text-muted-foreground mb-4">You have the following rights in relation to your personal data:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                  <li><strong>Access</strong> — request a copy of personal data we hold about you (Art. 15).</li>
                  <li><strong>Rectification</strong> — correct inaccurate or incomplete data (Art. 16).</li>
                  <li><strong>Erasure</strong> — request deletion where there is no legitimate reason for us to retain it (Art. 17).</li>
                  <li><strong>Restriction</strong> — ask that processing be limited while disputes are resolved (Art. 18).</li>
                  <li><strong>Data portability</strong> — receive your personal data in a structured, commonly used format (Art. 20).</li>
                  <li><strong>Withdraw consent</strong> — if processing is based on your consent, you may withdraw it at any time.</li>
                </ul>
                <p className="text-muted-foreground">
                  To exercise any right, contact us at:{" "}
                  <a href="mailto:aisolutions963@gmail.com" className="text-primary hover:underline">
                    aisolutions963@gmail.com
                  </a>. We will respond within the timeframes required by applicable law.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">5. Cookies & Tracking</h2>
                <p className="text-muted-foreground mb-4">
                  We use cookies to provide a better browsing experience and to analyze site usage. Below are the primary cookies used on this site. 
                  You can manage your cookie preferences via your browser or our cookie settings.
                </p>
                
                <div className="overflow-x-auto">
                  <table className="w-full border border-border rounded-lg">
                    <thead>
                      <tr className="bg-muted">
                        <th className="text-left p-3 border-b border-border font-semibold">Cookie</th>
                        <th className="text-left p-3 border-b border-border font-semibold">Purpose</th>
                        <th className="text-left p-3 border-b border-border font-semibold">Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="p-3 border-b border-border">_ga</td>
                        <td className="p-3 border-b border-border">Google Analytics tracking</td>
                        <td className="p-3 border-b border-border">2 years</td>
                      </tr>
                      <tr>
                        <td className="p-3">cookie_consent</td>
                        <td className="p-3">Tracks your cookie preferences</td>
                        <td className="p-3">1 year</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">6. Data Transfers & Storage</h2>
                <p className="text-muted-foreground mb-4">
                  We primarily store data on secure EU-based servers. When we use third-party providers (for example AWS, GCP, or other vendors) 
                  that process data outside the EU/EEA, we ensure appropriate safeguards such as Standard Contractual Clauses (SCCs) or other mechanisms required under applicable law.
                </p>
                <p className="text-muted-foreground">
                  Sensitive credentials (like API keys) are encrypted in transit and at rest. Only authorized personnel or systems with a business need have access to them.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">7. Data Retention</h2>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Visitor analytics data: retained up to 26 months.</li>
                  <li>Contact form messages: retained for the period necessary to respond and for record-keeping, typically up to 24 months unless otherwise required.</li>
                  <li>Client project data: retained for the duration of the contract and for legal retention periods after the contract ends unless you request earlier deletion.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">8. Third-Party Services</h2>
                <p className="text-muted-foreground">
                  We use third-party services to deliver and improve our offerings (for example: Google Analytics, Airtable, Make.com, Shopify, WooCommerce). 
                  These providers are independent controllers or processors with their own privacy practices. We recommend reviewing their privacy policies in addition to this one.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">9. Security Measures</h2>
                <p className="text-muted-foreground">
                  We use reasonable technical and organizational measures to protect personal data against unauthorized access, loss, or alteration — 
                  including encryption, secure credential handling, access controls, and regular audits. However, no system is completely secure; 
                  if a breach occurs, we will notify affected parties and authorities as required by law.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">10. Changes to This Policy</h2>
                <p className="text-muted-foreground">
                  We may update this Privacy Policy from time to time. When we do, we will post the new policy on this page and update the "Last updated" date. 
                  Where required by law or for significant changes, we will also notify clients and users by email.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4 text-primary">11. Contact & Supervisory Authority</h2>
                <p className="text-muted-foreground mb-4">
                  If you have questions, requests, or complaints about our privacy practices, contact us at{" "}
                  <a href="mailto:aisolutions963@gmail.com" className="text-primary hover:underline">
                    aisolutions963@gmail.com
                  </a>.
                </p>
                <p className="text-muted-foreground">
                  If you are not satisfied with our response, you have the right to lodge a complaint with a supervisory authority in the EU member state 
                  where you live, work, or where an alleged infringement took place.
                </p>
              </section>
            </div>

            <div className="mt-12 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground">
                This policy is intended to describe how AiSolutions handles personal data related to its website and services. 
                Replace placeholders (address, additional cookies, third-party tools) with the exact information for your business before publishing.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default Privacy;