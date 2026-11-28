import type { ReactNode } from "react";
import { Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { LogoMark } from "./Logo";
import { CONTACT, NAV, SERVICES, whatsappLink } from "./data";

const SOCIAL = [
  { label: "Facebook", icon: Facebook, href: "https://www.facebook.com/search/top?q=G%20Muhammad%20Himadh" },
  { label: "Instagram", icon: Instagram, href: "https://www.instagram.com/himadh_g/" },
  { label: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/search/results/all/?keywords=Himadh%20G" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5"><LogoMark /><span className="font-display text-lg font-semibold">HIM'S DIGITAL</span></div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">Websites, software and AI for businesses ready to grow. Proudly made in Sri Lanka.</p>
            <ul className="mt-6 flex gap-2">
              {SOCIAL.map(({ label, icon: Icon, href }) => (
                <li key={label}><a href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-foreground"><Icon className="size-4" /></a></li>
              ))}
            </ul>
          </div>
          <FooterCol title="Navigation">{NAV.map((n) => <li key={n.href}><a href={n.href} className="hover:text-foreground">{n.label}</a></li>)}</FooterCol>
          <FooterCol title="Services">{SERVICES.map((s) => <li key={s.title}><a href="#services" className="hover:text-foreground">{s.title}</a></li>)}</FooterCol>
          <FooterCol title="Contact">
            <li><a href={`mailto:${CONTACT.email}`} className="hover:text-foreground">{CONTACT.email}</a></li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">WhatsApp: {CONTACT.phoneDisplay}</a></li>
            <li>{CONTACT.location}</li>
          </FooterCol>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} HIM'S DIGITAL.</p>
          <p>Designed & built with care in Colombo.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="font-display text-sm font-semibold">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm text-muted-foreground">{children}</ul>
    </div>
  );
}

export function WhatsAppButton() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-success p-4 text-primary-foreground shadow-2xl transition-all hover:scale-105 sm:bottom-7 sm:right-7">
      <MessageCircle className="size-6" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-300 group-hover:max-w-40 sm:inline">Chat with us</span>
    </a>
  );
}
