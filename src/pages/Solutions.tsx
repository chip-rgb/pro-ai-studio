import { Button } from "@/components/ui/button";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import ContactForm from "@/components/contact-form";
import ChatWidget from "@/components/chat-widget";
import {
  Package,
  ListChecks,
  Workflow,
  Bell,
  LayoutDashboard,
  ArrowRight,
  Check
} from "lucide-react";

const capabilities = [
  {
    title: "Materials and purchasing",
    description: "Keep track of material requests, purchase progress, deliveries and shortages.",
    examples: ["What has been requested or ordered", "What has arrived and what is missing", "Which jobs are waiting for materials"],
    icon: Package
  },
  {
    title: "Tasks and responsibilities",
    description: "Give each task a clear owner and make its progress easy for the people involved to check.",
    examples: ["Who is responsible for the next step", "What is completed or still pending", "Tasks that need attention"],
    icon: ListChecks
  },
  {
    title: "Orders and department progress",
    description: "Follow an order from its first requirements through design, procurement, production and delivery.",
    examples: ["Current status of each order or project", "Approvals and changes", "Work waiting on another department"],
    icon: Workflow
  },
  {
    title: "Follow-ups and management overview",
    description: "Bring pending actions into view so managers do not have to chase every update themselves.",
    examples: ["Open questions and outstanding approvals", "Upcoming actions and delays", "A shared overview of active work"],
    icon: Bell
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
            The AISolutions platform
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Keep your orders, materials and <span className="gradient-text">teams on the same page.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            AISolutions builds a tailored platform that helps you follow work across departments. See what is in progress, what is waiting, who is responsible and what needs a follow-up, all in one place.
          </p>
          <Button variant="hero" size="lg" onClick={bookCall}>
            Discuss Your Operation
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      <section className="py-12 md:py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What your team can <span className="gradient-text">track in one place</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              These are common parts of an operation we can bring together. We agree the exact features, access and workflow with you before development begins.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capabilities.map((item) => (
              <article key={item.title} className="bg-card border border-border rounded-2xl p-6 md:p-7 hover-lift">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                </div>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-5">
                  {item.description}
                </p>
                <ul className="space-y-2">
                  {item.examples.map((example) => (
                    <li key={example} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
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
                Built around your business
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-5">
                One clear view, shaped around <span className="gradient-text">how your teams work.</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                This is not a generic software package with a fixed set of screens. We first understand how your orders, materials, tasks and updates move between departments. Then we agree what the platform should track, who needs access and what is included in the project.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "A clear scope before development begins",
                  "Views and features based on each team's responsibilities",
                  "Can work alongside tools you already use where appropriate"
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
