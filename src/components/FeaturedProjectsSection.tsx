"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import { TechIcon } from "@/components/icons/TechIcons";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getLocalizedProjects } from "@/data/locales/projectsTranslations";
import type { PortfolioProjectItem, ProjectFilterId } from "@/types/portfolio";

const FILTER_ICON_KEYS: Partial<
  Record<ProjectFilterId, "native-android" | "native-ios" | "flutter" | "react-native">
> = {
  android: "native-android",
  ios: "native-ios",
  flutter: "flutter",
  "react-native": "react-native",
};

function AnimatedDeviceMockup({
  project,
  screenIndex,
  direction,
  onPrev,
  onNext,
  onSelectIndex,
  prevLabel,
  nextLabel,
  viewScreenAriaPrefix,
  size = "card",
}: {
  project: PortfolioProjectItem;
  screenIndex: number;
  direction: number;
  onPrev: () => void;
  onNext: () => void;
  onSelectIndex: (idx: number) => void;
  prevLabel: string;
  nextLabel: string;
  viewScreenAriaPrefix: string;
  size?: "card" | "modal";
}) {
  const activeScreen = project.screenshots[screenIndex] ?? project.screenshots[0];
  const isModal = size === "modal";

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex w-full items-center justify-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          aria-label={prevLabel}
          className="z-20 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-900/15 dark:border-white/20 bg-white/90 dark:bg-[#081331]/90 text-slate-700 dark:text-slate-200 shadow-md backdrop-blur-md transition hover:scale-105 hover:border-cyan-400/60 hover:text-blue-600 dark:hover:text-cyan-300"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {/* Flagship Portrait Phone Bezel matched to 9:19.5 app screens */}
        <motion.div
          whileHover={isModal ? undefined : { y: -4, scale: 1.015 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className={`relative overflow-hidden rounded-[2rem] border-2 border-slate-700/75 dark:border-cyan-400/30 bg-[#04091a] p-2 shadow-2xl shadow-blue-950/45 ${
            isModal
              ? "h-[416px] w-[198px] sm:h-[468px] sm:w-[222px]"
              : "h-[364px] w-[172px] sm:h-[404px] sm:w-[192px]"
          }`}
        >
          {/* Ambient Cyan-Purple Rim Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-[2.1rem] bg-gradient-to-tr from-blue-500/20 via-transparent to-purple-500/25 opacity-70 blur-sm"
          />

          {/* Top Dynamic Island Speaker Notch */}
          <div className="relative z-20 mx-auto mb-1.5 flex h-3.5 w-14 items-center justify-center gap-1.5 rounded-full bg-black/95 ring-1 ring-white/10">
            <span className="h-1 w-1 rounded-full bg-slate-700" />
            <span className="h-1 w-5 rounded-full bg-slate-800" />
          </div>

          {/* Screen Viewport — uncropped, undistorted */}
          <div className="relative h-[calc(100%-26px)] w-full overflow-hidden rounded-[1.45rem] border border-white/10 bg-[#050b1c]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeScreen.id}
                custom={direction}
                initial={{ opacity: 0, x: direction >= 0 ? 28 : -28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction >= 0 ? -28 : 28 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <Image
                  src={activeScreen.imageSrc}
                  alt={`${project.title} — ${activeScreen.title}`}
                  fill
                  loading="lazy"
                  sizes={isModal ? "230px" : "200px"}
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Home Gesture Bar */}
          <div className="relative z-20 mx-auto mt-1.5 h-1 w-12 rounded-full bg-white/25" />
        </motion.div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label={nextLabel}
          className="z-20 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-900/15 dark:border-white/20 bg-white/90 dark:bg-[#081331]/90 text-slate-700 dark:text-slate-200 shadow-md backdrop-blur-md transition hover:scale-105 hover:border-cyan-400/60 hover:text-blue-600 dark:hover:text-cyan-300"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Screen Title + Dot Indicator */}
      <div className="mt-3 text-center">
        <p className="font-mono text-[11px] font-semibold text-slate-800 dark:text-cyan-200">
          {activeScreen.title}
        </p>
        <div className="mt-1.5 flex items-center justify-center gap-1">
          {project.screenshots.map((shot, idx) => (
            <button
              key={shot.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectIndex(idx);
              }}
              aria-label={shot.title}
              className="flex h-6 min-w-[24px] items-center justify-center rounded-full px-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  idx === screenIndex
                    ? "w-6 bg-gradient-to-r from-cyan-400 to-purple-500"
                    : "w-1.5 bg-slate-400/55 dark:bg-white/30 hover:bg-cyan-400/70"
                }`}
              />
            </button>
          ))}
          <span className="ml-1 font-mono text-[10px] font-semibold text-slate-600 dark:text-cyan-300">
            {String(screenIndex + 1).padStart(2, "0")}/{String(project.screenshots.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Modal Thumbnail Gallery Strip */}
      {isModal && (
        <div
          className={`mt-3.5 grid w-full gap-1.5 ${
            project.screenshots.length === 4 ? "grid-cols-4 max-w-[220px]" : "grid-cols-5"
          }`}
        >
          {project.screenshots.map((shot, idx) => (
              <button
              key={shot.id}
              type="button"
              onClick={() => onSelectIndex(idx)}
              aria-label={`${viewScreenAriaPrefix} ${shot.title}`}
              className={`relative aspect-[9/16] overflow-hidden rounded-lg border transition-all ${
                idx === screenIndex
                  ? "border-cyan-400 ring-2 ring-cyan-400/40 scale-[1.03]"
                  : "border-slate-900/15 dark:border-white/15 opacity-65 hover:opacity-100"
              }`}
            >
              <Image
                src={shot.imageSrc}
                alt={`${project.title} — ${shot.title}`}
                fill
                loading="lazy"
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function StoreLinkPill({
  url,
  platform,
  label,
  pendingNote,
}: {
  url: string | null;
  platform: "android" | "ios";
  label: string;
  pendingNote: string;
}) {
  const iconKey = platform === "android" ? "native-android" : "native-ios";

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-blue-500/35 bg-blue-500/10 px-3.5 py-1.5 text-xs font-semibold text-blue-700 dark:border-cyan-400/35 dark:bg-cyan-500/10 dark:text-cyan-200 transition hover:border-cyan-400 hover:bg-cyan-500/20"
      >
        <TechIcon iconKey={iconKey} className="h-4 w-4" />
        <span>{label}</span>
        <ExternalLink className="h-3 w-3 opacity-80" />
      </a>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-slate-900/15 dark:border-white/15 bg-slate-100/70 dark:bg-white/5 px-3 py-1.5 font-mono text-[10px] text-slate-600 dark:text-slate-300">
      <TechIcon iconKey={iconKey} className="h-3.5 w-3.5" />
      <span>
        {label}: {pendingNote}
      </span>
    </span>
  );
}

export function FeaturedProjectsSection() {
  const { locale, t } = useLanguage();
  const localizedProjects = getLocalizedProjects(locale);
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>("all");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [cardScreenState, setCardScreenState] = useState<
    Record<string, { index: number; direction: number }>
  >({});
  const [modalScreenState, setModalScreenState] = useState<{ index: number; direction: number }>({
    index: 0,
    direction: 1,
  });

  const filteredProjects =
    activeFilter === "all"
      ? localizedProjects
      : localizedProjects.filter((project) => project.filterPlatforms.includes(activeFilter));

  const selectedProject = selectedProjectId
    ? (localizedProjects.find((item) => item.id === selectedProjectId) ?? null)
    : null;
  const selectedScreenCount = selectedProject?.screenshots.length ?? 0;

  const updateCardScreen = (projectId: string, deltaOrIndex: number, isAbsolute = false, total = 5) => {
    setCardScreenState((prev) => {
      const current = prev[projectId]?.index ?? 0;
      const next = isAbsolute ? deltaOrIndex : (current + deltaOrIndex + total) % total;
      const dir = isAbsolute ? (next >= current ? 1 : -1) : deltaOrIndex;
      return { ...prev, [projectId]: { index: next, direction: dir } };
    });
  };

  const stepModalScreen = (delta: number) => {
    if (selectedScreenCount === 0) return;
    setModalScreenState((prev) => ({
      index: (prev.index + delta + selectedScreenCount) % selectedScreenCount,
      direction: delta,
    }));
  };

  const openCaseStudy = (projectId: string) => {
    const startIdx = cardScreenState[projectId]?.index ?? 0;
    setModalScreenState({ index: startIdx, direction: 1 });
    setSelectedProjectId(projectId);
  };

  useEffect(() => {
    if (!selectedProjectId || selectedScreenCount === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProjectId(null);
      if (e.key === "ArrowLeft") {
        setModalScreenState((prev) => ({
          index: (prev.index - 1 + selectedScreenCount) % selectedScreenCount,
          direction: -1,
        }));
      }
      if (e.key === "ArrowRight") {
        setModalScreenState((prev) => ({
          index: (prev.index + 1) % selectedScreenCount,
          direction: 1,
        }));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProjectId, selectedScreenCount]);

  const countForFilter = (filterId: ProjectFilterId) => {
    if (filterId === "all") return localizedProjects.length;
    return localizedProjects.filter((project) => project.filterPlatforms.includes(filterId)).length;
  };

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 overflow-x-clip py-20 sm:py-28"
    >
      {/* Navy/Blue/Cyan/Purple Ambient Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float-slow absolute -left-24 top-12 h-80 w-80 rounded-full bg-blue-600/12 blur-3xl dark:bg-blue-600/20" />
        <div className="animate-float-reverse absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-purple-600/12 blur-3xl dark:bg-purple-600/20" />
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
            <Sparkles className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
            {t.projects.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {t.projects.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.projects.subheading}
          </p>
        </motion.div>

        {/* Interactive Platform / Technology Filter Bar */}
        <div
          role="tablist"
          aria-label={t.projects.heading}
          className="mt-9 flex flex-wrap items-center gap-2.5"
        >
          {t.projects.filters.map((filter) => {
            const isSelected = activeFilter === filter.id;
            const iconKey = FILTER_ICON_KEYS[filter.id];
            const count = countForFilter(filter.id);

            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter.id)}
                className={`relative inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 ${
                  isSelected
                    ? "border-transparent text-white shadow-lg shadow-blue-600/25"
                    : "border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-[#09132e]/85 text-slate-700 dark:text-slate-300 hover:border-blue-500/40 hover:text-blue-700 dark:hover:text-cyan-300"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="projectsFilterPill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-[#0e225c] via-blue-600 to-purple-600"
                  />
                )}
                {iconKey ? (
                  <TechIcon iconKey={iconKey} className="relative z-10 h-4 w-4" />
                ) : (
                  <Layers className="relative z-10 h-4 w-4" />
                )}
                <span className="relative z-10">{filter.label}</span>
                <span
                  className={`relative z-10 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-slate-900/5 dark:bg-white/10 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filtered Projects Grid */}
        <AnimatePresence mode="wait">
          {filteredProjects.length > 0 ? (
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-2"
            >
              {filteredProjects.map((project, idx) => {
                const screenState = cardScreenState[project.id] ?? { index: 0, direction: 1 };
                const totalScreens = project.screenshots.length;

                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.36, delay: idx * 0.06 }}
                    whileHover={{ y: -5 }}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-[#08122d]/88 p-5 sm:p-8 shadow-xl backdrop-blur-xl transition-colors duration-300 hover:border-blue-500/45 dark:hover:border-cyan-400/40"
                  >
                    {/* Top Gradient Accent Bar */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 opacity-75 transition-opacity group-hover:opacity-100"
                    />

                    <div>
                      {/* Device Mockup Stage with Real Screenshots */}
                      <div
                        className={`relative overflow-hidden rounded-2xl border border-slate-900/10 dark:border-white/10 bg-gradient-to-br ${project.accentGradient} px-3 pt-5 pb-5 sm:px-6`}
                      >
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full bg-white/90 dark:bg-[#071029]/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-700 dark:text-cyan-300">
                            {project.platformTag}
                          </span>

                          {/* Platform Availability Pills */}
                          <div className="flex items-center gap-1.5">
                            {project.androidAvailable && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-white/85 dark:bg-[#071029]/90 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                                <TechIcon iconKey="native-android" className="h-3 w-3" />
                                Android
                              </span>
                            )}
                            {project.iosAvailable && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-white/85 dark:bg-[#071029]/90 px-2.5 py-0.5 font-mono text-[10px] font-medium text-sky-700 dark:text-sky-200">
                                <TechIcon iconKey="native-ios" className="h-3 w-3" />
                                iOS
                              </span>
                            )}
                          </div>
                        </div>

                        <AnimatedDeviceMockup
                          project={project}
                          screenIndex={screenState.index}
                          direction={screenState.direction}
                          onPrev={() => updateCardScreen(project.id, -1, false, totalScreens)}
                          onNext={() => updateCardScreen(project.id, 1, false, totalScreens)}
                          onSelectIndex={(i) => updateCardScreen(project.id, i, true, totalScreens)}
                          prevLabel={t.projects.prevScreenLabel}
                          nextLabel={t.projects.nextScreenLabel}
                          viewScreenAriaPrefix={t.projects.viewScreenAriaPrefix}
                          size="card"
                        />
                      </div>

                      {/* Core Project Details & PM Role */}
                      <div className="mt-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                            {project.title}
                          </h3>
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {project.category}
                          </span>
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {project.summary}
                        </p>

                        {/* Role & Responsibilities Snapshot */}
                        <div className="mt-4 rounded-2xl border border-slate-900/8 dark:border-white/10 bg-slate-50/90 dark:bg-[#0b1739]/80 p-4">
                          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:text-cyan-300">
                            <BriefcaseBusiness className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
                            <span>{project.roleTitle}</span>
                          </div>
                          <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {project.responsibilities.slice(0, 2).map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Key Capabilities & Delivery Highlights */}
                        <div className="mt-3.5 space-y-1.5 px-1">
                          <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                            {t.projects.capabilitiesHeading}
                          </div>
                          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                            {project.capabilities.slice(0, 3).map((cap) => (
                              <li key={cap} className="flex items-start gap-2">
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-purple-600 dark:text-purple-400" />
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Footer: Tags, Verified Store Links & Case Study Action */}
                    <div className="mt-6 space-y-4 border-t border-slate-900/10 dark:border-white/10 pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stackTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-slate-900/10 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-700 dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <StoreLinkPill
                            url={project.androidStoreUrl}
                            platform="android"
                            label={t.projects.openPlayStoreLabel}
                            pendingNote={t.projects.storePendingNote}
                          />
                          <StoreLinkPill
                            url={project.iosStoreUrl}
                            platform="ios"
                            label={t.projects.openAppStoreLabel}
                            pendingNote={t.projects.storePendingNote}
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => openCaseStudy(project.id)}
                          className="group/btn inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0e225c] via-blue-600 to-purple-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-600/20 transition-all duration-300 hover:shadow-lg hover:shadow-purple-600/30 hover:brightness-110"
                        >
                          <span>{t.projects.viewCaseStudy}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={`empty-${activeFilter}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
              className="mt-8 rounded-[2rem] border border-dashed border-blue-500/35 bg-white/80 dark:bg-[#08122d]/80 p-8 sm:p-12 text-center shadow-lg backdrop-blur-xl"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-cyan-300">
                {FILTER_ICON_KEYS[activeFilter] ? (
                  <TechIcon iconKey={FILTER_ICON_KEYS[activeFilter]!} className="h-8 w-8" />
                ) : (
                  <Layers className="h-7 w-7" />
                )}
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {t.projects.emptyFilterTitle}
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t.projects.emptyFilterMessage}
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0e225c] via-blue-600 to-purple-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110"
              >
                <Layers className="h-3.5 w-3.5" />
                {t.projects.resetFilterLabel}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Detailed Delivery Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProjectId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] border border-blue-500/30 bg-white dark:bg-[#071028] p-6 sm:p-9 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                aria-label={t.projects.modalClose}
                className="sticky float-right top-0 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 dark:border-white/15 bg-white/90 dark:bg-[#0c1838]/90 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
                {/* Left: Interactive Mobile Mockup + Real Screenshot Gallery */}
                <div className="md:col-span-5 flex flex-col items-center rounded-3xl border border-slate-900/10 dark:border-white/10 bg-gradient-to-br from-blue-600/15 via-indigo-600/10 to-purple-600/15 p-5 sm:p-6">
                  <AnimatedDeviceMockup
                    project={selectedProject}
                    screenIndex={modalScreenState.index}
                    direction={modalScreenState.direction}
                    onPrev={() => stepModalScreen(-1)}
                    onNext={() => stepModalScreen(1)}
                    onSelectIndex={(i) =>
                      setModalScreenState((prev) => ({
                        index: i,
                        direction: i >= prev.index ? 1 : -1,
                      }))
                    }
                    prevLabel={t.projects.prevScreenLabel}
                    nextLabel={t.projects.nextScreenLabel}
                    viewScreenAriaPrefix={t.projects.viewScreenAriaPrefix}
                    size="modal"
                  />

                  <div className="mt-4 w-full rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-[#081330]/85 px-4 py-3 text-center">
                    <div className="font-mono text-[11px] font-semibold text-blue-700 dark:text-cyan-300">
                      {selectedProject.screenshots[modalScreenState.index]?.title}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {selectedProject.screenshots[modalScreenState.index]?.caption}
                    </p>
                  </div>
                </div>

                {/* Right: Delivery Leadership Case Study */}
                <div className="md:col-span-7 space-y-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex rounded-full bg-blue-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-blue-600 dark:text-cyan-300">
                        {selectedProject.platformTag} · {t.projects.modalTitleSuffix}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {selectedProject.category}
                      </span>
                    </div>

                    <h3
                      id="case-study-modal-title"
                      className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white"
                    >
                      {selectedProject.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {selectedProject.summary}
                    </p>
                  </div>

                  {/* Verified App Capabilities */}
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                      {t.projects.capabilitiesHeading}
                    </h4>
                    <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {selectedProject.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2 rounded-xl border border-slate-900/8 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] px-3 py-2"
                        >
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-500" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Role & Responsibilities */}
                  <div className="rounded-2xl border border-slate-900/10 dark:border-white/10 bg-slate-50/90 dark:bg-[#0b183b]/80 p-4">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-cyan-300">
                      <BriefcaseBusiness className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                      <span>{t.projects.roleHeading}</span>
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-slate-800 dark:text-white">
                      {selectedProject.roleTitle}
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {selectedProject.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Key Delivery Highlights */}
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                      {t.projects.highlightsHeading}
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {selectedProject.deliveryHighlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-purple-600 dark:text-purple-400" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tags & Official Store Links */}
                  <div className="grid grid-cols-1 gap-4 border-t border-slate-900/10 dark:border-white/10 pt-4 sm:grid-cols-2">
                    <div>
                      <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                        {t.projects.technologiesLabel}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {selectedProject.stackTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-slate-900/10 dark:border-white/10 bg-slate-100 dark:bg-white/5 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-700 dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                        {t.projects.storesHeading}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <StoreLinkPill
                          url={selectedProject.androidStoreUrl}
                          platform="android"
                          label={t.projects.openPlayStoreLabel}
                          pendingNote={t.projects.storePendingNote}
                        />
                        <StoreLinkPill
                          url={selectedProject.iosStoreUrl}
                          platform="ios"
                          label={t.projects.openAppStoreLabel}
                          pendingNote={t.projects.storePendingNote}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
