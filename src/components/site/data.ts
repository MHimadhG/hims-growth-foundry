import {
  Bot, Code2, Gauge, HeadphonesIcon, LayoutGrid, Rocket, Search, ShoppingBag,
  Smartphone, Sparkles, Target, Workflow, Wallet, PenTool, Cpu, type LucideIcon,
} from "lucide-react";

// Sample contact details — replace with the real ones before launch.
export const CONTACT = {
  email: "hello@nexora.example",
  phoneDisplay: "+94 7X XXX XXXX",
  whatsappNumber: "94700000000",
  location: "Colombo, Sri Lanka",
};

export const whatsappLink = (text = "Hi Nexora Digital, I'd like to discuss a project.") =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export type Service = { icon: LucideIcon; title: string; desc: string; points: string[] };
export const SERVICES: Service[] = [
  { icon: Code2, title: "Website Development", desc: "Fast, search-friendly websites crafted to turn visitors into customers.", points: ["Custom design", "SEO foundations", "CMS editing"] },
  { icon: ShoppingBag, title: "E-commerce Websites", desc: "Online stores with smooth checkout, local payments and inventory you can manage.", points: ["Local payment gateways", "Product management", "Order tracking"] },
  { icon: LayoutGrid, title: "Custom Web Applications", desc: "Dashboards, portals and booking systems built around how your team works.", points: ["Role-based access", "Cloud hosted", "Scales with you"] },
  { icon: Bot, title: "AI Chatbot Integration", desc: "Assistants that answer customers 24/7 on your site and WhatsApp, in English, Sinhala or Tamil.", points: ["Trained on your content", "Lead capture", "Human handover"] },
  { icon: Workflow, title: "Business Automation", desc: "Remove repetitive work — invoices, follow-ups, reports — so your team can focus.", points: ["Workflow design", "App integrations", "Time saved, measured"] },
  { icon: Sparkles, title: "Digital Transformation", desc: "A clear roadmap for moving paper and spreadsheets into modern digital tools.", points: ["Process audit", "Tech roadmap", "Team training"] },
];

export const PROJECTS = [
  { tag: "E-commerce", title: "Ceylon Leaf Co.", desc: "A tea retail store with a subscription box, multi-currency checkout and island-wide delivery tracking.", stack: ["Next-gen storefront", "Payments", "Inventory"], metric: "Concept project", hue: "258" },
  { tag: "Restaurant", title: "Spice Harbour", desc: "A coastal restaurant site with a live menu, table reservations and WhatsApp ordering.", stack: ["Reservations", "Menu CMS", "WhatsApp orders"], metric: "Concept project", hue: "295" },
  { tag: "Corporate", title: "Lanka Meridian Group", desc: "A corporate presence for a multi-division group, with investor pages and a careers portal.", stack: ["Multi-section CMS", "Careers portal", "Analytics"], metric: "Concept project", hue: "220" },
];

export const WHY: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Cpu, title: "Modern technology", desc: "Built on the same tools used by leading global products." },
  { icon: Wallet, title: "Affordable solutions", desc: "Transparent packages sized for Sri Lankan businesses." },
  { icon: Smartphone, title: "Responsive design", desc: "Pixel-perfect on phones, tablets and desktops." },
  { icon: HeadphonesIcon, title: "Reliable support", desc: "Real people on call after launch, not a ticket queue." },
  { icon: Target, title: "Business-focused", desc: "Every feature is tied to leads, sales or time saved." },
  { icon: Gauge, title: "Performance first", desc: "Lightning-fast load times that search engines reward." },
];

export const PROCESS: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Search, title: "Discover", desc: "We learn your goals, customers and competitors, then define scope and success." },
  { icon: PenTool, title: "Design", desc: "Wireframes and polished interface designs you review before a line of code." },
  { icon: Code2, title: "Develop", desc: "Clean, tested code with weekly previews so you always see progress." },
  { icon: Rocket, title: "Launch", desc: "Go live, train your team, and keep improving with ongoing support." },
];

export const TESTIMONIALS = [
  { quote: "The new store feels like an international brand. Customers keep asking who built it.", name: "Sample Client A", role: "Retail business owner" },
  { quote: "Their chatbot now handles most of our booking questions on WhatsApp, even late at night.", name: "Sample Client B", role: "Hospitality manager" },
  { quote: "Clear timelines, weekly updates and no surprises on the invoice. Exactly what we needed.", name: "Sample Client C", role: "Operations director" },
];

export const PROJECT_TYPES = ["Business website", "E-commerce website", "Custom web application", "AI chatbot", "Business automation", "Digital transformation", "Other"];
export const BUDGETS = ["Under LKR 150,000", "LKR 150,000 – 400,000", "LKR 400,000 – 1,000,000", "Above LKR 1,000,000", "Not sure yet"];
