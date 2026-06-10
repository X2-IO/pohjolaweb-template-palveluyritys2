"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n/useLang";
import { gsap, useGSAP } from "@/lib/gsap";

export function TrustStrip() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Track holds two copies of the list; shifting it -50% loops seamlessly.
        gsap.to("[data-marquee-track]", {
          xPercent: -50,
          ease: "none",
          duration: 28,
          repeat: -1,
        });
      });
    },
    { scope: ref },
  );

  // Duplicated so the marquee can wrap without a visible gap.
  const items = [...site.trustStats, ...site.trustStats];

  return (
    <section
      ref={ref}
      aria-label="Key statistics"
      className="overflow-hidden border-y border-border py-8"
    >
      <div data-marquee-track className="flex w-max items-center">
        {items.map((stat, i) => (
          <div
            key={i}
            className="flex items-center gap-3 whitespace-nowrap px-8"
            aria-hidden={i >= site.trustStats.length}
          >
            <span className="text-2xl font-semibold text-fg">
              {t(stat.value)}
            </span>
            <span className="text-sm text-muted">{t(stat.label)}</span>
            <span className="ml-8 size-1.5 rounded-full bg-accent/60" />
          </div>
        ))}
      </div>
    </section>
  );
}
