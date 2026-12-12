import {
  BrainCircuit,
  Building2,
  Clapperboard,
  Cloud,
  CodeXml,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  Lightbulb,
  Palette,
  Rocket,
  Search,
  ShoppingCart,
  Smartphone,
  Truck,
  Workflow,
} from "lucide-react";
import type { Company, CompanyIdentity } from "@/types/company";

export const site: CompanyIdentity = {
  name: "THE AFTER",
  tagline: "Ideas Today • A Better Tomorrow",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://theafter.tech",
  description:
    "THE AFTER is a software development and IT consulting company focused on product engineering, cloud platforms, AI automation, and technology consulting.",
  mission:
    "Turn thoughtful ideas into useful, dependable technology that helps people and organisations move forward.",
  vision:
    "A future where technology is built with care, solves meaningful problems, and creates lasting value.",
  social: {},
};
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];

export const values = [
  { title: "Engineering with intent", text: "Choose an approach that fits the problem, not a trend." },
  { title: "Clarity through collaboration", text: "Make trade-offs, progress, and decisions understandable." },
  { title: "Build for what follows", text: "Consider maintainability, resilience, and future change from the start." },
];

export const processSteps = [
  {
    icon: Search,
    title: "Discovery",
    text: "Understand goals, users, constraints, and what success needs to mean.",
  },
  {
    icon: Layers,
    title: "Architecture",
    text: "Shape the system boundaries, delivery plan, and technical choices.",
  },
  {
    icon: Workflow,
    title: "Engineering",
    text: "Build in clear increments, review assumptions, and validate along the way.",
  },
  {
    icon: Rocket,
    title: "Delivery",
    text: "Prepare for release, hand over knowledge, and identify what should improve next.",
  },
];

export const companyProfile: Company = {
  ...site,
  engineeringPhilosophy:
    "Understand the problem, make decisions visible, and build systems that remain understandable as needs change.",
  coreValues: values,
  developmentMethodology: processSteps.map((step) => `${step.title}: ${step.text}`),
  qualityStandards: [
    "Plan testing around project risks and acceptance criteria.",
    "Consider accessibility, privacy, and security during design and implementation.",
    "Document important decisions and operational handover.",
  ],
  contact: contactEmail ? { email: contactEmail } : {},
};

export const companyCapabilities = [
  { icon: CodeXml, title: "Software engineering" },
  { icon: Smartphone, title: "Web and mobile products" },
  { icon: Cloud, title: "Cloud and DevOps" },
  { icon: BrainCircuit, title: "AI and automation" },
  { icon: Palette, title: "Product design" },
  { icon: Lightbulb, title: "Technology consulting" },
];

export const industryIcons = {
  healthcare: HeartPulse,
  fintech: Landmark,
  ecommerce: ShoppingCart,
  education: GraduationCap,
  manufacturing: Factory,
  realEstate: Building2,
  logistics: Truck,
  media: Clapperboard,
};

export const stats: { value: number; suffix: string; label: string }[] = [];
export const trustedBy: string[] = [];
export const testimonials: { quote: string; name: string; role: string; company: string }[] = [];

export const footerLinks = {
  services: [
    { label: "Software development", href: "/services" },
    { label: "AI and automation", href: "/services" },
    { label: "Cloud engineering", href: "/services" },
    { label: "IT consulting", href: "/services" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Our work", href: "/work" },
    { label: "Contact", href: "/contact" },
  ],
};
