"use client";

import { useEffect, useState, type ComponentType, type SVGProps } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Crown,
  Layers,
  Lock,
  MapPin,
  Play,
  RotateCcw,
  Route,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";
import type { CareerFocusTile, CareerMilestone } from "@/data/careerJourney";
import { getLocalizedCareerMilestones } from "@/data/locales/careerTranslations";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SheetalJourneyAvatar } from "@/components/SheetalJourneyAvatar";
import { CityLandmark } from "@/components/CityLandmarks";

type ViewMode = "intro" | "chapter" | "full";

const TILE_ICONS: Record<CareerFocusTile["iconKey"], ComponentType<SVGProps<SVGSVGElement>>> = {
  smartphone: Smartphone,
  code: Code2,
  layers: Layers,
  cpu: Cpu,
  users: Users,
  briefcase: Briefcase,
};

const BG_PARTICLES = [
  { top: "14%", left: "9%", size: "h-1.5 w-1.5", color: "bg-cyan-400/55", delay: 0 },
  { top: "24%", left: "86%", size: "h-2 w-2", color: "bg-purple-400/45", delay: 0.5 },
  { top: "52%", left: "6%", size: "h-1.5 w-1.5", color: "bg-blue-400/50", delay: 1.1 },
  { top: "68%", left: "91%", size: "h-1.5 w-1.5", color: "bg-cyan-300/50", delay: 0.3 },
  { top: "82%", left: "22%", size: "h-1 w-1", color: "bg-purple-300/55", delay: 0.9 },
];

const CARD_ACCENTS: Record<CareerMilestone["accentColor"], string> = {
  cyan: "border-cyan-400/50 shadow-[0_0_38px_rgba(34,211,238,0.18)]",
  blue: "border-blue-400/50 shadow-[0_0_38px_rgba(59,130,246,0.2)]",
  indigo: "border-indigo-400/50 shadow-[0_0_38px_rgba(99,102,241,0.2)]",
  purple: "border-purple-400/55 shadow-[0_0_40px_rgba(168,85,247,0.24)]",
  gold: "border-amber-400/70 shadow-[0_0_42px_rgba(251,191,36,0.22),0_0_30px_rgba(168,85,247,0.25)]",
};

function CareerInfoCard({
  milestone,
  currentChapterLabel,
}: {
  milestone: CareerMilestone;
  currentChapterLabel: string;
}) {
  const isFinal = Boolean(milestone.isCurrentChapter);

  return (
    <div
      className={`relative overflow-hidden rounded-[1.75rem] border p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 ${
        isFinal
          ? "bg-gradient-to-br from-white/95 via-blue-50/85 to-purple-50/90 dark:from-[#0f1742]/92 dark:via-[#0b1338]/92 dark:to-[#1e1042]/92"
          : "bg-white/90 dark:bg-[#091234]/88"
      } ${CARD_ACCENTS[milestone.accentColor]}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-12 h-36 w-36 rounded-full bg-cyan-400/20 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -bottom-12 h-40 w-40 rounded-full bg-purple-500/20 blur-2xl"
      />

      {/* Top Meta Row: Glowing Year + Animated Location Pin */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-2xl border border-cyan-400/35 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white shadow-[0_0_18px_rgba(56,189,248,0.25)]">
            <Calendar className="h-5 w-5 text-blue-600 dark:text-cyan-300" />
            <span>{milestone.year}</span>
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-purple-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-purple-800 dark:text-purple-200">
            <motion.span
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex"
            >
              <MapPin className="h-3.5 w-3.5 text-purple-500 dark:text-purple-300" />
            </motion.span>
            <span>{milestone.location}</span>
          </span>
        </div>

        {isFinal && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-gradient-to-r from-amber-400/20 to-purple-500/25 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-200">
            <Crown className="h-3 w-3 text-amber-500 dark:text-amber-300" />
            {currentChapterLabel}
          </span>
        )}
      </div>

      {/* Designation Title */}
      <motion.h3
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative z-10 mt-5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight"
      >
        <span>{milestone.designationPrefix} </span>
        <span className="bg-gradient-to-r from-purple-600 via-fuchsia-500 to-cyan-500 dark:from-purple-400 dark:via-fuchsia-400 dark:to-cyan-300 bg-clip-text text-transparent">
          {milestone.designationHighlight}
        </span>
      </motion.h3>

      {milestone.company && (
        <div className="relative z-10 mt-2 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-cyan-300">
          <Building2 className="h-4 w-4 shrink-0" />
          <span>{milestone.company}</span>
        </div>
      )}

      <p className="relative z-10 mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
        {milestone.description}
      </p>

      {/* Bottom Role Focus Tiles & City Landmark Accent */}
      <div className="relative z-10 mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid flex-1 grid-cols-3 gap-2.5 sm:gap-3">
          {milestone.focusTiles.map((tile) => {
            const TileIcon = TILE_ICONS[tile.iconKey];
            return (
              <div
                key={tile.label}
                className="flex flex-col items-center justify-center rounded-2xl border border-slate-900/10 dark:border-white/15 bg-slate-100/80 dark:bg-[#050b24]/75 px-2 py-3 text-center"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/25 text-blue-600 dark:text-cyan-300">
                  <TileIcon className="h-4 w-4" />
                </span>
                <span className="mt-2 font-mono text-[10px] sm:text-[11px] font-medium text-slate-700 dark:text-slate-200">
                  {tile.label}
                </span>
              </div>
            );
          })}
        </div>

        <div className="hidden sm:flex shrink-0 flex-col items-center pl-2">
          <CityLandmark
            variant={milestone.landmarkVariant}
            illuminated
            isActive
            isFinal={isFinal}
          />
          <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 dark:text-cyan-300/80">
            {milestone.city}
          </span>
        </div>
      </div>
    </div>
  );
}

export function CareerTimelineSection() {
  const { locale, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const milestones = getLocalizedCareerMilestones(locale);
  const finalIndex = milestones.length - 1;

  // Initial state: ONLY cinematic introduction & START MY JOURNEY (no career cards shown)
  const [viewMode, setViewMode] = useState<ViewMode>("intro");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [maxUnlockedIndex, setMaxUnlockedIndex] = useState<number>(0);
  const [slideDirection, setSlideDirection] = useState<number>(1);
  const [evolutionStep, setEvolutionStep] = useState<number>(0);
  const [isEvolutionPlaying, setIsEvolutionPlaying] = useState<boolean>(false);

  const currentMilestone = milestones[activeIndex] ?? milestones[0];
  const progressPercent = (activeIndex / (milestones.length - 1)) * 100;
  const evolutionRoutePercent = (evolutionStep / Math.max(1, finalIndex)) * 100;

  // Sequentially progress through all 5 career stages (left to right) inside Full Journey
  useEffect(() => {
    if (viewMode !== "full" || !isEvolutionPlaying || prefersReducedMotion) {
      return;
    }

    if (evolutionStep >= finalIndex) {
      const doneTimer = window.setTimeout(() => {
        setIsEvolutionPlaying(false);
      }, 450);
      return () => window.clearTimeout(doneTimer);
    }

    const stepTimer = window.setTimeout(() => {
      setEvolutionStep((prev) => Math.min(finalIndex, prev + 1));
    }, 1350);

    return () => window.clearTimeout(stepTimer);
  }, [viewMode, isEvolutionPlaying, evolutionStep, finalIndex, prefersReducedMotion]);

  const handleStartJourney = () => {
    setSlideDirection(1);
    setActiveIndex(0);
    setMaxUnlockedIndex(0);
    setViewMode("chapter");
  };

  const handleNextChapter = () => {
    if (activeIndex < finalIndex) {
      const nextIdx = Math.min(finalIndex, activeIndex + 1);
      setSlideDirection(1);
      setActiveIndex(nextIdx);
      setMaxUnlockedIndex((prev) => Math.max(prev, nextIdx));
    }
  };

  const handlePreviousChapter = () => {
    if (activeIndex > 0) {
      setSlideDirection(-1);
      setActiveIndex((prev) => Math.max(0, prev - 1));
    }
  };

  const handleSelectStep = (idx: number) => {
    if (idx <= maxUnlockedIndex && idx !== activeIndex) {
      setSlideDirection(idx > activeIndex ? 1 : -1);
      setActiveIndex(idx);
    }
  };

  const handleShowFullJourney = () => {
    if (prefersReducedMotion) {
      setEvolutionStep(finalIndex);
      setIsEvolutionPlaying(false);
    } else {
      setEvolutionStep(0);
      setIsEvolutionPlaying(true);
    }
    setViewMode("full");
  };

  const handleReplayEvolution = () => {
    if (prefersReducedMotion) {
      setEvolutionStep(finalIndex);
      setIsEvolutionPlaying(false);
      return;
    }
    setEvolutionStep(0);
    setIsEvolutionPlaying(true);
  };

  const handleFocusEvolutionStage = (idx: number) => {
    setIsEvolutionPlaying(false);
    setEvolutionStep(idx);
  };

  const handleReplayJourney = () => {
    setIsEvolutionPlaying(false);
    setSlideDirection(1);
    setActiveIndex(0);
    setMaxUnlockedIndex(0);
    setViewMode("chapter");
  };

  return (
    <section
      id="career"
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32"
    >
      {/* Deep Navy / Cyan / Purple Cinematic Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,#e0e7ff_0%,#f6f8ff_52%,#eef2ff_100%)] dark:bg-[radial-gradient(ellipse_at_top,#131e4d_0%,#050a1f_55%,#020410_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[12%] h-96 w-96 rounded-full bg-purple-600/15 dark:bg-purple-600/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[10%] h-80 w-80 rounded-full bg-cyan-500/15 dark:bg-blue-600/20 blur-[110px]"
      />

      {/* Subtle Background Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {BG_PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            style={{ top: p.top, left: p.left }}
            animate={{ y: [0, -10, 0], opacity: [0.25, 0.8, 0.25] }}
            transition={{ duration: 4.5, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
            className={`absolute rounded-full ${p.size} ${p.color}`}
          />
        ))}
      </div>

      {/* Bottom Glowing Horizon Wave */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 overflow-hidden opacity-75">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="careerWaveHorizon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#a855f7" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <path
            d="M0,78 C240,36 460,108 720,66 C980,24 1210,98 1440,54 L1440,120 L0,120 Z"
            fill="url(#careerWaveHorizon)"
            fillOpacity="0.18"
          />
          <path
            d="M0,78 C240,36 460,108 720,66 C980,24 1210,98 1440,54"
            fill="none"
            stroke="url(#careerWaveHorizon)"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 dark:border-white/20 bg-white/80 dark:bg-[#0c163a]/80 px-4 py-1.5 font-mono text-xs font-medium text-slate-800 dark:text-blue-100 shadow-sm backdrop-blur-md">
            <Route className="h-3.5 w-3.5 text-cyan-500" />
            <span>{t.career.eyebrow}</span>
          </span>

          <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            <span>{t.career.headingPrefix} </span>
            <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 dark:from-purple-400 dark:via-blue-400 dark:to-cyan-300 bg-clip-text text-transparent">
              {t.career.headingHighlight}
            </span>
          </h2>

          <p className="mt-3 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300">
            {t.career.subheading}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {/* INITIAL SCREEN: ONLY CINEMATIC INTRO & START MY JOURNEY BUTTON */}
          {viewMode === "intro" && (
            <motion.div
              key="career-intro-screen"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 flex flex-col items-center justify-center py-10 text-center"
            >
              <motion.button
                type="button"
                onClick={handleStartJourney}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-9 py-4 text-sm sm:text-base font-bold uppercase tracking-wider text-white shadow-[0_0_36px_rgba(99,102,241,0.55)] transition hover:shadow-[0_0_48px_rgba(168,85,247,0.7)]"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>{t.career.startJourneyLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>
            </motion.div>
          )}

          {/* CHAPTER-BY-CHAPTER VIEW: EXACTLY ONE MILESTONE AT A TIME */}
          {viewMode === "chapter" && (
            <motion.div
              key="career-chapter-screen"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10"
            >
              {/* Five-Step Progress Indicator */}
              <div className="mx-auto max-w-4xl px-2">
                <div className="relative flex items-center justify-between">
                  <div
                    aria-hidden="true"
                    className="absolute top-1/2 right-6 left-6 h-0.5 -translate-y-1/2 rounded-full bg-slate-300 dark:bg-white/15"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute top-1/2 right-6 left-6 h-0.5 -translate-y-1/2 overflow-hidden rounded-full"
                  >
                    <motion.div
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
                    />
                  </div>

                  {milestones.map((milestone, idx) => {
                    const isCurrent = idx === activeIndex;
                    const isUnlocked = idx <= maxUnlockedIndex && !isCurrent;
                    const isLocked = idx > maxUnlockedIndex;

                    return (
                      <div key={milestone.id} className="relative z-10 flex flex-col items-center">
                        <span
                          className={`mb-2 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold transition-all ${
                            isCurrent
                              ? "border border-purple-400/55 bg-[#0d1842] text-white shadow-[0_0_14px_rgba(168,85,247,0.55)]"
                              : isUnlocked
                                ? "text-blue-700 dark:text-cyan-300"
                                : "text-slate-400 dark:text-slate-500"
                          }`}
                        >
                          {milestone.year}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleSelectStep(idx)}
                          disabled={isLocked}
                          aria-label={`${milestone.year} - ${milestone.city}`}
                          className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                            isCurrent
                              ? "border-cyan-200 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white shadow-[0_0_22px_rgba(168,85,247,0.75)] scale-110"
                              : isUnlocked
                                ? "border-cyan-400 bg-[#09163d] text-cyan-300 cursor-pointer hover:scale-105"
                                : "border-slate-300 dark:border-white/20 bg-white dark:bg-[#070f2b] text-slate-400 dark:text-slate-500 cursor-not-allowed opacity-70"
                          }`}
                        >
                          {isCurrent ? (
                            <Briefcase className="h-4 w-4" />
                          ) : isUnlocked ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <Lock className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Single Active Milestone Stage */}
              <div className="relative mx-auto mt-10 flex max-w-6xl items-center justify-between gap-3 sm:gap-6">
                <button
                  type="button"
                  onClick={handlePreviousChapter}
                  disabled={activeIndex === 0}
                  aria-label={t.career.previousChapterLabel}
                  className="hidden md:flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-blue-400/40 bg-white/80 dark:bg-[#0b153a]/85 text-slate-800 dark:text-white shadow-lg backdrop-blur-md transition hover:border-purple-400 hover:scale-105 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div className="flex-1 overflow-hidden">
                  <AnimatePresence mode="wait" custom={slideDirection}>
                    <motion.div
                      key={currentMilestone.id}
                      custom={slideDirection}
                      initial={{ opacity: 0, x: slideDirection * 56, scale: 0.97 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: slideDirection * -56, scale: 0.97 }}
                      transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
                      className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
                    >
                      {/* One Uploaded Avatar */}
                      <div className="lg:col-span-5 flex justify-center">
                        <SheetalJourneyAvatar
                          avatarSrc={currentMilestone.avatarSrc}
                          alt={currentMilestone.avatarAlt}
                          backdropStyle={currentMilestone.backdropStyle}
                          accentColor={currentMilestone.accentColor}
                          variant="chapter"
                        />
                      </div>

                      {/* One Career Card */}
                      <div className="lg:col-span-7">
                        <CareerInfoCard
                          milestone={currentMilestone}
                          currentChapterLabel={t.career.currentChapterLabel}
                        />
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={handleNextChapter}
                  disabled={activeIndex >= finalIndex}
                  aria-label={t.career.nextChapterLabel}
                  className="hidden md:flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-purple-400/50 bg-gradient-to-br from-blue-600/20 to-purple-600/30 text-slate-800 dark:text-white shadow-[0_0_20px_rgba(168,85,247,0.35)] backdrop-blur-md transition hover:scale-105 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Chapter Action Buttons */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handlePreviousChapter}
                  disabled={activeIndex === 0}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/15 dark:border-white/20 bg-white/80 dark:bg-white/5 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-white transition hover:border-blue-400 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>{t.career.previousChapterLabel}</span>
                </button>

                {activeIndex < finalIndex ? (
                  <motion.button
                    type="button"
                    onClick={handleNextChapter}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-8 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_32px_rgba(147,51,234,0.55)] transition hover:brightness-110"
                  >
                    <span>{t.career.nextChapterLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    onClick={handleShowFullJourney}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-8 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_32px_rgba(56,189,248,0.55)] transition hover:brightness-110"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>{t.career.showFullJourneyLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                )}

                <button
                  type="button"
                  onClick={handleReplayJourney}
                  className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-purple-500/10 px-5 py-3 text-xs font-bold uppercase tracking-wider text-purple-800 dark:text-purple-200 transition hover:bg-purple-500/20"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t.career.replayJourneyLabel}</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* FINAL JOURNEY VIEW: HORIZONTAL 5-MILESTONE TIMELINE (ONLY AFTER CLICKING SHOW FULL JOURNEY) */}
          {viewMode === "full" && (
            <motion.div
              key="career-full-screen"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12"
            >
              {/* Top Bar with Replay & Back to Chapter */}
              <div className="mb-8 flex flex-col items-center justify-between gap-4 rounded-3xl border border-blue-400/30 bg-white/80 dark:bg-[#081234]/85 px-6 py-4 backdrop-blur-xl sm:flex-row">
                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {t.career.fullJourneyHeading}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {t.career.fullJourneySubheading}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIsEvolutionPlaying(false);
                      setActiveIndex(finalIndex);
                      setViewMode("chapter");
                    }}
                    className="rounded-full border border-slate-900/15 dark:border-white/20 bg-white/80 dark:bg-white/5 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-blue-400"
                  >
                    {t.career.backToChaptersLabel}
                  </button>
                  <button
                    type="button"
                    onClick={handleReplayEvolution}
                    className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/45 bg-cyan-500/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-200 transition hover:bg-cyan-500/20"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{t.career.replayEvolutionLabel}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReplayJourney}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-md"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{t.career.replayJourneyLabel}</span>
                  </button>
                </div>
              </div>

              {/* DESKTOP HORIZONTAL 5-MILESTONE BALANCED CARDS TIMELINE (lg+) */}
              <div className="hidden lg:block">
                {/* Continuous Horizontal Glowing Route + 5 Glowing Pins */}
                <div className="relative mb-6 flex h-10 items-center">
                  <div
                    aria-hidden="true"
                    className="absolute right-[10%] left-[10%] h-1 rounded-full bg-slate-300/60 dark:bg-white/15"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute right-[10%] left-[10%] h-1 overflow-visible rounded-full"
                  >
                    <motion.div
                      animate={{ width: `${evolutionRoutePercent}%` }}
                      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="relative h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_18px_rgba(56,189,248,0.85)]"
                    >
                      {!prefersReducedMotion && isEvolutionPlaying && (
                        <span className="absolute -top-1 -right-1.5 h-3 w-3 rounded-full bg-white shadow-[0_0_14px_rgba(56,189,248,1)]" />
                      )}
                    </motion.div>
                  </div>

                  <div className="relative z-10 grid w-full grid-cols-5 gap-4">
                    {milestones.map((milestone, idx) => {
                      const isStageActive = idx === evolutionStep;
                      const isStageReached = idx <= evolutionStep;
                      return (
                        <div key={`full-pin-${milestone.id}`} className="flex justify-center">
                          <button
                            type="button"
                            onClick={() => handleFocusEvolutionStage(idx)}
                            aria-label={`${milestone.year} - ${milestone.city}`}
                            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 shadow-lg transition-all duration-500 ${
                              milestone.isCurrentChapter
                                ? "border-amber-200 bg-gradient-to-br from-amber-400 to-purple-600 text-white shadow-[0_0_18px_rgba(251,191,36,0.7)]"
                                : "border-cyan-200 bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-[0_0_14px_rgba(56,189,248,0.65)]"
                            } ${
                              isStageActive
                                ? "scale-120 ring-4 ring-cyan-400/35 dark:ring-purple-400/40"
                                : isStageReached
                                  ? "opacity-100"
                                  : "opacity-55 hover:opacity-90"
                            }`}
                          >
                            <MapPin className="h-4 w-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 5 Equal-Height Balanced Milestone Cards with Full-Body Avatar at Top */}
                <div className="grid grid-cols-5 items-stretch gap-4">
                  {milestones.map((milestone, idx) => {
                    const isStageActive = idx === evolutionStep;
                    const evolutionState = isEvolutionPlaying
                      ? idx < evolutionStep
                        ? "completed"
                        : isStageActive
                          ? "active"
                          : "upcoming"
                      : isStageActive
                        ? "active"
                        : "completed";

                    return (
                    <motion.article
                      key={`full-card-${milestone.id}`}
                      onClick={() => handleFocusEvolutionStage(idx)}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: idx * 0.08 }}
                      className={`flex h-full cursor-pointer flex-col justify-between rounded-3xl border p-4 xl:p-5 backdrop-blur-xl transition-all duration-500 ${
                        milestone.isCurrentChapter
                          ? "border-amber-400/80 bg-gradient-to-b from-amber-50/95 via-white/95 to-purple-50/90 dark:from-[#1c1439]/95 dark:via-[#101438]/95 dark:to-[#1d103d]/95 shadow-[0_0_28px_rgba(251,191,36,0.25)]"
                          : "border-blue-400/40 bg-white/90 dark:bg-[#091234]/90 shadow-lg"
                      } ${
                        isStageActive
                          ? "ring-2 ring-cyan-400/70 dark:ring-purple-400/75 shadow-[0_0_34px_rgba(56,189,248,0.28)]"
                          : evolutionState === "upcoming"
                            ? "opacity-80"
                            : "opacity-100"
                      }`}
                    >
                      <div>
                        {/* Full-Body Avatar Container at Top of Card (~310px tall, transparent bg, object-contain) */}
                        <div className="mb-4 w-full">
                          <SheetalJourneyAvatar
                            avatarSrc={milestone.avatarSrc}
                            previousAvatarSrc={idx > 0 ? milestones[idx - 1].avatarSrc : undefined}
                            alt={milestone.avatarAlt}
                            backdropStyle={milestone.backdropStyle}
                            accentColor={milestone.accentColor}
                            variant="timeline"
                            evolutionState={evolutionState}
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                            {milestone.year}
                          </span>
                          {milestone.isCurrentChapter && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/50 bg-amber-400/15 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-amber-800 dark:text-amber-200">
                              <Crown className="h-2.5 w-2.5" />
                              {t.career.currentChapterLabel}
                            </span>
                          )}
                        </div>

                        <p className="mt-1.5 flex items-center gap-1 font-mono text-[11px] font-medium text-blue-700 dark:text-cyan-300">
                          <MapPin className="h-3 w-3 shrink-0 text-purple-500" />
                          <span>{milestone.location}</span>
                        </p>

                        <h4 className="mt-2.5 font-display text-xl font-bold leading-snug text-slate-900 dark:text-white">
                          {milestone.designationPrefix}{" "}
                          <span className="text-purple-600 dark:text-purple-300">
                            {milestone.designationHighlight}
                          </span>
                        </h4>

                        {milestone.company && (
                          <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-cyan-300">
                            <Building2 className="h-3.5 w-3.5 shrink-0" />
                            <span>{milestone.company}</span>
                          </p>
                        )}

                        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {milestone.description}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-slate-900/10 dark:border-white/10 pt-3 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        <span>0{milestone.stepNumber}</span>
                        <span className="h-1.5 w-10 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
                      </div>
                    </motion.article>
                    );
                  })}
                </div>
              </div>

              {/* TABLET & MOBILE BALANCED CARDS FOR FULL JOURNEY (< lg) */}
              <div className="lg:hidden grid grid-cols-1 gap-6 md:grid-cols-2">
                {milestones.map((milestone, idx) => {
                  const isStageActive = idx === evolutionStep;
                  const evolutionState = isEvolutionPlaying
                    ? idx < evolutionStep
                      ? "completed"
                      : isStageActive
                        ? "active"
                        : "upcoming"
                    : isStageActive
                      ? "active"
                      : "completed";

                  return (
                  <article
                    key={`full-mobile-${milestone.id}`}
                    onClick={() => handleFocusEvolutionStage(idx)}
                    className={`flex cursor-pointer flex-col justify-between rounded-3xl border p-5 shadow-xl backdrop-blur-xl transition-all duration-500 ${
                      milestone.isCurrentChapter
                        ? "md:col-span-2 border-amber-400/75 bg-gradient-to-b from-amber-50/95 via-white/95 to-purple-50/90 dark:from-[#1c1439]/95 dark:via-[#101438]/95 dark:to-[#1d103d]/95"
                        : "border-blue-400/40 bg-white/90 dark:bg-[#081234]/90"
                    } ${
                      isStageActive
                        ? "ring-2 ring-cyan-400/70 dark:ring-purple-400/75 shadow-[0_0_32px_rgba(56,189,248,0.26)]"
                        : evolutionState === "upcoming"
                          ? "opacity-80"
                          : "opacity-100"
                    }`}
                  >
                    <div>
                      <div className="mb-4 w-full">
                        <SheetalJourneyAvatar
                          avatarSrc={milestone.avatarSrc}
                          previousAvatarSrc={idx > 0 ? milestones[idx - 1].avatarSrc : undefined}
                          alt={milestone.avatarAlt}
                          backdropStyle={milestone.backdropStyle}
                          accentColor={milestone.accentColor}
                          variant="timeline"
                          evolutionState={evolutionState}
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                          {milestone.year}
                        </span>
                        {milestone.isCurrentChapter && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/50 bg-amber-400/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-amber-800 dark:text-amber-200">
                            <Crown className="h-3 w-3" />
                            {t.career.currentChapterLabel}
                          </span>
                        )}
                      </div>

                      <p className="mt-1.5 flex items-center gap-1 font-mono text-xs font-medium text-blue-700 dark:text-cyan-300">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-purple-500" />
                        <span>{milestone.location}</span>
                      </p>

                      <h4 className="mt-2.5 font-display text-2xl font-bold text-slate-900 dark:text-white">
                        {milestone.designationPrefix}{" "}
                        <span className="text-purple-600 dark:text-purple-300">
                          {milestone.designationHighlight}
                        </span>
                      </h4>

                      {milestone.company && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-cyan-300">
                          <Building2 className="h-3.5 w-3.5 shrink-0" />
                          <span>{milestone.company}</span>
                        </p>
                      )}

                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {milestone.description}
                      </p>
                    </div>
                  </article>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
