"use client";

// Single place where GSAP + plugins are registered. Import from here (or just
// import this module for its side effect) in any animated client component so
// registration happens exactly once.
//
// NOTE: ScrollTrigger and SplitText ship INSIDE the gsap package — they are
// imported from subpaths, never installed as separate packages.
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export { gsap, useGSAP, ScrollTrigger, SplitText };
