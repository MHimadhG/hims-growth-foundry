import { useRef, type MouseEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES, type Service } from "./data";
import { Reveal, SectionHeading } from "./Reveal";

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Services" title={<>Everything you need to <span className="text-gradient">grow online</span></>} desc="From your first website to AI-powered operations, one team handles strategy, design and engineering." />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}><ServiceCard s={s} index={i} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s, index }: { s: Service; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const Icon = s.icon;
  return (
    <a
      ref={ref}
      href="#contact"
      onMouseMove={onMove}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow focus-visible:outline-2 focus-visible:outline-ring"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(400px circle at var(--mx) var(--my), color-mix(in oklab, var(--primary) 16%, transparent), transparent 60%)" }} />
      <div className="relative flex items-start justify-between">
        <span className="grid size-12 place-items-center rounded-xl border border-border bg-secondary text-primary transition-all duration-300 group-hover:bg-brand group-hover:text-primary-foreground group-hover:scale-110">
          <Icon className="size-5" />
        </span>
        <span className="font-display text-sm text-muted-foreground">0{index + 1}</span>
      </div>
      <h3 className="relative mt-6 font-display text-xl font-semibold">{s.title}</h3>
      <p className="relative mt-2.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
      <ul className="relative mt-5 space-y-2">
        {s.points.map((p) => (
          <li key={p} className="flex items-center gap-2 text-sm"><Check className="size-4 text-primary" />{p}</li>
        ))}
      </ul>
      <span className="relative mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-primary">
        Discuss this service <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </a>
  );
}
