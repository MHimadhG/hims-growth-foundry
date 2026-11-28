import { useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowRight, CheckCircle2, Mail, MapPin, MessageCircle } from "lucide-react";
import { BUDGETS, CONTACT, PROJECT_TYPES, whatsappLink } from "./data";
import { Reveal, SectionHeading } from "./Reveal";
import { cn } from "@/lib/utils";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  business: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("Enter a valid email address").max(255),
  whatsapp: z.string().trim().regex(/^\+?[0-9\s-]{9,16}$/, "Enter a valid WhatsApp number, e.g. +94 77 123 4567"),
  projectType: z.string({ error: "Choose a project type" }).min(1, "Choose a project type"),
  budget: z.string({ error: "Choose a budget range" }).min(1, "Choose a budget range"),
  description: z.string().trim().min(20, "Tell us a bit more (at least 20 characters)").max(1500, "Keep it under 1500 characters"),
});
type Errors = Partial<Record<keyof z.infer<typeof contactSchema>, string>>;

const field = "w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-hidden focus:ring-3 focus:ring-primary/20";

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const res = contactSchema.safeParse(data);
    if (!res.success) {
      const errs: Errors = {};
      for (const issue of res.error.issues) {
        const k = issue.path[0] as keyof Errors;
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      toast.error("Please check the highlighted fields.");
      return;
    }
    setErrors({});
    setSending(true);
    // Placeholder: connect to email or a database to receive enquiries.
    await new Promise((r) => setTimeout(r, 900));
    setSending(false);
    setSent(true);
    form.reset();
    toast.success("Thanks! We'll get back to you within one business day.");
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary-glow/15 blur-[140px]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading center={false} eyebrow="Contact" title={<>Let's build something <span className="text-gradient">remarkable</span></>} desc="Tell us about your project and get a free quote — all prices are negotiable. Prefer chatting? Message us on WhatsApp." />
          <Reveal delay={120} className="mt-10 space-y-4">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-5 transition-colors hover:border-success/50">
              <span className="grid size-11 place-items-center rounded-xl bg-success/15 text-success"><MessageCircle className="size-5" /></span>
              <span><span className="block font-medium">Chat on WhatsApp</span><span className="block text-sm text-muted-foreground">{CONTACT.phoneDisplay}</span></span>
            </a>
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-5 transition-colors hover:border-primary/50">
              <span className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary"><Mail className="size-5" /></span>
              <span><span className="block font-medium">Email us</span><span className="block text-sm text-muted-foreground">{CONTACT.email}</span></span>
            </a>
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-5">
              <span className="grid size-11 place-items-center rounded-xl bg-accent/15 text-accent"><MapPin className="size-5" /></span>
              <span><span className="block font-medium">Based in</span><span className="block text-sm text-muted-foreground">{CONTACT.location}</span></span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-border bg-card/70 p-6 shadow-2xl backdrop-blur-xl sm:p-9">
            {sent && (
              <div role="status" className="mb-6 flex items-center gap-3 rounded-xl border border-success/30 bg-success/10 p-4 text-sm">
                <CheckCircle2 className="size-5 shrink-0 text-success" /> Your enquiry has been received. We'll be in touch soon.
              </div>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" name="name" error={errors.name}><input id="name" name="name" autoComplete="name" placeholder="Your full name" className={field} /></Field>
              <Field label="Business name" name="business" optional error={errors.business}><input id="business" name="business" autoComplete="organization" placeholder="Company or brand" className={field} /></Field>
              <Field label="Email" name="email" error={errors.email}><input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" className={field} /></Field>
              <Field label="WhatsApp number" name="whatsapp" error={errors.whatsapp}><input id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" placeholder="+94 77 123 4567" className={field} /></Field>
              <Field label="Project type" name="projectType" error={errors.projectType}>
                <select id="projectType" name="projectType" defaultValue="" className={field}>
                  <option value="" disabled>Select a project type</option>
                  {PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Budget" name="budget" error={errors.budget}>
                <select id="budget" name="budget" defaultValue="" className={field}>
                  <option value="" disabled>Select a budget range</option>
                  {BUDGETS.map((t) => <option key={t}>{t}</option>)}
                </select>
                <p className="text-xs text-muted-foreground">All prices are negotiable.</p>
              </Field>
              <Field label="Project description" name="description" error={errors.description} className="sm:col-span-2">
                <textarea id="description" name="description" rows={5} placeholder="What are you looking to build? Any goals, deadlines or examples you like?" className={cn(field, "resize-none")} />
              </Field>
            </div>
            <button type="submit" disabled={sending} className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-medium text-primary-foreground shadow-glow transition-transform hover:scale-[1.01] disabled:opacity-70">
              {sending ? "Sending…" : "Get My Free Quote"} {!sending && <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />}
            </button>
            <p className="mt-4 text-center text-xs text-muted-foreground">We reply within one business day. No spam, ever.</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, name, error, optional, className, children }: { label: string; name: string; error?: string | undefined; optional?: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-2", className, error && "[&_input]:border-destructive [&_select]:border-destructive [&_textarea]:border-destructive")}>
      <label htmlFor={name} className="text-sm font-medium">
        {label} {optional && <span className="font-normal text-muted-foreground">(optional)</span>}
      </label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
