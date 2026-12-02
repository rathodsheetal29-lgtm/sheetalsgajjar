"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cloud, GitMerge, Smartphone, Sparkles, Users } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import type { ExpertiseCategory } from "@/types/portfolio";

const CATEGORY_ICONS: Record<ExpertiseCategory["id"], typeof Smartphone> = {
  mobile: Smartphone,
  cloud: Cloud,
  delivery: GitMerge,
  leadership: Users,
};

export function TechnicalExpertiseSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<ExpertiseCategory["id"]>("mobile");

  useGsapReveal(sectionRef, { selector: ".expertise-reveal", stagger: 0.08 });

  const activeCategory =
    t.expertise.categories.find((cat) => cat.id === activeTab) ?? t.expertise.categories[0];
  const ActiveIcon = CATEGORY_ICONS[activeCategory.id];

  return (
    <section id="skills" ref={sectionRef} className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl expertise-reveal">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
            <Sparkles className="h-3.5 w-3.5 text-purple-500" />
            {t.expertise.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {t.expertise.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.expertise.subheading}
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div
          role="tablist"
          aria-label={t.expertise.heading}
          className="expertise-reveal mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {t.expertise.categories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];
            const isSelected = category.id === activeTab;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(category.id)}
                className={`group relative flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-blue-500/60 bg-gradient-to-br from-[#0e225c] via-blue-700 to-purple-700 text-white shadow-lg shadow-blue-600/20"
                    : "border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-[#0a132c]/80 text-slate-800 dark:text-slate-200 hover:border-blue-500/40"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                    isSelected
                      ? "bg-white/15 text-white"
                      : "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold">{category.title}</div>
                  <div
                    className={`truncate font-mono text-[10px] ${
                      isSelected ? "text-blue-100" : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {category.tagline}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Detail Panel */}
        <div className="expertise-reveal mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory.id}
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="relative overflow-hidden rounded-[2rem] border border-slate-900/10 dark:border-white/15 bg-white/85 dark:bg-[#091330]/85 p-6 sm:p-10 shadow-xl backdrop-blur-xl"
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${activeCategory.accentGradient} opacity-45`}
              />

              <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md">
                    <ActiveIcon className="h-6 w-6" />
                  </div>
                  <p className="mt-4 font-mono text-xs uppercase tracking-widest text-blue-600 dark:text-blue-300">
                    {activeCategory.tagline}
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-bold text-slate-900 dark:text-white">
                    {activeCategory.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {activeCategory.description}
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeCategory.skills.map((skill, idx) => (
                    <motion.div
                      key={skill}
                      whileHover={{ y: -2, scale: 1.01 }}
                      transition={{ type: "spring", stiffness: 320, damping: 20 }}
                      className="flex items-center justify-between rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-[#060d24]/85 px-4 py-3.5 shadow-sm"
                    >
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {skill}
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-purple-600 dark:text-purple-300">
                        0{idx + 1}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
