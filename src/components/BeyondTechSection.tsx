"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Layers, Sparkles } from "lucide-react";
import {
  CREATIVE_VENTURE_ICONS,
  CreativeVentureCard,
} from "@/components/creative/CreativeVentureCard";
import { CreativeVentureShowcase } from "@/components/creative/CreativeVentureShowcase";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getLocalizedCreativeVentures } from "@/data/locales/creativeTranslations";
import type { CreativeVentureId } from "@/types/portfolio";

export function BeyondTechSection() {
  const { locale, t } = useLanguage();
  const ventures = getLocalizedCreativeVentures(locale);
  const [selectedVentureId, setSelectedVentureId] = useState<CreativeVentureId | null>(null);

  const selectedVenture = selectedVentureId
    ? (ventures.find((v) => v.id === selectedVentureId) ?? null)
    : null;

  return (
    <section
      id="creative-world"
      className="relative scroll-mt-24 overflow-x-clip py-20 sm:py-28"
    >
      {/* Playful Creative Aurora Orbs (Cyan, Fuchsia, Amber, Purple on Navy foundation) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float-slow absolute -left-24 top-16 h-80 w-80 rounded-full bg-fuchsia-500/14 blur-3xl dark:bg-fuchsia-600/20" />
        <div className="animate-float-reverse absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-cyan-500/14 blur-3xl dark:bg-cyan-500/18" />
        <div className="absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl dark:bg-purple-600/20" />
      </div>

      <div id="ventures" className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
        {/* Cinematic Main Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-gradient-to-r from-blue-500/10 via-fuchsia-500/10 to-amber-500/10 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.2em] text-purple-700 dark:text-fuchsia-300">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              {t.creativeWorld.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {t.creativeWorld.headingPrefix}{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
                {t.creativeWorld.headingHighlight}
              </span>
            </h2>
            <p className="mt-3 text-base sm:text-lg font-medium leading-relaxed text-slate-600 dark:text-slate-300">
              &ldquo;{t.creativeWorld.subheading}&rdquo;
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 font-mono text-xs font-medium text-purple-700 dark:text-purple-200">
            <span className="h-2 w-2 rounded-full bg-fuchsia-400 animate-pulse" />
            {t.creativeWorld.exploreLabel} · {ventures.length} {t.creativeWorld.chaptersSuffix}
          </span>
        </motion.div>

        {/* Category Navigation Strip */}
        <div
          role="tablist"
          aria-label={t.creativeWorld.heading}
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedVentureId === null}
            onClick={() => setSelectedVentureId(null)}
            className={`relative inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
              selectedVentureId === null
                ? "border-transparent text-white shadow-lg shadow-purple-600/25"
                : "border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-[#09132e]/85 text-slate-700 dark:text-slate-300 hover:border-fuchsia-400/50"
            }`}
          >
            {selectedVentureId === null && (
              <motion.span
                layoutId="creativeNavPill"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-blue-600 via-fuchsia-600 to-amber-500"
              />
            )}
            <Layers className="relative z-10 h-3.5 w-3.5" />
            <span className="relative z-10">{t.creativeWorld.allTabLabel}</span>
          </button>

          {ventures.map((venture) => {
            const Icon = CREATIVE_VENTURE_ICONS[venture.iconKey];
            const isSelected = selectedVentureId === venture.id;

            return (
              <button
                key={venture.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedVentureId(venture.id)}
                className={`relative inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isSelected
                    ? "border-transparent text-white shadow-lg shadow-purple-600/25"
                    : "border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-[#09132e]/85 text-slate-700 dark:text-slate-300 hover:border-fuchsia-400/50"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="creativeNavPill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className={`absolute inset-0 -z-0 rounded-full bg-gradient-to-r ${venture.pillGradient}`}
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{venture.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Switch: Bento Grid OR Detailed Showcase */}
        <AnimatePresence mode="wait">
          {selectedVenture ? (
            <CreativeVentureShowcase
              key={selectedVenture.id}
              venture={selectedVenture}
              allVentures={ventures}
              onBack={() => setSelectedVentureId(null)}
              onSelectVenture={(id) => setSelectedVentureId(id)}
              backLabel={t.creativeWorld.backToWorldLabel}
              watchLabel={t.creativeWorld.watchVideoLabel}
            />
          ) : (
            <motion.div
              key="creative-universe-overview"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12"
            >
              {ventures.map((venture, idx) => (
                <CreativeVentureCard
                  key={venture.id}
                  venture={venture}
                  index={idx}
                  exploreCta={t.creativeWorld.exploreCta}
                  onExplore={(id) => setSelectedVentureId(id)}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
