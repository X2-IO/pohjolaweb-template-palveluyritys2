"use client";

import { useRef, useState } from "react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n/useLang";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";
import { Container, SectionHeading } from "@/components/ui";

export function Process() {
  const { t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  // Only dim inactive steps once the scroll enhancement is running, so
  // reduced-motion users see every step at full contrast.
  const [enhanced, setEnhanced] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        setEnhanced(true);

        const steps = gsap.utils.toArray<HTMLElement>("[data-step]");
        steps.forEach((el, i) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => self.isActive && setActive(i),
          });
        });

        // Fill the timeline spine as the steps scroll through the viewport.
        gsap.fromTo(
          "[data-progress-fill]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-steps]",
              start: "top 55%",
              end: "bottom 55%",
              scrub: true,
            },
          },
        );

        return () => setEnhanced(false);
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="process" className="py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Sticky heading column */}
          <div className="lg:sticky lg:top-24 lg:h-fit">
            <SectionHeading header={site.process.header} align="left" />
          </div>

          {/* Steps with a filling spine */}
          <ol data-steps className="relative">
            {/* Spine track + animated fill */}
            <div className="absolute bottom-0 left-[15px] top-2 w-px bg-border">
              <div
                data-progress-fill
                className="h-full w-full origin-top bg-accent"
                style={{ transform: enhanced ? undefined : "scaleY(1)" }}
              />
            </div>

            {site.process.steps.map((step, i) => {
              const isActive = !enhanced || i === active;
              return (
                <li
                  key={step.step}
                  data-step
                  className="relative pl-12 pb-12 last:pb-0"
                >
                  <span
                    className={`absolute left-0 top-0 flex size-8 items-center justify-center rounded-full border text-xs font-semibold transition-colors duration-300 ${
                      isActive
                        ? "border-accent bg-accent text-accent-fg"
                        : "border-border bg-bg text-muted"
                    }`}
                  >
                    {step.step}
                  </span>
                  <div
                    className={`transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-40"
                    }`}
                  >
                    <h3 className="text-xl font-medium text-fg">
                      {t(step.title)}
                    </h3>
                    <p className="mt-2 text-muted">{t(step.description)}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
