"use client";

import { useEffect, type RefObject } from "react";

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
    const el = containerRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revertCtx: (() => void) | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();

        Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
          ([{ default: gsap }, { ScrollTrigger }]) => {
            if (cancelled || !containerRef.current) return;
            gsap.registerPlugin(ScrollTrigger);
            const ctx = gsap.context(() => {
              gsap.from(selector, {
                y,
                opacity: 0,
                duration,
                stagger,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: containerRef.current,
                  start,
                  once: true,
                },
              });
            }, containerRef);
            revertCtx = () => ctx.revert();
          }
        );
      },
      { rootMargin: "150px 0px" }
    );

    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
      revertCtx?.();
    };
  }, [containerRef, duration, selector, stagger, start, y]);
}
