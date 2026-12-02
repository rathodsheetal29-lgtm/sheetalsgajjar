"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, PenSquare, Sparkles } from "lucide-react";
import { CAREER_TIMELINE_ENTRIES } from "@/data/siteConfig";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function CareerTimelineSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".timeline-spine-fill", {
          scaleY: 0,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-container",
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.7,
          },
        });

        gsap.from(".timeline-entry-card", {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".timeline-container",
            start: "top 80%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="career" ref={sectionRef} className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
            <Sparkles className="h-3.5 w-3.5 text-purple-500" />
            {t.career.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {t.career.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.career.subheading}
          </p>
        </div>

        {/* Animated Vertical Timeline */}
        <div className="timeline-container relative mt-14 pl-8 sm:pl-12">
          {/* Track & Animated Gradient Fill */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 sm:left-5 w-0.5 rounded-full bg-slate-900/10 dark:bg-white/10"
          />
          <div
            aria-hidden="true"
            className="timeline-spine-fill absolute top-2 bottom-2 left-3 sm:left-5 w-0.5 rounded-full bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500"
          />

          <div className="space-y-8">
            {CAREER_TIMELINE_ENTRIES.map((entry) => (
              <motion.article
                key={entry.id}
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className={`timeline-entry-card relative rounded-3xl border p-6 sm:p-8 shadow-lg backdrop-blur-xl transition-colors duration-300 ${
                  entry.isPlaceholder
                    ? "border-dashed border-blue-500/30 bg-white/65 dark:bg-[#09122b]/65"
                    : "border-slate-900/10 dark:border-white/15 bg-white/90 dark:bg-[#0b1536]/90 hover:border-blue-500/45"
                }`}
              >
                {/* Node Marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[2.15rem] sm:-left-[2.95rem] top-7 flex h-7 w-7 items-center justify-center rounded-full border-2 shadow-md ${
                    entry.isPlaceholder
                      ? "border-blue-400/60 bg-white dark:bg-[#081026] text-blue-500"
                      : "border-white dark:border-[#040816] bg-gradient-to-br from-blue-600 to-purple-600 text-white"
                  }`}
                >
                  {entry.isPlaceholder ? (
                    <PenSquare className="h-3.5 w-3.5" />
                  ) : (
                    <Briefcase className="h-3.5 w-3.5" />
                  )}
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-300">
                    {entry.period}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                      entry.isPlaceholder
                        ? "border border-dashed border-purple-500/40 bg-purple-500/10 text-purple-700 dark:text-purple-300"
                        : "bg-blue-500/15 text-blue-700 dark:text-blue-300"
                    }`}
                  >
                    {entry.isPlaceholder ? t.career.editableBadge : t.career.verifiedBadge}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                  {entry.role}
                </h3>
                <p className="mt-1 text-sm font-semibold text-purple-700 dark:text-purple-300">
                  {entry.organization}
                </p>
                <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {entry.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-900/10 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 font-mono text-[10px] font-medium text-slate-700 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
