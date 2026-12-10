"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Award, Layers, Smartphone, Sparkles, Trophy, Users } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import type { HighlightMetric } from "@/types/portfolio";

const STAT_ICONS = [Award, Smartphone, Layers, Users, Trophy];

const ACCENT_MAP: Record<HighlightMetric["accent"], string> = {
  blue: "from-blue-600 to-indigo-600 shadow-blue-600/25",
  purple: "from-purple-600 to-fuchsia-600 shadow-purple-600/25",
  indigo: "from-indigo-600 to-blue-500 shadow-indigo-600/25",
  cyan: "from-sky-500 to-blue-600 shadow-sky-500/25",
  violet: "from-violet-600 to-purple-600 shadow-violet-600/25",
};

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
                duration: 1.35,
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
    <div ref={ref} className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[2.6rem]">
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

  useGsapReveal(sectionRef, { selector: ".highlight-card-item", stagger: 0.08 });

  return (
    <section id="highlights" ref={sectionRef} className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
            <Sparkles className="h-3.5 w-3.5 text-purple-500" />
            {t.highlights.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {t.highlights.heading}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            {t.highlights.subheading}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {t.highlights.items.map((metric, idx) => {
            const Icon = STAT_ICONS[idx % STAT_ICONS.length];
            const accentClass = ACCENT_MAP[metric.accent];

            return (
              <motion.div
                key={metric.id}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="highlight-card-item group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-[#0a132c]/85 p-6 shadow-lg backdrop-blur-xl transition-colors duration-300 hover:border-blue-500/40"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-2xl transition-transform duration-500 group-hover:scale-125" />

                <div>
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${accentClass} text-white shadow-md`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <div className="mt-5">
                    <CountUpStat metric={metric} />
                  </div>
                  <h3 className="mt-2 text-sm font-bold leading-snug text-slate-900 dark:text-slate-100">
                    {metric.label}
                  </h3>
                </div>

                <p className="mt-4 border-t border-slate-900/10 dark:border-white/10 pt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {metric.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
