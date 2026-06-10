// Shared content types for the site config.
// Every user-facing string is a localized { fi, en } pair so the whole
// template can switch language without an i18n library.

export type Lang = "fi" | "en";

/** A user-facing string in both supported languages. */
export type Localized = { fi: string; en: string };

/** A call-to-action button: label + anchor/href. */
export interface CTA {
  label: Localized;
  href: string;
}

export interface Brand {
  /** Company name (not localized — proper noun). */
  name: string;
  /** Short text shown as the logo mark. */
  logoText: string;
  tagline: Localized;
}

export interface NavConfig {
  links: { label: Localized; href: string }[];
  cta: CTA;
}

export interface Hero {
  eyebrow: Localized;
  /** Animated character-by-character on load. */
  headline: Localized;
  subhead: Localized;
  primaryCta: CTA;
  secondaryCta: CTA;
}

export interface Stat {
  value: Localized;
  label: Localized;
}

/** `icon` is a lucide-react icon name (see ICONS map in components). */
export interface Service {
  icon: string;
  title: Localized;
  description: Localized;
}

export interface ProcessStep {
  /** Display index, e.g. "01". */
  step: string;
  title: Localized;
  description: Localized;
}

export interface WhyUsCard {
  icon: string;
  title: Localized;
  description: Localized;
}

export interface Testimonial {
  quote: Localized;
  author: string;
  role: Localized;
}

export interface PricingTier {
  name: Localized;
  price: Localized;
  period: Localized;
  description: Localized;
  features: Localized[];
  cta: CTA;
  /** Highlights this tier visually. */
  featured?: boolean;
}

export interface Pricing {
  /** Section 8 renders ONLY when this is true. */
  enabled: boolean;
  eyebrow: Localized;
  heading: Localized;
  subheading: Localized;
  tiers: PricingTier[];
}

export interface FaqItem {
  question: Localized;
  answer: Localized;
}

export interface SectionHeader {
  eyebrow: Localized;
  heading: Localized;
  subheading: Localized;
}

export interface ContactConfig {
  eyebrow: Localized;
  heading: Localized;
  subheading: Localized;
  email: string;
  phone: string;
  address: Localized;
  /** Form field labels + submit text + the disabled-demo note. */
  form: {
    name: Localized;
    email: Localized;
    message: Localized;
    submit: Localized;
    note: Localized;
  };
}

export interface CtaBand {
  heading: Localized;
  subheading: Localized;
  cta: CTA;
}

export interface FooterConfig {
  tagline: Localized;
  columns: { title: Localized; links: { label: Localized; href: string }[] }[];
  legal: Localized;
}

export interface Site {
  brand: Brand;
  nav: NavConfig;
  hero: Hero;
  trustStats: Stat[];
  services: { header: SectionHeader; items: Service[] };
  process: { header: SectionHeader; steps: ProcessStep[] };
  whyUs: { header: SectionHeader; cards: WhyUsCard[] };
  testimonials: { header: SectionHeader; items: Testimonial[] };
  pricing: Pricing;
  faq: { header: SectionHeader; items: FaqItem[] };
  ctaBand: CtaBand;
  contact: ContactConfig;
  footer: FooterConfig;
}
