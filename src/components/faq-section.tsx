import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FaqSection = () => {
  const faqs = [
    {
      q: "What kind of businesses do you work with?",
      a: "We work with small and mid-sized businesses across industries — from service providers and e-commerce to healthcare and professional firms. If you have repeatable workflows or client-facing processes, we can help."
    },
    {
      q: "How long does it take to get a system live?",
      a: "Depending on the package, most systems go live in 10–45 days. We handle everything from design to deployment so you can focus on running your business."
    },
    {
      q: "Do I need technical knowledge to use the system?",
      a: "Not at all. Our systems are designed for non-technical teams. We provide training, documentation, and ongoing support to make sure everything runs smoothly."
    },
    {
      q: "Will the AI chatbot sound robotic?",
      a: "No — we train each assistant on your real business data and communication style, so conversations feel natural and on-brand."
    },
    {
      q: "Can the system connect to tools I already use?",
      a: "Yes. We integrate with CRMs, databases, email platforms, scheduling tools, and more. If it has an API, we can connect it."
    },
    {
      q: "What happens when the AI can't answer a question?",
      a: "It seamlessly hands off to a human team member with full conversation context — so nothing gets lost and the client experience stays smooth."
    },
    {
      q: "Is my data safe?",
      a: "Absolutely. We follow industry-standard security practices and never share your data. All integrations are encrypted and access-controlled."
    },
    {
      q: "What if I'm not sure which package I need?",
      a: "Book a free 15-minute call and we'll recommend the right setup based on your workflows, team size, and goals — no pressure."
    }
  ];

  return (
    <section id="faq" className="py-16 px-6">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Common <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know before getting started.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="bg-card border border-border/50 rounded-xl px-6 glass-effect"
            >
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FaqSection;
