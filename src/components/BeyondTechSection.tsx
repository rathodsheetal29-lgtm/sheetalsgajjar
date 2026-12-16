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
      id="creative-lab"
      className="relative scroll-mt-24 overflow-x-clip border-t border-border-subtle bg-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Expressive Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-champagne-text">
              <Sparkles className="h-3.5 w-3.5 text-champagne" />
              {t.creativeWorld.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem]">
              {t.creativeWorld.headingPrefix}{" "}
              <span className="text-champagne-text">{t.creativeWorld.headingHighlight}</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg font-medium leading-relaxed text-muted">
              &ldquo;{t.creativeWorld.subheading}&rdquo;
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border-accent bg-card px-4 py-1.5 font-mono text-xs font-medium text-champagne-text">
            <span className="h-2 w-2 rounded-full bg-champagne" />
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
                ? "border-transparent text-accent-ink shadow-sm"
                : "border-border-subtle bg-card text-muted hover:border-border-accent hover:text-foreground"
            }`}
          >
            {selectedVentureId === null && (
              <motion.span
                layoutId="creativeNavPill"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="absolute inset-0 -z-0 rounded-full bg-accent"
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
                    ? "border-transparent text-white shadow-sm"
                    : "border-border-subtle bg-card text-muted hover:border-border-accent hover:text-foreground"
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

        {/* Asymmetric Creative Gallery OR Expanded Venture Showcase */}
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
              transition={{ duration: 0.26 }}
              className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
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
