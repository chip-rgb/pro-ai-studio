import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, X, ArrowRight, User } from "lucide-react";
import { LEAD_WEBHOOK_URL, openBooking } from "@/lib/booking";
import { trackEvent } from "@/lib/analytics";

type Goal = "Lead generation" | "Operations / workflows" | "Customer support" | "Other";
type Timeline = "ASAP" | "This month" | "This quarter" | "Just exploring";
type Step = "intro" | "timeline" | "email" | "done" | "human";

interface ChatMessage {
  id: string;
  from: "bot" | "user";
  text: string;
}

const GOALS: Goal[] = ["Lead generation", "Operations / workflows", "Customer support", "Other"];
const TIMELINES: Timeline[] = ["ASAP", "This month", "This quarter", "Just exploring"];

const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("intro");
  const [goal, setGoal] = useState<Goal | null>(null);
  const [timeline, setTimeline] = useState<Timeline | null>(null);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "m0", from: "bot", text: "What are you trying to automate right now?" },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, step]);

  const addMessage = (msg: Omit<ChatMessage, "id">) =>
    setMessages((prev) => [...prev, { ...msg, id: `m${prev.length}` }]);

  const pickGoal = (g: Goal) => {
    setGoal(g);
    addMessage({ from: "user", text: g });
    addMessage({ from: "bot", text: "Got it. How soon do you want this live?" });
    setStep("timeline");
  };

  const pickTimeline = (t: Timeline) => {
    setTimeline(t);
    addMessage({ from: "user", text: t });
    addMessage({
      from: "bot",
      text: "Perfect — drop your email and I'll show you available times for a free strategy call.",
    });
    setStep("email");
  };

  const submitEmail = async () => {
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError("Enter a valid email");
      return;
    }
    setEmailError("");
    addMessage({ from: "user", text: trimmed });

    try {
      await fetch(LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          goal,
          timeline,
          source: "chatbot",
          type: "chatbot_qualified_lead",
          timestamp: new Date().toISOString(),
        }),
      });
    } catch {
      // Non-blocking — still let them book
    }

    trackEvent("chatbot_qualified", { goal: goal ?? "", timeline: timeline ?? "" });
    addMessage({
      from: "bot",
      text: "All set. Tap below to grab a time — your details are pre-filled.",
    });
    setStep("done");
  };

  const handleHuman = () => {
    addMessage({ from: "user", text: "Talk to a human" });
    addMessage({
      from: "bot",
      text: "No problem — book a 15-minute call with our team and we'll take it from there.",
    });
    setStep("human");
  };

  const handleBook = () => {
    trackEvent("booking_click", { source: "chatbot" });
    openBooking({ email: email.trim() || undefined, notes: `Goal: ${goal} • Timeline: ${timeline}` });
  };

  const reset = () => {
    setStep("intro");
    setGoal(null);
    setTimeline(null);
    setEmail("");
    setEmailError("");
    setMessages([{ id: "m0", from: "bot", text: "What are you trying to automate right now?" }]);
  };

  if (!open) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setOpen(true)}
          size="icon"
          className="w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-premium hover:scale-105 transition-transform"
          aria-label="Open chat"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-[calc(100vw-3rem)] max-w-sm">
      <div className="bg-card border border-border rounded-2xl shadow-premium overflow-hidden flex flex-col h-[520px]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-primary text-primary-foreground">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-sm leading-tight">Quick qualify</p>
              <p className="text-xs opacity-80">2 questions → book a call</p>
            </div>
          </div>
          <button onClick={() => setOpen(false)} aria-label="Close chat" className="p-1 hover:opacity-80">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-background/50">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.from === "bot" ? "justify-start" : "justify-end"}`}>
              <div
                className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm ${
                  m.from === "bot"
                    ? "bg-muted text-foreground rounded-bl-sm"
                    : "bg-primary text-primary-foreground rounded-br-sm"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Step controls */}
        <div className="border-t border-border p-3 bg-card">
          {step === "intro" && (
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                {GOALS.map((g) => (
                  <Button key={g} variant="outline" size="sm" className="text-xs h-auto py-2 whitespace-normal" onClick={() => pickGoal(g)}>
                    {g}
                  </Button>
                ))}
              </div>
              <button onClick={handleHuman} className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1 mx-auto pt-1">
                <User className="w-3 h-3" /> Talk to a human
              </button>
            </div>
          )}

          {step === "timeline" && (
            <div className="grid grid-cols-2 gap-2">
              {TIMELINES.map((t) => (
                <Button key={t} variant="outline" size="sm" className="text-xs" onClick={() => pickTimeline(t)}>
                  {t}
                </Button>
              ))}
            </div>
          )}

          {step === "email" && (
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submitEmail()}
                  placeholder="you@company.com"
                  className="flex-1 h-9 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  autoFocus
                />
                <Button size="sm" onClick={submitEmail}>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
              {emailError && <p className="text-xs text-destructive">{emailError}</p>}
            </div>
          )}

          {(step === "done" || step === "human") && (
            <div className="space-y-2">
              <Button variant="hero" size="sm" className="w-full" onClick={handleBook}>
                Book my call <ArrowRight className="ml-1 w-4 h-4" />
              </Button>
              <button onClick={reset} className="text-xs text-muted-foreground hover:text-primary mx-auto block">
                Start over
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatWidget;
