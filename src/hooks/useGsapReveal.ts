"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface UseGsapRevealOptions {
  selector: string;
  y?: number;
  duration?: number;
  stagger?: number;
  start?: string;
}

export function useGsapReveal(
  containerRef: RefObject<HTMLElement | null>,
  { selector, y = 26, duration = 0.7, stagger = 0.09, start = "top 82%" }: UseGsapRevealOptions
) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(selector, {
          y,
          opacity: 0,
          duration,
          stagger,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [containerRef, duration, selector, stagger, start, y]);
}
