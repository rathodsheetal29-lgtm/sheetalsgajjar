"use client";

import { useEffect, useRef, useState, type ComponentType, type SVGProps } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Crown,
  Layers,
  MapPin,
  Pause,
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
import { CareerMilestoneIcon3D } from "@/components/CareerMilestoneIcons";
import {
  DesktopWindingRoad,
  MobileVerticalRoadSegment,
} from "@/components/CareerWindingRoad";

const TILE_ICONS: Record<CareerFocusTile["iconKey"], ComponentType<SVGProps<SVGSVGElement>>> = {
  smartphone: Smartphone,
  code: Code2,
  layers: Layers,
  cpu: Cpu,
  users: Users,
  briefcase: Briefcase,
};

function CareerInfoCard({
  milestone,
  currentChapterLabel,
  prefersReducedMotion,
}: {
  milestone: CareerMilestone;
  currentChapterLabel: string;
  prefersReducedMotion: boolean;
}) {
  const isFinal = Boolean(milestone.isCurrentChapter);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className={`editorial-card relative overflow-hidden rounded-2xl p-6 sm:p-8 transition-colors duration-300 ${
        isFinal ? "border-border-accent ring-1 ring-champagne/30" : ""
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-champagne via-accent to-champagne"
      />

      {/* Top Meta Row: Animated 3D Role Icon + Editorial Year + Location */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span
            aria-hidden="true"
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-border-accent bg-[#0B241E] shadow-md"
          >
            <CareerMilestoneIcon3D
              milestoneId={milestone.id}
              isActive
              isReached
              prefersReducedMotion={prefersReducedMotion}
              className="h-8 w-8"
            />
          </span>

          <span className="inline-flex items-center gap-2 rounded-xl border border-border-accent bg-surface px-3.5 py-1.5 font-mono text-2xl sm:text-3xl font-extrabold text-champagne-text">
            <Calendar className="h-5 w-5 text-accent" />
            <span>{milestone.year}</span>
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 font-mono text-xs font-medium text-muted">
            <MapPin className="h-3.5 w-3.5 text-champagne" />
            <span>{milestone.location}</span>
          </span>
        </div>

        {isFinal && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-accent bg-accent px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-accent-ink">
            <Crown className="h-3 w-3" />
            {currentChapterLabel}
          </span>
        )}
      </div>

      {/* Designation Title */}
      <h3 className="relative z-10 mt-5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-tight">
        <span>{milestone.designationPrefix} </span>
        <span className="text-champagne-text">{milestone.designationHighlight}</span>
      </h3>

      {milestone.company && (
        <div className="relative z-10 mt-2 inline-flex items-center gap-2 text-sm font-semibold text-champagne-text">
          <Building2 className="h-4 w-4 shrink-0 text-accent" />
          <span>{milestone.company}</span>
        </div>
      )}

      <p className="relative z-10 mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-muted">
        {milestone.description}
      </p>

      {/* Bottom Technologies / Responsibilities & City Landmark */}
      <div className="relative z-10 mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid flex-1 grid-cols-3 gap-2.5 sm:gap-3">
          {milestone.focusTiles.map((tile, tIdx) => {
            const TileIcon = TILE_ICONS[tile.iconKey];
            return (
              <motion.div
                key={tile.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: 0.08 + tIdx * 0.06 }}
                className="flex flex-col items-center justify-center rounded-xl border border-border-subtle bg-surface px-2 py-3 text-center"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-accent bg-card text-accent">
                  <TileIcon className="h-4 w-4" />
                </span>
                <span className="mt-2 font-mono text-[10px] sm:text-[11px] font-medium text-foreground">
                  {tile.label}
                </span>
              </motion.div>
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
          <span className="font-mono text-[9px] uppercase tracking-widest text-muted">
            {milestone.city}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Compact responsive mobile curved track for the single-milestone progressive stage (< md).
 */
function MobileCompactWindingTrack({
  milestones,
  activeStep,
  maxReachedStep,
  prefersReducedMotion,
  onSelectStep,
}: {
  milestones: CareerMilestone[];
  activeStep: number;
  maxReachedStep: number;
  prefersReducedMotion: boolean;
  onSelectStep: (idx: number) => void;
}) {
  return (
    <div className="md:hidden relative mx-auto max-w-md px-1 pt-2 pb-5 select-none">
      {/* Subtle Horizontal S-Curve Road Spine Behind Mobile Icons */}
      <svg
        viewBox="0 0 360 56"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-2 h-14 w-[calc(100%-2rem)] overflow-visible"
      >
        <path
          d="M 16 32 C 58 10, 96 10, 134 32 C 172 52, 210 52, 248 30 C 284 12, 316 14, 344 30"
          fill="none"
          stroke="#B9A477"
          strokeOpacity="0.82"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M 16 32 C 58 10, 96 10, 134 32 C 172 52, 210 52, 248 30 C 284 12, 316 14, 344 30"
          fill="none"
          stroke="#0C2922"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M 16 32 C 58 10, 96 10, 134 32 C 172 52, 210 52, 248 30 C 284 12, 316 14, 344 30"
          fill="none"
          stroke="#E9DFC9"
          strokeOpacity="0.7"
          strokeWidth="1.5"
          strokeDasharray="5 5"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between">
        {milestones.map((milestone, idx) => {
          const isCurrent = idx === activeStep;
          const isReached = idx <= Math.max(activeStep, maxReachedStep);

          return (
            <div key={`m-track-${milestone.id}`} className="flex flex-col items-center">
              <button
                type="button"
                onClick={() => onSelectStep(idx)}
                aria-label={`${milestone.year} - ${milestone.city}`}
                aria-current={isCurrent ? "step" : undefined}
                className={`flex h-10 w-10 items-center justify-center rounded-xl border-2 transition-all duration-300 ${
                  isCurrent
                    ? "scale-112 border-[#E9DFC9] bg-[#163B32] shadow-[0_0_16px_rgba(16,185,129,0.6)] ring-2 ring-[#B9A477]"
                    : isReached
                      ? "border-[#B9A477] bg-[#12332B]"
                      : "border-[#B9A477]/45 bg-[#0B241E] opacity-80"
                }`}
              >
                <CareerMilestoneIcon3D
                  milestoneId={milestone.id}
                  isActive={isCurrent}
                  isReached={isReached}
                  prefersReducedMotion={prefersReducedMotion}
                  className="h-6 w-6"
                />
              </button>
              <span
                className={`mt-2 font-mono text-[10px] font-bold ${
                  isCurrent ? "text-champagne-text" : "text-muted"
                }`}
              >
                {milestone.year}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CareerTimelineSection() {
  const { locale, t } = useLanguage();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const milestones = getLocalizedCareerMilestones(locale);
  const finalIndex = milestones.length - 1;
  const sectionRef = useRef<HTMLElement>(null);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [maxReachedStep, setMaxReachedStep] = useState<number>(prefersReducedMotion ? finalIndex : 0);
  const [slideDirection, setSlideDirection] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasAutoStarted, setHasAutoStarted] = useState<boolean>(false);
  const [showCompleteJourney, setShowCompleteJourney] = useState<boolean>(prefersReducedMotion);

  const currentMilestone = milestones[activeStep] ?? milestones[0];

  // Scroll-triggered progression when #career enters viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAutoStarted) return;

    if (prefersReducedMotion) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          setHasAutoStarted(true);
          setActiveStep(0);
          setMaxReachedStep(0);
          setShowCompleteJourney(false);
          setIsPlaying(true);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAutoStarted, prefersReducedMotion]);

  // Progressive step-by-step road + milestone transition timer
  useEffect(() => {
    if (!isPlaying || showCompleteJourney || prefersReducedMotion) {
      return;
    }

    if (activeStep >= finalIndex) {
      const completeTimer = window.setTimeout(() => {
        setIsPlaying(false);
        setShowCompleteJourney(true);
      }, 2400);
      return () => window.clearTimeout(completeTimer);
    }

    const advanceTimer = window.setTimeout(() => {
      const nextStep = Math.min(finalIndex, activeStep + 1);
      setSlideDirection(1);
      setActiveStep(nextStep);
      setMaxReachedStep((prev) => Math.max(prev, nextStep));
    }, 2200);

    return () => window.clearTimeout(advanceTimer);
  }, [isPlaying, showCompleteJourney, activeStep, finalIndex, prefersReducedMotion]);

  const handleSelectMilestone = (idx: number) => {
    setIsPlaying(false);
    setHasAutoStarted(true);
    setSlideDirection(idx >= activeStep ? 1 : -1);
    setActiveStep(idx);
    setMaxReachedStep((prev) => Math.max(prev, idx));
  };

  const handlePrevious = () => {
    if (activeStep > 0) {
      handleSelectMilestone(activeStep - 1);
    }
  };

  const handleNext = () => {
    if (activeStep < finalIndex) {
      handleSelectMilestone(activeStep + 1);
    }
  };

  const handleReplayJourney = () => {
    setHasAutoStarted(true);
    setSlideDirection(1);
    setActiveStep(0);
    setMaxReachedStep(prefersReducedMotion ? finalIndex : 0);
    setShowCompleteJourney(false);
    setIsPlaying(!prefersReducedMotion);
  };

  const handleShowCompleteJourney = () => {
    setIsPlaying(false);
    setHasAutoStarted(true);
    setMaxReachedStep(finalIndex);
    setActiveStep(finalIndex);
    setShowCompleteJourney(true);
  };

  const handleTogglePlayback = () => {
    if (showCompleteJourney) {
      handleReplayJourney();
      return;
    }
    setHasAutoStarted(true);
    setIsPlaying((prev) => !prev);
  };

  return (
    <section
      id="career"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32"
    >
      {/* Preserved Emerald & Champagne Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--hero-gradient)" }}
      />

      {/* Bottom Champagne Horizon Curve */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 overflow-hidden opacity-60"
      >
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="careerEmeraldWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1D5143" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#B9A477" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#E9DFC9" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <path
            d="M0,78 C240,36 460,108 720,66 C980,24 1210,98 1440,54 L1440,120 L0,120 Z"
            fill="url(#careerEmeraldWave)"
            fillOpacity="0.14"
          />
          <path
            d="M0,78 C240,36 460,108 720,66 C980,24 1210,98 1440,54"
            fill="none"
            stroke="url(#careerEmeraldWave)"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border-accent bg-surface px-4 py-1.5 font-mono text-xs font-medium text-champagne-text">
            <Route className="h-3.5 w-3.5 text-champagne" />
            <span>{t.career.eyebrow}</span>
          </span>

          <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            <span>{t.career.headingPrefix} </span>
            <span className="text-champagne-text">{t.career.headingHighlight}</span>
          </h2>

          <p className="mt-3 max-w-2xl text-base sm:text-lg text-muted">{t.career.subheading}</p>
        </div>

        {/* Synchronized Playback & Navigation Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {!showCompleteJourney && !prefersReducedMotion && (
            <button
              type="button"
              onClick={handleTogglePlayback}
              className="inline-flex items-center gap-1.5 rounded-full border border-border-accent bg-surface px-4 py-2 text-xs font-bold uppercase tracking-wider text-champagne-text transition-colors hover:bg-card"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isPlaying ? "Pause" : "Auto-Play"}</span>
            </button>
          )}

          {showCompleteJourney ? (
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setShowCompleteJourney(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-border-accent"
            >
              <span>{t.career.backToChaptersLabel}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleShowCompleteJourney}
              className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-border-accent"
            >
              <Sparkles className="h-3.5 w-3.5 text-champagne" />
              <span>{t.career.showFullJourneyLabel}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleReplayJourney}
            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2 text-xs font-bold uppercase tracking-wider text-accent-ink shadow-sm transition-opacity hover:opacity-92"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t.career.replayJourneyLabel}</span>
          </button>
        </div>

        {/* Progressive Winding Career Road (Always Synchronized Across Views) */}
        <div className="mt-8">
          <div className="hidden md:block mx-auto max-w-6xl">
            <DesktopWindingRoad
              milestones={milestones}
              activeStep={activeStep}
              maxReachedStep={maxReachedStep}
              isPlaying={isPlaying}
              prefersReducedMotion={prefersReducedMotion}
              onSelectStep={handleSelectMilestone}
            />
          </div>

          {!showCompleteJourney && (
            <MobileCompactWindingTrack
              milestones={milestones}
              activeStep={activeStep}
              maxReachedStep={maxReachedStep}
              prefersReducedMotion={prefersReducedMotion}
              onSelectStep={handleSelectMilestone}
            />
          )}
        </div>

        {/* Progressive Stage Output: Single Active Milestone Details OR Complete 5-Card Journey */}
        <AnimatePresence mode="wait">
          {!showCompleteJourney ? (
            <motion.div
              key="career-progressive-stage"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6"
            >
              <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 sm:gap-6">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={activeStep === 0}
                  aria-label={t.career.previousChapterLabel}
                  className="hidden md:flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-card text-foreground shadow-sm transition-colors hover:border-border-accent disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div className="flex-1 overflow-hidden">
                  <AnimatePresence mode="wait" custom={slideDirection}>
                    <motion.div
                      key={currentMilestone.id}
                      custom={slideDirection}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, x: slideDirection * 42, y: 8 }
                      }
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, x: slideDirection * -42, y: -6 }
                      }
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
                    >
                      <div className="lg:col-span-5 flex justify-center">
                        <SheetalJourneyAvatar
                          avatarSrc={currentMilestone.avatarSrc}
                          alt={currentMilestone.avatarAlt}
                          backdropStyle={currentMilestone.backdropStyle}
                          accentColor={currentMilestone.accentColor}
                          variant="chapter"
                        />
                      </div>

                      <div className="lg:col-span-7">
                        <CareerInfoCard
                          milestone={currentMilestone}
                          currentChapterLabel={t.career.currentChapterLabel}
                          prefersReducedMotion={prefersReducedMotion}
                        />
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={activeStep >= finalIndex}
                  aria-label={t.career.nextChapterLabel}
                  className="hidden md:flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-accent bg-surface text-foreground shadow-sm transition-colors hover:bg-card disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Manual Step Footer Controls */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={activeStep === 0}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-card px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:border-border-accent disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>{t.career.previousChapterLabel}</span>
                </button>

                {activeStep < finalIndex ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-accent-ink shadow-sm transition-opacity hover:opacity-92"
                  >
                    <span>{t.career.nextChapterLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleShowCompleteJourney}
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-accent-ink shadow-sm transition-opacity hover:opacity-92"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>{t.career.showFullJourneyLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </motion.div>
          ) : (
            /* COMPLETE 5-MILESTONE JOURNEY (SHOWN AFTER REACHING 2023 OR ON DEMAND) */
            <motion.div
              key="career-complete-journey"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8"
            >
              {/* Complete Journey Summary Header */}
              <div className="mb-6 flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
                <div>
                  <h3 className="font-display text-2xl font-bold text-foreground">
                    {t.career.fullJourneyHeading}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted">{t.career.fullJourneySubheading}</p>
                </div>
              </div>

              {/* DESKTOP COMPLETE 5-CARD HORIZONTAL GRID (Synchronized with Winding Road above) */}
              <div className="hidden lg:grid grid-cols-5 items-stretch gap-4">
                {milestones.map((milestone, idx) => {
                  const isStageActive = idx === activeStep;
                  const evolutionState = isStageActive ? "active" : "completed";

                  return (
                    <motion.article
                      key={`full-card-${milestone.id}`}
                      onClick={() => handleSelectMilestone(idx)}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.07 }}
                      className={`editorial-card flex h-full cursor-pointer flex-col justify-between rounded-2xl p-4 xl:p-5 transition-all duration-300 ${
                        milestone.isCurrentChapter ? "border-border-accent" : ""
                      } ${
                        isStageActive
                          ? "ring-2 ring-champagne shadow-[0_0_24px_rgba(16,185,129,0.22)]"
                          : "hover:border-border-accent"
                      }`}
                    >
                      <div>
                        <div className="mb-3 w-full">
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
                          <div className="flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-accent bg-[#0B241E]"
                            >
                              <CareerMilestoneIcon3D
                                milestoneId={milestone.id}
                                isActive={isStageActive}
                                isReached
                                prefersReducedMotion={prefersReducedMotion}
                                className="h-5 w-5"
                              />
                            </span>
                            <span className="font-mono text-2xl font-extrabold text-foreground">
                              {milestone.year}
                            </span>
                          </div>
                          {milestone.isCurrentChapter && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-accent-ink">
                              <Crown className="h-2.5 w-2.5" />
                              {t.career.currentChapterLabel}
                            </span>
                          )}
                        </div>

                        <p className="mt-1.5 flex items-center gap-1 font-mono text-[11px] font-medium text-champagne-text">
                          <MapPin className="h-3 w-3 shrink-0 text-accent" />
                          <span>{milestone.location}</span>
                        </p>

                        <h4 className="mt-2 font-display text-xl font-bold leading-snug text-foreground">
                          {milestone.designationPrefix}{" "}
                          <span className="text-champagne-text">
                            {milestone.designationHighlight}
                          </span>
                        </h4>

                        {milestone.company && (
                          <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-champagne-text">
                            <Building2 className="h-3.5 w-3.5 shrink-0 text-accent" />
                            <span>{milestone.company}</span>
                          </p>
                        )}

                        <p className="mt-2 text-xs leading-relaxed text-muted">
                          {milestone.description}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-border-subtle pt-3">
                        <div className="scale-75 origin-left -my-3">
                          <CityLandmark
                            variant={milestone.landmarkVariant}
                            illuminated
                            isActive={isStageActive}
                            isFinal={Boolean(milestone.isCurrentChapter)}
                          />
                        </div>
                        <span className="font-mono text-[10px] text-muted">
                          0{milestone.stepNumber}
                        </span>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              {/* TABLET & MOBILE VERTICAL WINDING ROAD CARDS (< lg) */}
              <div className="lg:hidden space-y-0">
                {milestones.map((milestone, idx) => {
                  const isStageActive = idx === activeStep;
                  const isReached = idx <= Math.max(activeStep, maxReachedStep);

                  return (
                    <div
                      key={`full-mobile-road-${milestone.id}`}
                      className="grid grid-cols-[64px_minmax(0,1fr)] sm:grid-cols-[80px_minmax(0,1fr)] items-stretch gap-3 sm:gap-5"
                    >
                      <MobileVerticalRoadSegment
                        index={idx}
                        milestone={milestone}
                        isCurrent={isStageActive}
                        isReached={isReached}
                        isFirst={idx === 0}
                        isLast={idx === finalIndex}
                        prefersReducedMotion={prefersReducedMotion}
                        onSelect={() => handleSelectMilestone(idx)}
                      />

                      <div className="py-3">
                        <article
                          onClick={() => handleSelectMilestone(idx)}
                          className={`editorial-card flex cursor-pointer flex-col justify-between rounded-2xl p-5 transition-all duration-300 ${
                            milestone.isCurrentChapter ? "border-border-accent" : ""
                          } ${
                            isStageActive
                              ? "ring-2 ring-champagne shadow-[0_0_20px_rgba(16,185,129,0.22)]"
                              : "hover:border-border-accent"
                          }`}
                        >
                          <div>
                            <div className="mb-4 w-full">
                              <SheetalJourneyAvatar
                                avatarSrc={milestone.avatarSrc}
                                previousAvatarSrc={
                                  idx > 0 ? milestones[idx - 1].avatarSrc : undefined
                                }
                                alt={milestone.avatarAlt}
                                backdropStyle={milestone.backdropStyle}
                                accentColor={milestone.accentColor}
                                variant="timeline"
                                evolutionState={isStageActive ? "active" : "completed"}
                              />
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span
                                  aria-hidden="true"
                                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-accent bg-[#0B241E]"
                                >
                                  <CareerMilestoneIcon3D
                                    milestoneId={milestone.id}
                                    isActive={isStageActive}
                                    isReached
                                    prefersReducedMotion={prefersReducedMotion}
                                    className="h-6 w-6"
                                  />
                                </span>
                                <span className="font-mono text-2xl font-extrabold text-foreground">
                                  {milestone.year}
                                </span>
                              </div>
                              {milestone.isCurrentChapter && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-accent-ink">
                                  <Crown className="h-3 w-3" />
                                  {t.career.currentChapterLabel}
                                </span>
                              )}
                            </div>

                            <p className="mt-1.5 flex items-center gap-1 font-mono text-xs font-medium text-champagne-text">
                              <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
                              <span>{milestone.location}</span>
                            </p>

                            <h4 className="mt-2 font-display text-2xl font-bold text-foreground">
                              {milestone.designationPrefix}{" "}
                              <span className="text-champagne-text">
                                {milestone.designationHighlight}
                              </span>
                            </h4>

                            {milestone.company && (
                              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-champagne-text">
                                <Building2 className="h-3.5 w-3.5 shrink-0 text-accent" />
                                <span>{milestone.company}</span>
                              </p>
                            )}

                            <p className="mt-2 text-sm leading-relaxed text-muted">
                              {milestone.description}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-3">
                            <div className="scale-75 origin-left -my-3">
                              <CityLandmark
                                variant={milestone.landmarkVariant}
                                illuminated
                                isActive={isStageActive}
                                isFinal={Boolean(milestone.isCurrentChapter)}
                              />
                            </div>
                            <span className="font-mono text-[11px] text-muted">
                              0{milestone.stepNumber}
                            </span>
                          </div>
                        </article>
                      </div>
                    </div>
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
