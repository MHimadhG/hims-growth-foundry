export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="nx-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--primary-glow)" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#nx-g)" />
      <path d="M9 23V9l14 14V9" fill="none" stroke="var(--primary-foreground)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <a href="#home" className="flex items-center gap-2.5" aria-label="Nexora Digital home">
      <LogoMark />
      <span className="font-display text-lg font-semibold tracking-tight">
        NEXORA<span className="text-muted-foreground font-normal"> DIGITAL</span>
      </span>
    </a>
  );
}
