"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n/useLang";
import { gsap, useGSAP } from "@/lib/gsap";
import { Container, SectionHeading } from "@/components/ui";
import { Icon } from "@/components/icon";

export function Services() {
  const { t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Pin + scrub only with motion enabled. Reduced-motion users get the
      // static grid (cards are visible by default in the markup).
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=120%",
            pin: true,
            scrub: 1,
          },
        });
        tl.from("[data-service-card]", {
          opacity: 0,
          y: 60,
          stagger: 0.15,
          ease: "power2.out",
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative flex min-h-screen flex-col justify-center py-24"
    >
      <Container>
        <SectionHeading header={site.services.header} />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.services.items.map((service) => (
            <article
              key={service.icon}
              data-service-card
              className="group rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/50"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon name={service.icon} className="size-6" />
              </div>
              <h3 className="mt-5 text-lg font-medium text-fg">
                {t(service.title)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {t(service.description)}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
