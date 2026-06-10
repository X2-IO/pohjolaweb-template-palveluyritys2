"use client";

import { Check } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n/useLang";
import { Container, CtaLink, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export function Pricing() {
  const { t } = useLang();
  const { pricing } = site;

  return (
    <section id="pricing" className="py-24">
      <Container>
        <SectionHeading
          header={{
            eyebrow: pricing.eyebrow,
            heading: pricing.heading,
            subheading: pricing.subheading,
          }}
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {pricing.tiers.map((tier, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div
                className={`flex h-full flex-col rounded-3xl border p-8 ${
                  tier.featured
                    ? "border-accent bg-surface shadow-[0_0_40px_-12px_var(--accent)]"
                    : "border-border bg-surface"
                }`}
              >
                <h3 className="text-lg font-medium text-fg">
                  {t(tier.name)}
                </h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight text-fg">
                    {t(tier.price)}
                  </span>
                  {t(tier.period) && (
                    <span className="text-sm text-muted">
                      {t(tier.period)}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm text-muted">
                  {t(tier.description)}
                </p>

                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {tier.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span className="text-fg/90">{t(feature)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <CtaLink
                    href={tier.cta.href}
                    variant={tier.featured ? "primary" : "secondary"}
                    className="w-full"
                  >
                    {t(tier.cta.label)}
                  </CtaLink>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
