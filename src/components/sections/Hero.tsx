"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n/useLang";
import { gsap, useGSAP, SplitText } from "@/lib/gsap";
import { Container, CtaLink } from "@/components/ui";

export function Hero() {
  const { t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Headline assembles character-by-character. Split only after fonts
        // are ready so character positions are measured correctly.
        let split: SplitText | null = null;
        let ready = true;

        document.fonts.ready.then(() => {
          if (!ready || !headingRef.current) return;
          split = SplitText.create(headingRef.current, {
            type: "chars",
            mask: "chars",
          });
          gsap.from(split.chars, {
            yPercent: 120,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.025,
          });
        });

        // Supporting elements fade up shortly after.
        gsap.from("[data-hero-fade]", {
          opacity: 0,
          y: 24,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.35,
        });

        // Subtle parallax on the background glow as the hero scrolls away.
        gsap.to(parallaxRef.current, {
          yPercent: 25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        return () => {
          ready = false;
          split?.revert();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      {/* ── Parallax background layer (transform-only) ───────────────────── */}
      <div
        ref={parallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {/*
          BACKGROUND VIDEO SLOT — drop a looping muted video here later, e.g.:
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-40"
            autoPlay muted loop playsInline preload="metadata"
            poster="/hero-poster.jpg"
          >
            <source src="/hero.webm" type="video/webm" />
            <source src="/hero.mp4" type="video/mp4" />
          </video>
        */}
        <div className="absolute left-1/2 top-[-10%] size-[60vw] -translate-x-1/2 rounded-full bg-accent/25 blur-[120px]" />
        <div className="absolute right-[5%] top-[30%] size-[30vw] rounded-full bg-accent/10 blur-[100px]" />
      </div>

      <Container className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <p
            data-hero-fade
            className="inline-block rounded-full border border-border px-4 py-1.5 text-sm text-muted"
          >
            {t(site.hero.eyebrow)}
          </p>

          <h1
            ref={headingRef}
            className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-fg sm:text-6xl md:text-7xl"
          >
            {t(site.hero.headline)}
          </h1>

          <p
            data-hero-fade
            className="mx-auto mt-6 max-w-2xl text-pretty text-base text-muted sm:text-lg"
          >
            {t(site.hero.subhead)}
          </p>

          <div
            data-hero-fade
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <CtaLink href={site.hero.primaryCta.href} variant="primary">
              {t(site.hero.primaryCta.label)}
              <ArrowRight className="size-4" />
            </CtaLink>
            <CtaLink href={site.hero.secondaryCta.href} variant="secondary">
              {t(site.hero.secondaryCta.label)}
            </CtaLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
