import type { ReactNode } from "react";
import { ArrowRight, Bot, CheckCircle2, ShoppingBag, TrendingUp } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-32">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]" />
      <div className="pointer-events-none absolute top-40 right-0 h-[380px] w-[480px] rounded-full bg-primary-glow/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div className="animate-fade-up">
          <a href="#services" className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 py-1 pl-1 pr-3 text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm">
            <span className="rounded-full bg-brand px-2 py-0.5 font-medium text-primary-foreground">New</span>
            AI chatbots for Sri Lankan businesses <ArrowRight className="size-3.5" />
          </a>
          <h1 className="mt-7 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            We Turn Ideas Into <span className="text-gradient">Digital Experiences.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Nexora Digital helps ambitious businesses grow with high-converting websites, custom software and practical AI — designed in Sri Lanka, built to world-class standards.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-medium text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]">
              Start Your Project <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-secondary/50 px-7 py-3.5 font-medium transition-colors hover:bg-secondary">
              Explore Services
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {["Mobile-first", "SEO-ready", "Ongoing support"].map((t) => (
              <li key={t} className="flex items-center gap-2"><CheckCircle2 className="size-4 text-primary" />{t}</li>
            ))}
          </ul>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden="true">
      <div className="absolute inset-[6%] rounded-full border border-border animate-spin-slow">
        <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-primary shadow-glow" />
      </div>
      <div className="absolute inset-[20%] rounded-full border border-dashed border-border [animation-direction:reverse] animate-spin-slow">
        <span className="absolute top-1/2 -right-1.5 size-3 rounded-full bg-primary-glow" />
      </div>
      <div className="absolute inset-[32%] rounded-full bg-brand opacity-30 blur-3xl" />

      {/* Central browser card */}
      <div className="absolute left-1/2 top-1/2 w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-card/80 p-3 shadow-2xl backdrop-blur-xl">
        <div className="mb-3 flex items-center gap-1.5 px-1">
          <span className="size-2.5 rounded-full bg-destructive/70" /><span className="size-2.5 rounded-full bg-chart-4/70" /><span className="size-2.5 rounded-full bg-success/70" />
          <span className="ml-3 h-4 flex-1 rounded-full bg-secondary" />
        </div>
        <div className="space-y-3 rounded-xl bg-background/70 p-4">
          <div className="h-2.5 w-1/3 rounded-full bg-brand" />
          <div className="h-4 w-4/5 rounded-full bg-secondary" />
          <div className="h-4 w-3/5 rounded-full bg-secondary" />
          <div className="grid grid-cols-3 gap-2 pt-2">
            {[0, 1, 2].map((i) => <div key={i} className="aspect-[4/3] rounded-lg border border-border bg-secondary/60" />)}
          </div>
          <div className="flex items-end gap-1.5 pt-2 h-16">
            {[40, 65, 50, 80, 60, 95, 75].map((h, i) => (
              <div key={i} className="flex-1 rounded-t bg-brand opacity-80" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>

      <FloatCard className="left-0 top-[14%]" delay="0s" icon={<TrendingUp className="size-4" />} title="+128%" sub="Online enquiries" />
      <FloatCard className="right-0 top-[30%]" delay="1.5s" icon={<Bot className="size-4" />} title="AI Assistant" sub="Replying in Sinhala" />
      <FloatCard className="bottom-[10%] left-[8%]" delay="3s" icon={<ShoppingBag className="size-4" />} title="New order" sub="LKR 18,500 · Kandy" />
    </div>
  );
}

function FloatCard({ className, delay, icon, title, sub }: { className: string; delay: string; icon: ReactNode; title: string; sub: string }) {
  return (
    <div className={`glass absolute flex items-center gap-3 rounded-xl border border-border px-3.5 py-2.5 shadow-xl animate-float ${className}`} style={{ animationDelay: delay }}>
      <span className="grid size-8 place-items-center rounded-lg bg-brand text-primary-foreground">{icon}</span>
      <span className="leading-tight">
        <span className="block text-sm font-semibold">{title}</span>
        <span className="block text-xs text-muted-foreground">{sub}</span>
      </span>
    </div>
  );
}
