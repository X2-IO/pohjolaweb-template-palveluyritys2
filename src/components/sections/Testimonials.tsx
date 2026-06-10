"use client";

import { useRef, useState } from "react";
import { Quote } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n/useLang";
import { gsap, useGSAP } from "@/lib/gsap";
import { Container, SectionHeading } from "@/components/ui";

export function Testimonials() {
  const { t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // Enhanced = GSAP-driven horizontal scroll; otherwise native overflow swipe.
  const [enhanced, setEnhanced] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current;
        if (!track) return;
        setEnhanced(true);

        const distance = () =>
          track.scrollWidth - (track.parentElement?.clientWidth ?? 0);

        // Pin the section and translate the track horizontally over a scroll
        // length equal to the horizontal overflow — so it reads as a slow,
        // self-paced panel rather than tracking raw scroll speed.
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          setEnhanced(false);
        };
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="overflow-hidden py-24"
    >
      <Container>
        <SectionHeading header={site.testimonials.header} />
      </Container>

      <div
        className={`mt-16 ${
          enhanced ? "overflow-hidden" : "overflow-x-auto"
        }`}
      >
        <div
          ref={trackRef}
          className="flex w-max gap-6 px-6 sm:px-8 [scrollbar-width:none]"
        >
          {site.testimonials.items.map((item, i) => (
            <figure
              key={i}
              className="flex w-[85vw] max-w-md shrink-0 flex-col justify-between rounded-3xl border border-border bg-surface p-8 sm:w-[28rem]"
            >
              <Quote className="size-8 text-accent" aria-hidden="true" />
              <blockquote className="mt-6 text-pretty text-lg text-fg sm:text-xl">
                “{t(item.quote)}”
              </blockquote>
              <figcaption className="mt-8">
                <div className="font-medium text-fg">{item.author}</div>
                <div className="text-sm text-muted">{t(item.role)}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
