"use client";

import { useRef, useState, type ComponentType, type SVGProps } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Mic2,
  Music2,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { YouTubeIcon } from "@/components/icons/BrandIcons";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import type { CreativeCardItem } from "@/types/portfolio";

const ICON_MAP: Record<CreativeCardItem["iconKey"], ComponentType<SVGProps<SVGSVGElement>>> = {
  kidspro: GraduationCap,
  "magic-bag": WandSparkles,
  corporate: Mic2,
  youtube: YouTubeIcon,
  music: Music2,
};

export function BeyondTechSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCardId, setActiveCardId] = useState<string>(
    t.creativeWorld.items[0]?.id ?? "kidspro"
  );

  useGsapReveal(sectionRef, { selector: ".beyond-card", stagger: 0.08 });

  return (
    <section id="creative-world" ref={sectionRef} className="relative scroll-mt-24 py-20 sm:py-28">
      <div id="ventures" className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-purple-600 dark:text-purple-400">
              <Sparkles className="h-3.5 w-3.5 text-blue-500" />
              {t.creativeWorld.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {t.creativeWorld.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.creativeWorld.subheading}
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 font-mono text-xs font-medium text-purple-700 dark:text-purple-300">
            <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
            {t.creativeWorld.exploreLabel}
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.creativeWorld.items.map((item, idx) => {
            const Icon = ICON_MAP[item.iconKey];
            const isActive = activeCardId === item.id;
            const spanClass = idx === 3 ? "lg:col-span-2" : "";

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveCardId(item.id)}
                whileHover={{ y: -6, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className={`beyond-card ${spanClass} group relative flex flex-col justify-between overflow-hidden rounded-3xl border text-left p-6 sm:p-7 shadow-lg backdrop-blur-xl transition-all duration-300 ${
                  isActive
                    ? "border-purple-500/60 bg-white/95 dark:bg-[#0d193d]/95 ring-1 ring-purple-500/30"
                    : `border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-[#09122b]/80 ${item.borderGlow}`
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accentGradient} opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/40 dark:border-white/15 bg-white/85 dark:bg-[#0b1738]/90 text-blue-600 dark:text-blue-300 shadow-sm transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </span>

                    <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="mt-5 font-mono text-[11px] font-medium uppercase tracking-wider text-purple-700 dark:text-purple-300">
                    {item.tag}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex items-center justify-between border-t border-slate-900/10 dark:border-white/10 pt-3.5 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                  <span>{isActive ? `● ${t.creativeWorld.exploreLabel}` : `0${idx + 1}`}</span>
                  <span className="h-1.5 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-75 transition-all duration-300 group-hover:w-14" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
