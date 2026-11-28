import { PROCESS, WHY } from "./data";
import { Reveal, SectionHeading } from "./Reveal";

export function WhyUs() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute left-0 top-1/3 h-[400px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading center={false} eyebrow="Why HIM'S DIGITAL" title={<>A partner that builds for <span className="text-gradient">results</span></>} desc="We're a Sri Lankan team combining global product standards with a deep understanding of local customers, payments and languages." />
          <Reveal delay={120}>
            <a href="#contact" className="mt-8 inline-flex rounded-full border border-border bg-secondary/50 px-6 py-3 text-sm font-medium transition-colors hover:bg-secondary">Talk to our team</a>
          </Reveal>
        </div>
        <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
          {WHY.map((w, i) => {
            const Icon = w.icon;
            return (
              <Reveal key={w.title} delay={i * 60} className="h-full">
                <div className="group h-full bg-background p-7 transition-colors hover:bg-card">
                  <Icon className="size-6 text-primary transition-transform group-hover:scale-110" />
                  <h3 className="mt-5 font-display text-lg font-semibold">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Our process" title={<>From idea to launch in <span className="text-gradient">four steps</span></>} desc="A simple, transparent process with clear milestones and no surprises." />
        <div className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-linear-to-r from-transparent via-primary/50 to-transparent lg:block" />
          {PROCESS.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={i * 100}>
                <div className="relative">
                  <span className="relative z-10 grid size-14 place-items-center rounded-2xl border border-border bg-card text-primary shadow-glow">
                    <Icon className="size-6" />
                  </span>
                  <p className="mt-6 font-display text-sm text-primary">Step 0{i + 1}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold">{p.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
