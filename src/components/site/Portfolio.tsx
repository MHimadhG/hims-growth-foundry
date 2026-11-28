import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "./data";
import { Reveal, SectionHeading } from "./Reveal";

export function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Portfolio" title={<>Selected <span className="text-gradient">work</span></>} desc="Concept projects that show how we approach different industries. Your project could be next." />
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <article className="group h-full overflow-hidden rounded-3xl border border-border bg-card/60 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40">
                <Mockup kind={p.tag} hue={p.hue} />
                <div className="p-7">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-primary">{p.tag}</span>
                    <span className="text-xs text-muted-foreground">{p.metric}</span>
                  </div>
                  <h3 className="mt-5 flex items-center justify-between font-display text-2xl font-semibold">
                    {p.title}
                    <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.stack.map((s) => <li key={s} className="rounded-md bg-secondary px-2.5 py-1 text-xs text-muted-foreground">{s}</li>)}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Mockup({ kind, hue }: { kind: string; hue: string }) {
  const tint = `oklch(0.6 0.2 ${hue})`;
  return (
    <div className="relative aspect-[16/11] overflow-hidden border-b border-border" style={{ background: `radial-gradient(120% 90% at 20% 0%, color-mix(in oklab, ${tint} 45%, transparent), transparent 60%), var(--secondary)` }} aria-hidden="true">
      <div className="absolute inset-x-6 top-6 bottom-0 rounded-t-xl border border-border bg-background/85 p-3 shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
        <div className="mb-3 flex gap-1.5"><span className="size-2 rounded-full bg-muted-foreground/40" /><span className="size-2 rounded-full bg-muted-foreground/40" /><span className="size-2 rounded-full bg-muted-foreground/40" /></div>
        {kind === "E-commerce" && (
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="space-y-1.5">
                <div className="aspect-square rounded-md" style={{ background: `color-mix(in oklab, ${tint} ${20 + i * 8}%, var(--secondary))` }} />
                <div className="h-1.5 w-3/4 rounded-full bg-secondary" />
              </div>
            ))}
          </div>
        )}
        {kind === "Restaurant" && (
          <div className="space-y-2.5">
            <div className="h-20 rounded-lg" style={{ background: `linear-gradient(135deg, ${tint}, var(--secondary))` }} />
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center justify-between"><div className="h-2 w-1/2 rounded-full bg-secondary" /><div className="h-2 w-10 rounded-full" style={{ background: tint }} /></div>
            ))}
          </div>
        )}
        {kind === "Corporate" && (
          <div className="space-y-3">
            <div className="h-3 w-2/3 rounded-full bg-secondary" />
            <div className="h-3 w-1/2 rounded-full bg-secondary" />
            <div className="grid grid-cols-3 gap-2 pt-1">
              {[60, 85, 45].map((h, i) => (
                <div key={i} className="flex h-20 items-end rounded-md border border-border p-1.5"><div className="w-full rounded-sm" style={{ height: `${h}%`, background: tint }} /></div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
