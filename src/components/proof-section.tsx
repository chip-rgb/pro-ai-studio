import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    quote: "Cut our response time by ~70%. Our team finally gets to focus on closing deals instead of replying to FAQs.",
    name: "Operations Lead",
    role: "B2B SaaS company",
  },
  {
    quote: "The lead qualifier paid for itself in the first month. Bookings went up roughly 3x without adding headcount.",
    name: "Founder",
    role: "Marketing agency",
  },
  {
    quote: "What I love is they actually understood our workflow first, then built around it — not the other way around.",
    name: "COO",
    role: "Service business",
  },
];

const ProofSection = () => {
  return (
    <section className="py-14 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Real <span className="gradient-text">results</span>
          </h2>
          <p className="text-lg text-muted-foreground">What clients say after launching with us.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-card border border-border rounded-2xl p-6 flex flex-col">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, k) => (
                  <Star key={k} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-4 flex-1">"{t.quote}"</p>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto text-center">
          <div>
            <p className="text-3xl md:text-4xl font-bold gradient-text">~70%</p>
            <p className="text-xs text-muted-foreground mt-1">Faster responses</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold gradient-text">~40%</p>
            <p className="text-xs text-muted-foreground mt-1">Cost savings</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold gradient-text">2–4 wks</p>
            <p className="text-xs text-muted-foreground mt-1">Time to launch</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProofSection;
