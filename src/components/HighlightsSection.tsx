"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import type { HighlightMetric } from "@/types/portfolio";

function CountUpStat({ metric }: { metric: HighlightMetric }) {
  const [value, setValue] = useState(metric.target);
  const [rangeVal, setRangeVal] = useState(metric.rangeStart ?? 0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revertCtx: (() => void) | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();

        Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
          ([{ default: gsap }, { ScrollTrigger }]) => {
            if (cancelled || !ref.current) return;
            gsap.registerPlugin(ScrollTrigger);
            const state = { primary: 0, start: 0 };
            const ctx = gsap.context(() => {
              gsap.to(state, {
                primary: metric.target,
                start: metric.rangeStart ?? 0,
                duration: 1.25,
                ease: "power3.out",
                onStart: () => {
                  setValue(0);
                  if (metric.rangeStart !== undefined) setRangeVal(0);
                },
                onUpdate: () => {
                  setValue(Math.round(state.primary));
                  if (metric.rangeStart !== undefined) {
                    setRangeVal(Math.round(state.start));
                  }
                },
              });
            }, ref);
            revertCtx = () => ctx.revert();
          }
        );
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
      revertCtx?.();
    };
  }, [metric.rangeStart, metric.target]);

  return (
    <div
      ref={ref}
      className="font-display text-5xl font-bold tracking-tight text-champagne-text sm:text-[3.25rem]"
    >
      {metric.rangeStart !== undefined ? (
        <span>
          {rangeVal}–{value}
        </span>
      ) : (
        <span>
          {metric.prefix ?? ""}
          {value}
          {metric.suffix}
        </span>
      )}
    </div>
  );
}

export function HighlightsSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useGsapReveal(sectionRef, { selector: ".highlight-card-item", stagger: 0.07 });

  return (
    <section
      id="highlights"
      ref={sectionRef}
      className="relative scroll-mt-24 border-y border-border-subtle bg-surface py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-champagne-text">
              <Sparkles className="h-3.5 w-3.5 text-champagne" />
              {t.highlights.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {t.highlights.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
            {t.highlights.subheading}
          </p>
        </div>

        {/* Clean Editorial Index Band (no repetitive glowing card boxes) */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-border-subtle border-y border-border-subtle sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
          {t.highlights.items.map((metric, idx) => (
            <div
              key={metric.id}
              className="highlight-card-item group flex flex-col justify-between px-4 py-7 sm:px-6 transition-colors duration-200 hover:bg-card/60"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                <span>0{idx + 1}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-champagne/80" />
              </div>

              <div className="mt-4">
                <CountUpStat metric={metric} />
                <h3 className="mt-2 text-sm font-semibold tracking-tight text-foreground">
                  {metric.label}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">{metric.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
