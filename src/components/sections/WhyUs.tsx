"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n/useLang";
import { gsap, useGSAP } from "@/lib/gsap";
import { Container, SectionHeading } from "@/components/ui";
import { Icon } from "@/components/icon";

export function WhyUs() {
  const { t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
        // Each card shrinks + dims as the following card slides up over it.
        cards.forEach((card, i) => {
          if (i === cards.length - 1) return;
          gsap.to(card, {
            scale: 0.92,
            opacity: 0.4,
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top bottom",
              end: "top top",
              scrub: true,
            },
          });
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="why" className="py-24">
      <Container>
        <SectionHeading header={site.whyUs.header} />

        <div className="mt-16">
          {site.whyUs.cards.map((card, i) => (
            <div
              key={card.icon}
              className="sticky top-24"
              style={{ paddingTop: `${i * 1.5}rem` }}
            >
              <article
                data-card
                className="origin-top overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:p-12"
              >
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                    <Icon name={card.icon} className="size-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-fg sm:text-3xl">
                      {t(card.title)}
                    </h3>
                    <p className="mt-3 max-w-2xl text-pretty text-muted sm:text-lg">
                      {t(card.description)}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
