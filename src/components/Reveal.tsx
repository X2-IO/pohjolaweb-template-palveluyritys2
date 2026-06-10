"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Reusable scroll-reveal: fades + lifts its children into view once.
 * Animates only opacity/transform (60fps-safe) and is wrapped in
 * gsap.matchMedia() — for prefers-reduced-motion users the content is simply
 * shown with no movement.
 */
export function Reveal({
  children,
  className,
  y = 24,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  /** Initial vertical offset in px. */
  y?: number;
  /** Stagger delay in seconds. */
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(ref.current, {
          opacity: 0,
          y,
          duration: 0.8,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 85%" },
        });
      });
      // No branch for reduce → content renders in its natural visible state.
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
