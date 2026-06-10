"use client";

import { useLang } from "@/lib/i18n/useLang";
import { scrollToHash } from "@/lib/scroll";
import { Reveal } from "@/components/Reveal";
import type { SectionHeader } from "@/lib/types";

/** Centered content column with consistent gutters. */
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-6 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

type Variant = "primary" | "secondary" | "ghost";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-fg hover:opacity-90 shadow-[0_0_0_1px_var(--accent)]",
  secondary: "bg-surface text-fg border border-border hover:border-fg/30",
  ghost: "text-fg/80 hover:text-fg",
};

/**
 * A CTA link. For in-page anchors (#…) it intercepts the click and routes the
 * smooth scroll through Lenis; other hrefs (mailto:, tel:, external) behave as
 * normal links.
 */
export function CtaLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const isAnchor = href.startsWith("#");
  return (
    <a
      href={href}
      onClick={
        isAnchor
          ? (e) => {
              e.preventDefault();
              scrollToHash(href);
            }
          : undefined
      }
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

/** Eyebrow + heading + subheading block used at the top of most sections. */
export function SectionHeading({
  header,
  align = "center",
}: {
  header: SectionHeader;
  align?: "center" | "left";
}) {
  const { t } = useLang();
  const alignment =
    align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl";
  return (
    <Reveal className={alignment}>
      <p className="text-sm font-medium uppercase tracking-widest text-accent">
        {t(header.eyebrow)}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-fg sm:text-4xl md:text-5xl text-balance">
        {t(header.heading)}
      </h2>
      <p className="mt-4 text-base text-muted sm:text-lg text-pretty">
        {t(header.subheading)}
      </p>
    </Reveal>
  );
}
