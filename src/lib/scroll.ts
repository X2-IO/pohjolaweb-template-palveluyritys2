"use client";

// Tiny bridge so any component (e.g. the Nav links) can trigger a smooth
// scroll through the single Lenis instance owned by <SmoothScroll>. Falls back
// to a native instant jump when Lenis isn't running (reduced motion / SSR).

import type Lenis from "lenis";

let lenis: Lenis | null = null;

/** Height of the sticky nav, so anchored sections aren't hidden under it. */
const NAV_OFFSET = -72;

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
}

/** Smooth-scroll to a hash target like "#services". */
export function scrollToHash(hash: string) {
  if (!hash.startsWith("#")) return;
  if (lenis) {
    lenis.scrollTo(hash, { offset: NAV_OFFSET });
    return;
  }
  // Fallback (reduced motion or before Lenis mounts): instant jump.
  const el = document.querySelector(hash);
  el?.scrollIntoView({ behavior: "auto", block: "start" });
}
