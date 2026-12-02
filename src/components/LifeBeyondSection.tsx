"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Bike,
  Camera,
  Car,
  Compass,
  Music,
  Sparkles,
  UtensilsCrossed,
  Waves,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import type { LifestyleItem } from "@/types/portfolio";

const LIFESTYLE_ICONS: Record<LifestyleItem["id"], typeof Compass> = {
  travel: Compass,
  driving: Car,
  riding: Bike,
  cooking: UtensilsCrossed,
  dancing: Music,
  swimming: Waves,
  photography: Camera,
};

export function LifeBeyondSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useGsapReveal(sectionRef, { selector: ".lifestyle-card", stagger: 0.07 });

  return (
    <section id="life-beyond" ref={sectionRef} className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
            <Sparkles className="h-3.5 w-3.5 text-purple-500" />
            {t.lifeBeyond.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {t.lifeBeyond.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.lifeBeyond.subheading}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.lifeBeyond.items.map((item, idx) => {
            const Icon = LIFESTYLE_ICONS[item.id];
            const featuredSpan = idx === 0 ? "sm:col-span-2" : "";

            return (
              <motion.article
                key={item.id}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className={`lifestyle-card ${featuredSpan} group relative flex min-h-[235px] flex-col justify-between overflow-hidden rounded-3xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-[#09122b]/85 p-6 shadow-lg backdrop-blur-xl transition-colors duration-300 hover:border-blue-500/45`}
              >
                {/* Visual Backdrop Layer */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-65 transition-transform duration-500 group-hover:scale-105`}
                />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/40 dark:border-white/15 bg-white/85 dark:bg-[#0b1738]/90 text-blue-600 dark:text-blue-300 shadow-sm transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </span>

                  <span className="rounded-full border border-dashed border-slate-900/15 dark:border-white/20 bg-white/60 dark:bg-black/25 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    {item.imageHint}
                  </span>
                </div>

                <div className="relative z-10 mt-8">
                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {item.subtitle}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
