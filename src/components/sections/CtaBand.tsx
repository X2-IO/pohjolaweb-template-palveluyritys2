"use client";

import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n/useLang";
import { Container, CtaLink } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export function CtaBand() {
  const { t } = useLang();

  return (
    <section className="py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-16 text-center sm:px-12 sm:py-20">
            {/* Decorative accent glow (transform/opacity-safe, purely visual). */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[120px]"
            />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight text-fg sm:text-4xl md:text-5xl">
                {t(site.ctaBand.heading)}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-muted sm:text-lg">
                {t(site.ctaBand.subheading)}
              </p>
              <div className="mt-8 flex justify-center">
                <CtaLink href={site.ctaBand.cta.href} variant="primary">
                  {t(site.ctaBand.cta.label)}
                  <ArrowRight className="size-4" />
                </CtaLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
