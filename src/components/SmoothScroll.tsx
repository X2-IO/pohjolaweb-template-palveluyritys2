"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { registerLenis } from "@/lib/scroll";

/**
 * Mounts Lenis for smooth scrolling and binds it to GSAP so scroll-scrubbed
 * animations track the smooth scroll correctly:
 *   - Lenis `scroll` event  →  ScrollTrigger.update()
 *   - gsap.ticker           →  drives lenis.raf() (one shared loop)
 *
 * Respects prefers-reduced-motion by skipping Lenis entirely (native scroll).
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return; // native scrolling; scrollToHash() falls back.

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    registerLenis(lenis);

    // Update ScrollTrigger whenever Lenis scrolls.
    lenis.on("scroll", ScrollTrigger.update);

    // Drive Lenis from GSAP's ticker so both share a single RAF loop.
    const raf = (time: number) => lenis.raf(time * 1000); // gsap time is seconds
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      registerLenis(null);
    };
  }, []);

  return <>{children}</>;
}
