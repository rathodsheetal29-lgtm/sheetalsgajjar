"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Cloud,
  Cpu,
  GitMerge,
  Layers,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { TechIcon } from "@/components/icons/TechIcons";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type {
  ExpertiseCategory,
  ExpertiseCategoryId,
  ExpertiseSkillItem,
  SkillIconKey,
} from "@/types/portfolio";

type FilterValue = "all" | ExpertiseCategoryId;

const CATEGORY_ICONS: Record<ExpertiseCategoryId, typeof Smartphone> = {
  mobile: Smartphone,
  cloud: Cloud,
  delivery: GitMerge,
  ai: Sparkles,
};

function getCompactGridClass(category: ExpertiseCategory) {
  // Desktop 5-col for 10 items (5x2), 5 items (5x1), 7 items (5+2); balanced 4-col for 4 AI items
  // Tablet strictly 3 columns (`md:grid-cols-3`); Mobile strictly 2 columns (`grid-cols-2`)
  if (category.skills.length === 4) {
    return "grid-cols-2 md:grid-cols-3 lg:grid-cols-4";
  }
  return "grid-cols-2 md:grid-cols-3 lg:grid-cols-5";
}

interface CompactSkillTileProps {
  skill: ExpertiseSkillItem;
  index: number;
  isSelected: boolean;
  onSelect: (id: SkillIconKey) => void;
}

function CompactSkillTile({
  skill,
  index,
  isSelected,
  onSelect,
}: CompactSkillTileProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(skill.id)}
      aria-pressed={isSelected}
      title={`${skill.name} — ${skill.focusTag}`}
      className={`group relative flex h-[104px] w-full flex-col justify-between rounded-xl border p-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        isSelected
          ? "border-[#10B981]/80 bg-[#1D5143]/[0.08] ring-1 ring-[#10B981]/50 dark:border-[#B9A477] dark:bg-[#163B32]"
          : "border-border-subtle bg-card hover:border-[#2A7B67]/60 hover:bg-[#1D5143]/[0.04] dark:hover:border-[#B9A477]/55 dark:hover:bg-[#163B32]/85"
      }`}
    >
      {/* Top Row: Compact Consistent Icon + Subtle Index */}
      <div className="flex items-center justify-between gap-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface transition-transform duration-200 group-hover:scale-105">
          <TechIcon iconKey={skill.id} className="h-4.5 w-4.5" />
        </span>

        <span
          className={`font-mono text-[10px] font-semibold transition-colors ${
            isSelected
              ? "text-champagne-text"
              : "text-muted/75 group-hover:text-champagne-text"
          }`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Bottom Row: Clear Label + Hover/Click Description Reveal */}
      <div className="min-w-0">
        <h4 className="truncate font-sans text-xs sm:text-[13px] font-bold leading-snug tracking-tight text-foreground group-hover:text-champagne-text">
          {skill.name}
        </h4>
        <p
          className={`mt-0.5 truncate font-mono text-[10px] leading-tight transition-opacity duration-200 ${
            isSelected
              ? "text-champagne-text opacity-100"
              : "text-muted opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
          }`}
        >
          {skill.focusTag}
        </p>
      </div>
    </button>
  );
}

export function TechnicalExpertiseSection() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [selectedSkillId, setSelectedSkillId] = useState<SkillIconKey | null>(null);

  const totalSkills = t.expertise.categories.reduce(
    (sum, category) => sum + category.skills.length,
    0
  );

  const activeCategory =
    activeFilter === "all"
      ? null
      : (t.expertise.categories.find((cat) => cat.id === activeFilter) ?? null);

  const visibleCategories = activeCategory ? [activeCategory] : t.expertise.categories;

  const selectedSkillMeta = selectedSkillId
    ? t.expertise.categories
        .flatMap((cat) => cat.skills.map((skill) => ({ skill, category: cat })))
        .find((item) => item.skill.id === selectedSkillId) ?? null
    : null;

  const handleFilterChange = (nextFilter: FilterValue) => {
    setActiveFilter(nextFilter);
    setSelectedSkillId(null);
  };

  const handleSelectSkill = (id: SkillIconKey) => {
    setSelectedSkillId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="skills"
      className="relative scroll-mt-20 overflow-x-clip border-y border-border-subtle bg-surface py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Header + Subtle Filter Bar */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-text">
              <Cpu className="h-3.5 w-3.5 text-champagne" />
              {t.expertise.eyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {t.expertise.heading}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {t.expertise.subheading}
            </p>
          </div>

          {/* Subtle Category Filter Tabs */}
          <div
            role="tablist"
            aria-label={t.expertise.heading}
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === "all"}
              onClick={() => handleFilterChange("all")}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                activeFilter === "all"
                  ? "border-accent bg-accent text-accent-ink shadow-xs"
                  : "border-border-subtle bg-card text-muted hover:border-border-accent hover:text-foreground"
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>{t.expertise.allTabLabel}</span>
              <span className="font-mono text-[10px] opacity-80">{totalSkills}</span>
            </button>

            {t.expertise.categories.map((category) => {
              const Icon = CATEGORY_ICONS[category.id];
              const isSelected = activeFilter === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(category.id)}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "border-accent bg-accent text-accent-ink shadow-xs"
                      : "border-border-subtle bg-card text-muted hover:border-border-accent hover:text-foreground"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{category.title}</span>
                  <span className="font-mono text-[10px] opacity-80">
                    {category.skills.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Description Strip (Hover/Click Readout or Subtle Focus Info) */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-2.5">
          <p className="font-mono text-[11px] text-muted">
            {selectedSkillMeta ? (
              <span className="inline-flex flex-wrap items-center gap-2 text-champagne-text">
                <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
                <strong>{selectedSkillMeta.skill.name}</strong>
                <span>· {selectedSkillMeta.skill.focusTag}</span>
                <span className="text-muted">({selectedSkillMeta.category.title})</span>
              </span>
            ) : activeCategory ? (
              <span className="text-foreground">
                <strong className="text-champagne-text">{activeCategory.overviewHighlight}</strong>
                {" · "}
                <span className="text-muted">{activeCategory.description}</span>
              </span>
            ) : (
              t.expertise.selectedSkillHint
            )}
          </p>

          {activeCategory && (
            <button
              type="button"
              onClick={() => handleFilterChange("all")}
              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-champagne-text hover:underline"
            >
              <span>{t.expertise.allTabLabel}</span>
              <span>({totalSkills})</span>
            </button>
          )}
        </div>

        {/* Compact Category Blocks */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            role="tabpanel"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-4 space-y-4"
          >
            {visibleCategories.map((category) => {
              const CatIcon = CATEGORY_ICONS[category.id];
              const isSingleView = activeFilter !== "all";
              const categoryIndex =
                t.expertise.categories.findIndex((c) => c.id === category.id) + 1;

              return (
                <div
                  key={category.id}
                  className="editorial-card rounded-xl p-4 sm:p-5"
                >
                  {/* Single Compact Header Row: Title · Subtitle · Count · Subtle Focus View */}
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-2.5">
                    <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border-accent bg-surface text-accent">
                        <CatIcon className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-champagne-text">
                        0{categoryIndex}
                      </span>
                      <h3 className="font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
                        {category.title}
                      </h3>
                      <span className="hidden sm:inline text-xs text-muted">
                        · {category.tagline}
                      </span>
                      <span className="rounded-md border border-border-subtle bg-surface px-1.5 py-0.5 font-mono text-[10px] font-semibold text-champagne-text">
                        {category.skills.length}
                      </span>
                    </div>

                    {!isSingleView && (
                      <button
                        type="button"
                        onClick={() => handleFilterChange(category.id)}
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium text-muted transition-colors hover:bg-surface hover:text-champagne-text"
                      >
                        <span>{t.expertise.focusLabel}</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>

                  {/* Responsive Dense Grid: 5-col Desktop (5x2 for Mobile), 3-col Tablet, 2-col Mobile */}
                  <div className={`grid gap-2.5 sm:gap-3 ${getCompactGridClass(category)}`}>
                    {category.skills.map((skill, idx) => (
                      <CompactSkillTile
                        key={skill.id}
                        skill={skill}
                        index={idx}
                        isSelected={selectedSkillId === skill.id}
                        onSelect={handleSelectSkill}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
