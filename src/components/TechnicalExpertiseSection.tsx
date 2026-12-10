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

const ACCENT_TOKENS: Record<
  ExpertiseCategory["accentColor"],
  {
    pillBg: string;
    topLine: string;
    glow: string;
    iconBox: string;
    badge: string;
    ring: string;
    dot: string;
  }
> = {
  blue: {
    pillBg: "from-blue-600/20 to-indigo-600/15",
    topLine: "from-blue-500 via-cyan-400 to-indigo-500",
    glow: "from-blue-500/25 via-cyan-400/15 to-transparent",
    iconBox: "border-blue-500/25 bg-blue-500/10 dark:bg-blue-500/15",
    badge: "text-blue-700 dark:text-cyan-300 bg-blue-500/10 border-blue-500/20",
    ring: "ring-blue-500/60 border-blue-500/50",
    dot: "bg-blue-500 dark:bg-cyan-400",
  },
  cyan: {
    pillBg: "from-cyan-500/20 to-blue-600/15",
    topLine: "from-cyan-400 via-sky-400 to-blue-500",
    glow: "from-cyan-400/25 via-blue-500/15 to-transparent",
    iconBox: "border-cyan-500/25 bg-cyan-500/10 dark:bg-cyan-500/15",
    badge: "text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 border-cyan-500/20",
    ring: "ring-cyan-400/60 border-cyan-400/50",
    dot: "bg-cyan-500 dark:bg-cyan-400",
  },
  purple: {
    pillBg: "from-purple-600/20 to-blue-600/15",
    topLine: "from-indigo-500 via-purple-500 to-cyan-400",
    glow: "from-purple-500/25 via-indigo-500/15 to-transparent",
    iconBox: "border-purple-500/25 bg-purple-500/10 dark:bg-purple-500/15",
    badge: "text-purple-700 dark:text-purple-300 bg-purple-500/10 border-purple-500/20",
    ring: "ring-purple-500/60 border-purple-500/50",
    dot: "bg-purple-500 dark:bg-purple-400",
  },
  violet: {
    pillBg: "from-violet-600/20 to-cyan-500/15",
    topLine: "from-violet-500 via-fuchsia-400 to-cyan-400",
    glow: "from-fuchsia-500/25 via-violet-500/15 to-transparent",
    iconBox: "border-violet-500/25 bg-violet-500/10 dark:bg-violet-500/15",
    badge: "text-violet-700 dark:text-violet-300 bg-violet-500/10 border-violet-500/20",
    ring: "ring-violet-500/60 border-violet-500/50",
    dot: "bg-violet-500 dark:bg-fuchsia-400",
  },
};

interface SkillCardProps {
  skill: ExpertiseSkillItem;
  accentColor: ExpertiseCategory["accentColor"];
  index: number;
  isSelected: boolean;
  onSelect: (id: SkillIconKey) => void;
}

function SkillTechCard({ skill, accentColor, index, isSelected, onSelect }: SkillCardProps) {
  const tokens = ACCENT_TOKENS[accentColor];

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(skill.id)}
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.34, delay: Math.min(index * 0.035, 0.28), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.985 }}
      aria-pressed={isSelected}
      className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 backdrop-blur-md ${
        isSelected
          ? `bg-white dark:bg-[#0b183b] ${tokens.ring} ring-2 shadow-xl shadow-blue-900/15 dark:shadow-blue-950/50`
          : "border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-[#08122d]/85 shadow-sm hover:border-blue-500/40 dark:hover:border-cyan-400/40 hover:shadow-lg hover:shadow-blue-900/10 dark:hover:shadow-cyan-950/30"
      }`}
    >
      {/* Top animated gradient beam */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${tokens.topLine} transition-opacity duration-300 ${
          isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      />

      {/* Ambient radial hover halo */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br ${tokens.glow} blur-xl transition-opacity duration-300 ${
          isSelected ? "opacity-90" : "opacity-0 group-hover:opacity-80"
        }`}
      />

      <div className="relative z-10 flex items-start justify-between gap-2">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${tokens.iconBox}`}
        >
          <TechIcon iconKey={skill.id} className="h-7 w-7" />
        </div>

        <span
          className={`mt-1 inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${tokens.badge}`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${tokens.dot} ${
              isSelected ? "animate-pulse" : ""
            }`}
          />
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="relative z-10 mt-4">
        <h4 className="font-sans text-sm sm:text-[15px] font-bold leading-snug tracking-tight text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-cyan-200 transition-colors">
          {skill.name}
        </h4>
        <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
          {skill.focusTag}
        </p>
      </div>
    </motion.button>
  );
}

function getGridClass(count: number, isFiltered: boolean) {
  if (isFiltered) {
    if (count <= 4) return "grid-cols-2 sm:grid-cols-2 lg:grid-cols-4";
    if (count === 5) return "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";
    if (count === 7) return "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4";
    return "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";
  }
  if (count === 4 || count === 7) {
    return "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4";
  }
  return "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";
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
  const ActiveCategoryIcon = activeCategory ? CATEGORY_ICONS[activeCategory.id] : null;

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
      className="relative scroll-mt-24 overflow-x-clip py-20 sm:py-28"
    >
      {/* Subtle Technology-Themed Ambient Grid & Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          className="absolute inset-0 opacity-[0.35] dark:opacity-[0.22]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.28) 1px, transparent 0)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)",
          }}
        />
        <div className="animate-float-slow absolute -left-24 top-24 h-72 w-72 rounded-full bg-blue-600/12 blur-3xl dark:bg-blue-600/20" />
        <div className="animate-float-reverse absolute -right-24 bottom-16 h-80 w-80 rounded-full bg-purple-600/12 blur-3xl dark:bg-purple-600/20" />
        <div className="absolute left-1/2 top-1/2 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/8 blur-3xl dark:bg-cyan-500/12" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.2em] text-blue-700 dark:border-cyan-400/25 dark:bg-cyan-500/10 dark:text-cyan-300">
            <Cpu className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
            {t.expertise.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {t.expertise.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.expertise.subheading}
          </p>
        </motion.div>

        {/* Professional Expertise Overview Spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-9 overflow-hidden rounded-[1.85rem] border border-slate-900/10 dark:border-white/15 bg-white/85 dark:bg-[#07112b]/88 p-6 sm:p-8 shadow-xl backdrop-blur-xl"
        >
          {/* Animated ambient top highlight line */}
          <div
            aria-hidden="true"
            className="animate-gradient-text pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 opacity-85"
          />

          <AnimatePresence mode="wait">
            {activeCategory ? (
              <motion.div
                key={`overview-${activeCategory.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm">
                      {ActiveCategoryIcon && <ActiveCategoryIcon className="h-3.5 w-3.5" />}
                      {activeCategory.tagline}
                    </span>
                    <span className="rounded-full border border-slate-900/10 dark:border-white/15 bg-slate-100/80 dark:bg-white/5 px-3 py-1 font-mono text-[11px] font-semibold text-slate-700 dark:text-cyan-300">
                      {activeCategory.skills.length} {t.expertise.capabilitiesSuffix}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                    {activeCategory.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {activeCategory.description}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-3 lg:items-end shrink-0">
                  <div className="rounded-2xl border border-blue-500/20 bg-blue-500/8 dark:bg-[#0d1c44]/90 px-4 py-3 text-left lg:text-right">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600 dark:text-cyan-300">
                      {t.expertise.coreStackHighlightsLabel}
                    </div>
                    <div className="mt-1 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {activeCategory.overviewHighlight}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleFilterChange("all")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/15 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-cyan-300"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    {t.expertise.allTabLabel} ({totalSkills})
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="overview-all"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="relative z-10 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-300">
                    <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                    {t.expertise.overviewLabel}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-slate-900 dark:text-white sm:text-[1.85rem]">
                    {t.expertise.overviewHeading}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {t.expertise.overviewSummary}
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {t.expertise.overviewPillars.map((pillar) => {
                    const PillarIcon = CATEGORY_ICONS[pillar.id];
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        onClick={() => handleFilterChange(pillar.id)}
                        className="group flex items-start gap-3 rounded-2xl border border-slate-900/10 dark:border-white/10 bg-slate-50/85 dark:bg-[#0b183a]/80 p-3.5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 dark:hover:border-cyan-400/40 hover:shadow-md"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/15 via-cyan-500/15 to-purple-600/15 text-blue-700 dark:text-cyan-300 transition-transform duration-300 group-hover:scale-110">
                          <PillarIcon className="h-4.5 w-4.5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold uppercase tracking-wide text-slate-900 dark:text-white">
                              {pillar.label}
                            </span>
                            <span className="shrink-0 rounded-full bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-700 dark:text-cyan-300">
                              {pillar.value}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-400">
                            {pillar.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label={t.expertise.heading}
          className="mt-8 flex flex-wrap items-center gap-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === "all"}
            onClick={() => handleFilterChange("all")}
            className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 ${
              activeFilter === "all"
                ? "border-transparent text-white shadow-lg shadow-blue-600/25"
                : "border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-[#09132e]/85 text-slate-700 dark:text-slate-300 hover:border-blue-500/40 hover:text-blue-700 dark:hover:text-cyan-300"
            }`}
          >
            {activeFilter === "all" && (
              <motion.span
                layoutId="skillsFilterIndicator"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-[#0e225c] via-blue-600 to-purple-600"
              />
            )}
            <Layers className="relative z-10 h-4 w-4" />
            <span className="relative z-10">{t.expertise.allTabLabel}</span>
            <span
              className={`relative z-10 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                activeFilter === "all"
                  ? "bg-white/20 text-white"
                  : "bg-slate-900/5 dark:bg-white/10 text-slate-600 dark:text-slate-300"
              }`}
            >
              {totalSkills}
            </span>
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
                className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 ${
                  isSelected
                    ? "border-transparent text-white shadow-lg shadow-blue-600/25"
                    : "border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-[#09132e]/85 text-slate-700 dark:text-slate-300 hover:border-blue-500/40 hover:text-blue-700 dark:hover:text-cyan-300"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skillsFilterIndicator"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-[#0e225c] via-blue-600 to-purple-600"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10">{category.title}</span>
                <span
                  className={`relative z-10 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-slate-900/5 dark:bg-white/10 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {category.skills.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Skill Selection Status / Hint */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
          <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            {selectedSkillMeta ? (
              <span className="inline-flex flex-wrap items-center gap-2 text-blue-700 dark:text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
                <strong>{selectedSkillMeta.skill.name}</strong>
                <span>· {selectedSkillMeta.skill.focusTag}</span>
                <span className="text-slate-400 dark:text-slate-500">
                  ({selectedSkillMeta.category.title})
                </span>
              </span>
            ) : (
              t.expertise.selectedSkillHint
            )}
          </p>
        </div>

        {/* Filtered Category Sections & Technology Cards */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-10"
            >
              {visibleCategories.map((category, categoryIdx) => {
                const CatIcon = CATEGORY_ICONS[category.id];
                const tokens = ACCENT_TOKENS[category.accentColor];
                const isSingleView = activeFilter !== "all";

                return (
                  <div
                    key={category.id}
                    className={`relative rounded-[1.75rem] border border-slate-900/8 dark:border-white/10 bg-white/55 dark:bg-[#071026]/65 p-5 sm:p-7 backdrop-blur-md ${
                      isSingleView ? "shadow-xl" : "shadow-sm"
                    }`}
                  >
                    {/* Category Header Bar */}
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${tokens.iconBox}`}
                        >
                          <CatIcon className="h-5 w-5 text-blue-700 dark:text-cyan-300" />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                              0{t.expertise.categories.findIndex((c) => c.id === category.id) + 1}
                            </span>
                            <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                              {category.title}
                            </h3>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${tokens.badge}`}
                            >
                              {category.skills.length}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {category.tagline}
                          </p>
                        </div>
                      </div>

                      {!isSingleView && categoryIdx >= 0 && (
                        <button
                          type="button"
                          onClick={() => handleFilterChange(category.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-700 dark:text-cyan-300 transition hover:border-blue-500/40 hover:bg-blue-500/10"
                        >
                          {t.expertise.focusLabel}
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      )}
                    </div>

                    {/* Responsive Interactive Technology Cards Grid */}
                    <div
                      className={`grid gap-3.5 sm:gap-4 ${getGridClass(
                        category.skills.length,
                        isSingleView
                      )}`}
                    >
                      {category.skills.map((skill, idx) => (
                        <SkillTechCard
                          key={skill.id}
                          skill={skill}
                          accentColor={category.accentColor}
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
      </div>
    </section>
  );
}
