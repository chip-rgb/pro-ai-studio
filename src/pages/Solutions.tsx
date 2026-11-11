import { Button } from "@/components/ui/button";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import ContactForm from "@/components/contact-form";
import ChatWidget from "@/components/chat-widget";
import automationDashboard from "@/assets/automation-dashboard.jpg";
import chatbotMockup from "@/assets/chatbot-mockup.jpg";
import emailAutomation from "@/assets/email-automation.jpg";
import dataSyncDashboard from "@/assets/data-sync-dashboard.jpg";
import {
  LayoutDashboard,
  Workflow,
  Plug,
  Blocks,
  ArrowRight,
  Check
} from "lucide-react";

const solutions = [
  {
    title: "Operational Visibility",
    description: "Bring orders, projects, updates and responsibilities into a clearer operational view. Help your team understand what is happening, what is delayed and what needs attention.",
    image: automationDashboard,
    icon: LayoutDashboard,
    examples: ["Order and project tracking", "Shared status dashboards", "Clear responsibilities and updates"]
  },
  {
    title: "Workflow Improvement & Automation",
    description: "Understand how work moves between people and departments, improve the process and automate repetitive steps where it makes sense.",
    image: emailAutomation,
    icon: Workflow,
    examples: ["Reduce repetitive admin", "Improve handoffs between teams", "Make recurring processes more consistent"]
  },
  {
    title: "Systems Integration",
    description: "Connect the tools your business already uses so information is easier to share, maintain and act on.",
    image: dataSyncDashboard,
    icon: Plug,
    examples: ["Connect existing business tools", "Reduce duplicate data entry", "Keep important information aligned"]
  },
  {
    title: "Custom Operational Systems",
    description: "When off-the-shelf tools do not fit the way your business works, design a practical system around your actual requirements.",
    image: chatbotMockup,
    icon: Blocks,
    examples: ["Custom internal applications", "Role-based operational dashboards", "Solutions shaped around your workflow"]
  }
];

const Solutions = () => {
  const bookCall = () => {
    window.open("https://cal.com/aisolutions-6wtyi7", "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-16 px-6">
        <div className="container mx-auto text-center max-w-4xl">
          <p className="text-sm font-semibold tracking-[0.18em] uppercase text-primary mb-4">
            AISolutions
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Solutions built around <span className="gradient-text">how your business works.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            From improving a single workflow to connecting wider operations, we design practical systems around your team's real processes and requirements.
          </p>
          <Button variant="hero" size="lg" onClick={bookCall}>
            Discuss Your Operations
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      <section className="py-12 md:py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What we <span className="gradient-text">can improve</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Every business is different. These are the areas we work across—not fixed packages or one-size-fits-all products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {solutions.map((solution) => (
              <article
                key={solution.title}
                className="bg-gradient-card border border-border/50 rounded-2xl overflow-hidden glass-effect hover-lift"
              >
                <div className="h-48 md:h-56 bg-muted overflow-hidden">
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 md:p-7">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <solution.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold">{solution.title}</h3>
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-5">
                    {solution.description}
                  </p>
                  <ul className="space-y-2">
                    {solution.examples.map((example) => (
                      <li key={example} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="pt-2">
              <p className="text-sm font-semibold tracking-[0.16em] uppercase text-primary mb-3">
                Start with the problem
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-5">
                The right solution starts with <span className="gradient-text">understanding the work.</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We first learn how your current processes work, where information gets stuck and what your team needs. Then we define a suitable approach, scope the work and agree on the next steps before implementation.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "No assumption that every problem needs AI",
                  "A solution shaped around your existing workflow",
                  "Clear scope before development begins"
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="hero" size="lg" onClick={bookCall}>
                Book a Call
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
      <ChatWidget />
    </main>
  );
};

export default Solutions;
