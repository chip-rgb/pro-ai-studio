import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { LEAD_WEBHOOK_URL } from "@/lib/booking";
import { trackEvent } from "@/lib/analytics";
import BookingModal from "@/components/booking-modal";

const PRODUCT_OPTIONS = [
  { value: "consultation", label: "Book a Consultation" },
  { value: "chatbot", label: "AI chat bot integration — $299" },
  { value: "leads", label: "Leads generation automation — $399" },
  { value: "data-sync", label: "Data syncing solutions — $299" },
  { value: "email-followup", label: "Email follow-up automation — $249" },
  { value: "growth-suite", label: "Business Growth Suite — $1,497" },
  { value: "enterprise", label: "Enterprise Domination — $4,997" },
  { value: "custom", label: "Custom Solution" },
] as const;

const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(160),
  company: z.string().trim().min(1, "Add your company").max(120),
  product: z.string().trim().min(1, "Please pick an option"),
  goal: z.string().trim().max(400).optional().or(z.literal("")),
});

type LeadData = z.infer<typeof leadSchema>;
type Errors = Partial<Record<keyof LeadData, string>>;

interface LeadFormProps {
  source?: string;
  id?: string;
}

const LeadForm = ({ source = "form", id = "lead-form" }: LeadFormProps) => {
  const [data, setData] = useState<LeadData>({ name: "", email: "", company: "", product: "", goal: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const { toast } = useToast();

  const validateField = (field: keyof LeadData, value: string) => {
    const result = leadSchema.shape[field].safeParse(value);
    setErrors((prev) => ({ ...prev, [field]: result.success ? undefined : result.error.issues[0].message }));
  };

  const handleChange = (field: keyof LeadData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) validateField(field, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = leadSchema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Errors = {};
      result.error.issues.forEach((i) => {
        const k = i.path[0] as keyof LeadData;
        fieldErrors[k] = i.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      const productLabel =
        PRODUCT_OPTIONS.find((o) => o.value === result.data.product)?.label ?? result.data.product;

      await fetch(LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...result.data,
          product: productLabel,
          productValue: result.data.product,
          source,
          type: "qualified_lead",
          timestamp: new Date().toISOString(),
        }),
      });

      trackEvent("lead_form_submit", { source });
      setSuccess(true);
      setTimeout(() => setBookingOpen(true), 600);
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please try again or email aisolutions963@gmail.com",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <>
        <div id={id} className="bg-card border border-border rounded-2xl p-8 text-center shadow-elegant">
          <CheckCircle2 className="w-14 h-14 text-primary mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">You're in. Let's book the call.</h3>
          <p className="text-muted-foreground mb-6">
            We received your details. Pick a time below to talk through your automation goals.
          </p>
          <Button variant="hero" size="lg" onClick={() => setBookingOpen(true)}>
            Choose a time <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
        <BookingModal
          open={bookingOpen}
          onOpenChange={setBookingOpen}
          prefill={{ name: data.name, email: data.email, notes: data.goal }}
        />
      </>
    );
  }

  return (
    <>
      <form
        id={id}
        onSubmit={handleSubmit}
        className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-elegant space-y-4"
        noValidate
      >
        <div className="space-y-1">
          <h3 className="text-2xl font-bold">Book your free strategy call</h3>
          <p className="text-sm text-muted-foreground">Tell us about your goals — takes 30 seconds.</p>
        </div>

        <div>
          <Input
            placeholder="Your name"
            value={data.name}
            onChange={handleChange("name")}
            onBlur={() => validateField("name", data.name)}
            aria-invalid={!!errors.name}
            maxLength={80}
            autoComplete="name"
          />
          {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
        </div>

        <div>
          <Input
            type="email"
            placeholder="Work email"
            value={data.email}
            onChange={handleChange("email")}
            onBlur={() => validateField("email", data.email)}
            aria-invalid={!!errors.email}
            maxLength={160}
            autoComplete="email"
          />
          {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
        </div>

        <div>
          <Input
            placeholder="Company"
            value={data.company}
            onChange={handleChange("company")}
            onBlur={() => validateField("company", data.company)}
            aria-invalid={!!errors.company}
            maxLength={120}
            autoComplete="organization"
          />
          {errors.company && <p className="text-xs text-destructive mt-1">{errors.company}</p>}
        </div>

        <div>
          <Select
            value={data.product}
            onValueChange={(value) => {
              setData((prev) => ({ ...prev, product: value }));
              if (errors.product) setErrors((prev) => ({ ...prev, product: undefined }));
            }}
          >
            <SelectTrigger aria-invalid={!!errors.product}>
              <SelectValue placeholder="What are you interested in?" />
            </SelectTrigger>
            <SelectContent>
              {PRODUCT_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.product && <p className="text-xs text-destructive mt-1">{errors.product}</p>}
        </div>

        <div>
          <Textarea
            placeholder="Notes (optional) — anything you'd like us to know"
            value={data.goal}
            onChange={handleChange("goal")}
            aria-invalid={!!errors.goal}
            maxLength={400}
            className="min-h-[90px]"
          />
          {errors.goal && <p className="text-xs text-destructive mt-1">{errors.goal}</p>}
        </div>

        <Button type="submit" variant="hero" size="lg" className="w-full" disabled={submitting}>
          {submitting ? "Sending..." : "Book my call"}
          {!submitting && <ArrowRight className="ml-2 w-4 h-4" />}
        </Button>
        <p className="text-xs text-muted-foreground text-center">No spam. We reply within 24 hours.</p>
      </form>
      <BookingModal
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        prefill={{ name: data.name, email: data.email, notes: data.goal }}
      />
    </>
  );
};

export default LeadForm;
