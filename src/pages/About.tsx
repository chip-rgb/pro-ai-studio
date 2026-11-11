import { useState } from "react";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import ChatWidget from "@/components/chat-widget";
import BookingModal from "@/components/booking-modal";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Workflow,
  Search,
  ClipboardList,
  Settings,
  RefreshCw,
  Users,
  Target,
  Lightbulb,
  Network,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const PRINCIPLES = [
  {
    icon: Target,
    title: "Practical over fashionable",
    desc: "We focus on the operational problem first. Technology is useful only when it makes work clearer, simpler or more reliable.",
  },
  {
    icon: Users,
    title: "Designed for the people doing the work",
    desc: "A system has to make sense to the team using it. We consider real roles, routines and constraints—not just the ideal process.",
  },
  {
    icon: Lightbulb,
    title: "Understand before building",
    desc: "We take time to understand how work moves today, where it gets stuck and what a better way of working should look like.",
  },
];

const STEPS = [
  {
    icon: Search,
    number: "01",
    title: "Understand",
    desc: "Learn how the business operates, who is involved and how information moves between people and tools.",
  },
  {
    icon: Workflow,
    number: "02",
    title: "Analyse",
    desc: "Identify bottlenecks, duplicated effort, unclear responsibilities and gaps in operational visibility.",
  },
  {
    icon: ClipboardList,
    number: "03",
    title: "Design",
    desc: "Define a practical solution around the actual requirements, existing tools and people involved.",
  },
  {
    icon: Settings,
    number: "04",
    title: "Implement",
    desc: "Build or configure the system, connect relevant tools and test it against real workflows.",
  },
  {
    icon: RefreshCw,
    number: "05",
    title: "Improve",
    desc: "Review how the solution works in practice and refine it as the business and its needs evolve.",
  },
];

const About = () => {
  const [bookingOpen, setBookingOpen] = useState(false);

  const openBooking = () => {
    trackEvent("booking_click", { source: "about" });
    setBookingOpen(true);
  };

  return (
    <main className="min-h-screen">
      <Navigation onBook={openBooking} />

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-20 pt-28 md:pb-28">
        <div className="pointer-events-none absolute inset-0 bg-gradient-glow opacity-30" />
        <div className="container relative mx-auto">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div className="max-w-2xl space-y-7 animate-fade-in">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
                <Network className="h-4 w-4" />
                About AISolutions
              </div>

              <h1 className="text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl xl:text-6xl">
                Better operations start with{" "}
                <span className="gradient-text">understanding how work actually happens.</span>
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                We help businesses improve workflows, connect disconnected operations and build
                practical systems around the way their teams work.
              </p>

              <Button variant="hero" size="lg" onClick={openBooking}>
                Book a Call <ArrowRight className="ml-1 h-5 w-5" />
              </Button>
            </div>

            {/* Operational workflow visual */}
            <div className="relative mx-auto w-full max-w-xl animate-scale-in">
              <div className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl" />
              <div className="relative space-y-4 rounded-3xl border border-border bg-card/90 p-5 shadow-premium backdrop-blur sm:p-7">
                <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      The bigger picture
                    </p>
                    <p className="mt-1 text-lg font-bold">One connected operation</p>
                  </div>
                  <div className="rounded-xl bg-primary/10 p-3 text-primary">
                    <Workflow className="h-6 w-6" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-border bg-background p-4">
                    <Users className="mb-3 h-5 w-5 text-primary" />
                    <p className="font-semibold">People</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Clear roles and handovers
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border bg-background p-4">
                    <Workflow className="mb-3 h-5 w-5 text-primary" />
                    <p className="font-semibold">Processes</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Work that moves with clarity
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border bg-background p-4">
                    <Network className="mb-3 h-5 w-5 text-primary" />
                    <p className="font-semibold">Information</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Updates in the right place
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border bg-background p-4">
                    <Settings className="mb-3 h-5 w-5 text-primary" />
                    <p className="font-semibold">Systems</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Tools that support the work
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-primary/10 p-4">
                  <div className="rounded-xl bg-primary p-2 text-primary-foreground">
                    <Target className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">A clearer way to operate</p>
                    <p className="text-xs text-muted-foreground">
                      Designed around the business—not the other way around
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why we exist */}
      <section className="bg-muted/30 px-6 py-20 md:py-24">
        <div className="container mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Why AISolutions exists
            </p>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              Growth shouldn't mean more operational friction.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              As a business grows, its work becomes more interconnected. More people, more orders,
              more handovers and more information to keep track of.
            </p>
            <p>
              But the processes and tools behind that work do not always grow with it. Updates end
              up scattered across messages and spreadsheets. Teams lose visibility. Small delays
              become recurring problems.
            </p>
            <p className="font-medium text-foreground">
              AISolutions exists to help make those operations clearer, more connected and easier
              to manage.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="px-6 py-20 md:py-24">
        <div className="container mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              What guides us
            </p>
            <h2 className="text-3xl font-bold md:text-4xl">
              Understand before <span className="gradient-text">automating.</span>
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              The right solution starts with the reality of the business—not with a technology
              looking for a problem.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {PRINCIPLES.map((principle) => (
              <article
                key={principle.title}
                className="rounded-2xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <principle.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-lg font-bold">{principle.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{principle.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-muted/30 px-6 py-20 md:py-24">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Our approach
            </p>
            <h2 className="text-3xl font-bold md:text-4xl">
              From operational problem to <span className="gradient-text">practical solution.</span>
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We follow a structured process so that what gets built is grounded in how your
              business actually works.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-border bg-card p-5"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm font-bold tracking-widest text-primary">
                    {step.number}
                  </span>
                  <step.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-bold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 md:py-24">
        <div className="container mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Start with a conversation
          </p>
          <h2 className="text-3xl font-bold md:text-4xl">
            Let's understand what's making your operations harder than they need to be.
          </h2>
          <p className="mx-auto mb-7 mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Tell us how work currently happens in your business, where things get stuck and what
            you would like to improve.
          </p>
          <Button variant="hero" size="xl" onClick={openBooking}>
            Book a Call <ArrowRight className="ml-1 h-5 w-5" />
          </Button>
        </div>
      </section>

      <Footer />
      <ChatWidget />
      <BookingModal open={bookingOpen} onOpenChange={setBookingOpen} />
    </main>
  );
};

export default About;
