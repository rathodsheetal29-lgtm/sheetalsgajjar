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
    <div className="flex flex-col items-center w-full">
      <div className="relative flex w-full items-center justify-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          aria-label={prevLabel}
          className="z-20 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-card text-foreground shadow-sm transition-colors hover:border-border-accent hover:text-champagne-text"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {/* Flagship Editorial Portrait Frame */}
        <motion.div
          whileHover={isModal ? undefined : { y: -4 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className={`relative overflow-hidden rounded-[2rem] border-2 border-border-accent bg-[#0D211C] p-2 shadow-2xl ${
            isModal
              ? "h-[430px] w-[206px] sm:h-[470px] sm:w-[224px]"
              : "h-[395px] w-[190px] sm:h-[440px] sm:w-[212px]"
          }`}
        >
          {/* Speaker Notch */}
          <div className="relative z-20 mx-auto mb-1.5 flex h-3.5 w-14 items-center justify-center gap-1.5 rounded-full bg-black/90 ring-1 ring-white/10">
            <span className="h-1 w-1 rounded-full bg-[#B9A477]/60" />
            <span className="h-1 w-5 rounded-full bg-[#163B32]" />
          </div>

          <div className="relative h-[calc(100%-26px)] w-full overflow-hidden rounded-[1.45rem] border border-[#E9DFC9]/10 bg-[#091814]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeScreen.id}
                custom={direction}
                initial={{ opacity: 0, x: direction >= 0 ? 24 : -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction >= 0 ? -24 : 24 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <Image
                  src={activeScreen.imageSrc}
                  alt={`${project.title} — ${activeScreen.title}`}
                  fill
                  loading="lazy"
                  sizes={isModal ? "230px" : "220px"}
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative z-20 mx-auto mt-1.5 h-1 w-12 rounded-full bg-[#E9DFC9]/30" />
        </motion.div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label={nextLabel}
          className="z-20 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-card text-foreground shadow-sm transition-colors hover:border-border-accent hover:text-champagne-text"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Screen Title + Thumbnail Strip */}
      <div className="mt-4 w-full text-center">
        <p className="font-mono text-[11px] font-semibold text-champagne-text">
          {activeScreen.title}{" "}
          <span className="ml-1 text-muted">
            ({String(screenIndex + 1).padStart(2, "0")}/
            {String(project.screenshots.length).padStart(2, "0")})
          </span>
        </p>

        <div className="mx-auto mt-3 flex flex-wrap items-center justify-center gap-2">
          {project.screenshots.map((shot, idx) => (
            <button
              key={shot.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectIndex(idx);
              }}
              aria-label={`${viewScreenAriaPrefix} ${shot.title}`}
              className={`relative h-12 w-7 overflow-hidden rounded-md border transition-all ${
                idx === screenIndex
                  ? "border-accent ring-2 ring-champagne/40 scale-105 opacity-100"
                  : "border-border-subtle opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={shot.imageSrc}
                alt={`${project.title} — ${shot.title}`}
                fill
                loading="lazy"
                sizes="36px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>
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
        className="inline-flex items-center gap-2 rounded-full border border-border-accent bg-surface px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-accent hover:text-accent-ink"
      >
        <TechIcon iconKey={iconKey} className="h-4 w-4" />
        <span>{label}</span>
        <ExternalLink className="h-3 w-3 opacity-80" />
      </a>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-border-subtle bg-surface px-3 py-1.5 font-mono text-[10px] text-muted">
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
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-champagne-text">
            <Sparkles className="h-3.5 w-3.5 text-champagne" />
            {t.projects.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {t.projects.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">{t.projects.subheading}</p>
        </motion.div>

        {/* Interactive Platform Filter Bar */}
        <div
          role="tablist"
          aria-label={t.projects.heading}
          className="mt-9 flex flex-wrap items-center gap-2.5"
        >
          {t.projects.filters
            .filter((filter) => filter.id === "all" || countForFilter(filter.id) > 0)
            .map((filter) => {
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
                      ? "border-transparent text-accent-ink shadow-sm"
                      : "border-border-subtle bg-card text-muted hover:border-border-accent hover:text-foreground"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projectsFilterPill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 -z-0 rounded-full bg-accent"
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
                      isSelected ? "bg-background/15" : "bg-surface text-muted"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
        </div>

        {/* Alternating Wide Editorial Case Study Showcases (Screenshot-First) */}
        <AnimatePresence mode="wait">
          {filteredProjects.length > 0 ? (
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mt-10 space-y-8"
            >
              {filteredProjects.map((project, idx) => {
                const screenState = cardScreenState[project.id] ?? { index: 0, direction: 1 };
                const totalScreens = project.screenshots.length;
                const reverseOnDesktop = idx % 2 === 1;

                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, delay: idx * 0.06 }}
                    className="editorial-card group relative overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-10 transition-colors duration-300 hover:border-border-accent"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-champagne via-accent to-champagne opacity-70"
                    />

                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                      {/* Visual App Screenshot Stage (Elevated Priority) */}
                      <div
                        className={`lg:col-span-5 flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6 ${
                          reverseOnDesktop ? "lg:order-2" : ""
                        }`}
                      >
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-md border border-border-accent bg-card px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-champagne-text">
                            {project.platformTag}
                          </span>

                          <div className="flex items-center gap-1.5">
                            {project.androidAvailable && (
                              <span className="inline-flex items-center gap-1 rounded-md border border-border-subtle bg-card px-2 py-0.5 font-mono text-[10px] font-medium text-foreground">
                                <TechIcon iconKey="native-android" className="h-3 w-3" />
                                Android
                              </span>
                            )}
                            {project.iosAvailable && (
                              <span className="inline-flex items-center gap-1 rounded-md border border-border-subtle bg-card px-2 py-0.5 font-mono text-[10px] font-medium text-foreground">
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

                      {/* Editorial Story & Delivery Contribution */}
                      <div className={`lg:col-span-7 flex flex-col justify-between ${reverseOnDesktop ? "lg:order-1" : ""}`}>
                        <div>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-champagne-text">
                              0{idx + 1} · {project.category}
                            </span>
                          </div>

                          <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            {project.title}
                          </h3>

                          <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                            {project.summary}
                          </p>

                          {/* Role & Contribution */}
                          <div className="mt-6 rounded-xl border border-border-subtle bg-surface p-4 sm:p-5">
                            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-champagne-text">
                              <BriefcaseBusiness className="h-3.5 w-3.5 text-accent" />
                              <span>{project.roleTitle}</span>
                            </div>
                            <p className="mt-2 text-xs sm:text-sm font-medium leading-relaxed text-foreground">
                              <span className="font-mono text-[10px] uppercase tracking-wider text-champagne-text">
                                {t.projects.contributionHeading}:{" "}
                              </span>
                              {project.contribution}
                            </p>
                            <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-muted">
                              {project.responsibilities.slice(0, 2).map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Learning Note */}
                          <div className="mt-3.5 border-l-2 border-champagne pl-3.5 text-xs sm:text-sm leading-relaxed text-muted">
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-champagne-text">
                              {t.projects.learningHeading}:{" "}
                            </span>
                            {project.learning}
                          </div>
                        </div>

                        {/* Stack, Store Links & Case Study Trigger */}
                        <div className="mt-6 space-y-4 border-t border-border-subtle pt-5">
                          <div className="flex flex-wrap gap-1.5">
                            {project.stackTags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-border-subtle bg-surface px-2.5 py-1 font-mono text-[10px] font-medium text-muted"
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
                              className="group/btn inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-accent-ink shadow-sm transition-opacity hover:opacity-90"
                            >
                              <span>{t.projects.viewCaseStudy}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                            </button>
                          </div>
                        </div>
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
              className="editorial-card mt-8 rounded-2xl border-dashed p-8 sm:p-12 text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-surface text-accent">
                {FILTER_ICON_KEYS[activeFilter] ? (
                  <TechIcon iconKey={FILTER_ICON_KEYS[activeFilter]!} className="h-8 w-8" />
                ) : (
                  <Layers className="h-7 w-7" />
                )}
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-foreground">
                {t.projects.emptyFilterTitle}
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted">
                {t.projects.emptyFilterMessage}
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-accent-ink"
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#091814]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-card relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl p-6 sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                aria-label={t.projects.modalClose}
                className="sticky float-right top-0 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-surface text-foreground hover:border-border-accent"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
                <div className="md:col-span-5 flex flex-col items-center rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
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

                  <div className="mt-4 w-full rounded-xl border border-border-subtle bg-card px-4 py-3 text-center">
                    <div className="font-mono text-[11px] font-semibold text-champagne-text">
                      {selectedProject.screenshots[modalScreenState.index]?.title}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">
                      {selectedProject.screenshots[modalScreenState.index]?.caption}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-7 space-y-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex rounded-md border border-border-accent bg-surface px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-champagne-text">
                        {selectedProject.platformTag} · {t.projects.modalTitleSuffix}
                      </span>
                      <span className="font-mono text-[11px] text-muted">
                        {selectedProject.category}
                      </span>
                    </div>

                    <h3
                      id="case-study-modal-title"
                      className="mt-3 font-display text-3xl font-bold text-foreground"
                    >
                      {selectedProject.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {selectedProject.summary}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                      {t.projects.capabilitiesHeading}
                    </h4>
                    <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-xs leading-relaxed text-muted">
                      {selectedProject.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2 rounded-lg border border-border-subtle bg-surface px-3 py-2"
                        >
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-border-subtle bg-surface p-4">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-champagne-text">
                      <BriefcaseBusiness className="h-4 w-4 text-accent" />
                      <span>{t.projects.roleHeading}</span>
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-foreground">
                      {selectedProject.roleTitle}
                    </p>
                    <p className="mt-2 rounded-lg border border-border-accent bg-card px-3 py-2 text-xs leading-relaxed text-foreground">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-champagne-text">
                        {t.projects.contributionHeading}:{" "}
                      </span>
                      {selectedProject.contribution}
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-muted">
                      {selectedProject.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-border-subtle bg-surface p-4">
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-champagne-text">
                        {t.projects.challengesHeading}
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted">
                        {selectedProject.challenges.map((ch) => (
                          <li key={ch} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{ch}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-border-accent bg-surface p-4">
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-champagne-text">
                        {t.projects.learningHeading}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-foreground">
                        {selectedProject.learning}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                      {t.projects.highlightsHeading}
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted">
                      {selectedProject.deliveryHighlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-text" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 gap-4 border-t border-border-subtle pt-4 sm:grid-cols-2">
                    <div>
                      <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                        {t.projects.technologiesLabel}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {selectedProject.stackTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-border-subtle bg-surface px-2.5 py-1 font-mono text-[10px] font-medium text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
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
