"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { BookOpenCheck, Compass, HeartHandshake, Lightbulb, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useGsapReveal } from "@/hooks/useGsapReveal";

const PRINCIPLE_ICONS = {
  "people-first": HeartHandshake,
  ownership: ShieldCheck,
  "continuous-learning": BookOpenCheck,
  "creative-thinking": Lightbulb,
} as const;

export function WorkPhilosophySection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useGsapReveal(sectionRef, { selector: ".philosophy-card", y: 22, duration: 0.6, stagger: 0.08 });

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative scroll-mt-24 border-y border-border-subtle bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-champagne-text">
            <Compass className="h-3.5 w-3.5 text-champagne" />
            {t.philosophy.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {t.philosophy.headingPrefix}{" "}
            <span className="text-champagne-text">{t.philosophy.headingHighlight}</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">{t.philosophy.subheading}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.philosophy.principles.map((principle) => {
            const Icon = PRINCIPLE_ICONS[principle.id];

            return (
              <motion.article
                key={principle.id}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="philosophy-card editorial-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 transition-colors duration-200 hover:border-border-accent"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-champagne via-accent to-champagne opacity-75"
                />

                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-accent bg-surface text-accent transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-2xl font-bold text-champagne-text/70">
                      {principle.step}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-foreground">
                    {principle.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-medium text-champagne-text">
                    {principle.subtitle}
                  </p>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted">
                    {principle.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-border-subtle pt-3 text-[11px] leading-relaxed text-muted">
                  {principle.practice}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
