import { Quote } from "lucide-react";
import { TESTIMONIALS } from "./data";
import { Reveal, SectionHeading } from "./Reveal";

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Testimonials" title={<>What working with us <span className="text-gradient">feels like</span></>} desc="Sample testimonials for illustration only — replace with real client feedback." />
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-card/60 p-7 transition-colors hover:border-primary/40">
                <Quote className="size-7 text-primary" />
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-border pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-brand font-display font-semibold text-primary-foreground">{t.name.slice(-1)}</span>
                  <span>
                    <span className="block text-sm font-semibold">{t.name}</span>
                    <span className="block text-xs text-muted-foreground">{t.role} · Sample</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
