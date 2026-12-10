"use client";

import { useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Compass,
  MapPin,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SITE_ASSETS } from "@/data/siteConfig";
import { PortraitPlaceholder } from "@/components/PortraitPlaceholder";
import { useGsapReveal } from "@/hooks/useGsapReveal";

export function IntroductionSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedHighlightId, setSelectedHighlightId] = useState<string>(
    t.intro.interactiveHighlights[0]?.id ?? "it-exp"
  );
  const [portraitTilt, setPortraitTilt] = useState({ rx: 0, ry: 0 });

  useGsapReveal(sectionRef, { selector: ".intro-reveal", y: 28, duration: 0.75, stagger: 0.09 });

  const activeHighlight =
    t.intro.interactiveHighlights.find((item) => item.id === selectedHighlightId) ??
    t.intro.interactiveHighlights[0];

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width;
    const normY = (e.clientY - rect.top) / rect.height;
    setPortraitTilt({
      rx: (0.5 - normY) * 7,
      ry: (normX - 0.5) * 9,
    });
  };

  return (
    <section id="about" ref={sectionRef} className="relative scroll-mt-24 py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-96 -translate-y-1/2 bg-gradient-to-r from-blue-600/5 via-purple-600/10 to-indigo-600/5 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Large Animated Portrait Frame + Surat to Ahmedabad Journey */}
          <div className="lg:col-span-5 space-y-6">
            <div
              onMouseMove={handlePortraitMove}
              onMouseLeave={() => setPortraitTilt({ rx: 0, ry: 0 })}
              className="intro-reveal relative mx-auto w-full max-w-md"
            >
              {/* Animated Ambient Halo & Rotating Orbital Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-blue-600/25 via-indigo-500/15 to-purple-600/25 blur-2xl animate-pulse"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-[2.25rem] border border-dashed border-blue-500/25 dark:border-purple-400/25"
              />

              <motion.div
                animate={{ rotateX: portraitTilt.rx, rotateY: portraitTilt.ry }}
                transition={{ type: "spring", stiffness: 150, damping: 20 }}
                style={{ transformPerspective: 1000 }}
              >
                <PortraitPlaceholder
                  variant="intro"
                  imageSrc={SITE_ASSETS.aboutPortraitSrc}
                  title={t.intro.photoTitle}
                  subtitle={t.intro.photoSubtitle}
                  hint={t.intro.photoHint}
                  badgeLeft={t.intro.portraitBadgeLeft}
                  badgeRight="SG"
                  footerLeft={t.intro.routeOrigin}
                  footerRight={t.intro.routeDestination}
                />
              </motion.div>
            </div>

            {/* Surat to Ahmedabad Journey Card */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="intro-reveal mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-slate-900/10 dark:border-white/15 bg-white/85 dark:bg-[#091330]/85 p-5 sm:p-6 shadow-xl backdrop-blur-xl"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-blue-600 dark:text-blue-300">
                <span className="inline-flex items-center gap-1.5">
                  <Compass className="h-3.5 w-3.5 text-purple-500" />
                  {t.intro.routeCardTitle}
                </span>
                <span className="rounded-full bg-purple-500/10 px-2.5 py-0.5 text-purple-700 dark:text-purple-300">
                  {t.intro.routeStateLabel}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                    <span className="truncate">{t.intro.routeOriginLabel}</span>
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {t.intro.routeOrigin}
                  </div>
                </div>

                {/* Animated Connector Track */}
                <div className="relative flex flex-1 items-center px-2">
                  <div className="h-0.5 w-full rounded-full bg-gradient-to-r from-blue-500/40 via-indigo-500 to-purple-500/70" />
                  <motion.span
                    animate={{ x: [0, 26, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute left-2 h-2.5 w-2.5 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 shadow-[0_0_10px_rgba(99,102,241,0.9)]"
                  />
                </div>

                <div className="min-w-0 text-right">
                  <div className="flex items-center justify-end gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <span className="truncate">{t.intro.routeDestinationLabel}</span>
                    <MapPin className="h-3.5 w-3.5 text-purple-500 shrink-0" />
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {t.intro.routeDestination}
                  </div>
                </div>
              </div>

              <p className="mt-3.5 border-t border-slate-900/10 dark:border-white/10 pt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {t.intro.routeCaption}
              </p>
            </motion.div>
          </div>

          {/* Right Column: Introduction, Interactive Highlights, Journey Timeline & Personality Cards */}
          <div className="lg:col-span-7">
            <div className="intro-reveal inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
              <Sparkles className="h-3.5 w-3.5 text-purple-500" />
              <span>{t.intro.eyebrow}</span>
            </div>

            <h2 className="intro-reveal mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl leading-[1.1]">
              <span className="bg-gradient-to-r from-[#0a1638] via-blue-700 to-purple-700 dark:from-white dark:via-blue-200 dark:to-purple-300 bg-clip-text text-transparent">
                {t.intro.heading}
              </span>
            </h2>

            {/* Personal Introduction Paragraphs */}
            <div className="intro-reveal mt-6 space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[17px]">
              {t.intro.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Interactive Highlights */}
            <div className="intro-reveal mt-8">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {t.intro.interactiveHighlights.map((item) => {
                  const isActive = item.id === activeHighlight.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedHighlightId(item.id)}
                      className={`rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                        isActive
                          ? "border-blue-500/60 bg-gradient-to-br from-[#0e225c] via-blue-700 to-purple-700 text-white shadow-lg shadow-blue-600/20"
                          : "border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-[#0a132c]/75 text-slate-800 dark:text-slate-200 hover:border-blue-500/40"
                      }`}
                    >
                      <div className="font-display text-xl font-bold">{item.value}</div>
                      <div
                        className={`mt-0.5 font-mono text-[10px] uppercase tracking-wider ${
                          isActive ? "text-blue-100" : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {item.label}
                      </div>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeHighlight.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="mt-3 rounded-2xl border border-blue-500/25 bg-blue-500/5 dark:bg-[#0c183c]/70 px-4 py-3 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                >
                  <span className="font-semibold text-blue-700 dark:text-blue-300">
                    {activeHighlight.label}:
                  </span>{" "}
                  {activeHighlight.detail}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Personal Journey Mini-Timeline */}
            <div className="intro-reveal mt-8 rounded-3xl border border-slate-900/10 dark:border-white/10 bg-white/75 dark:bg-[#09122b]/75 p-5 sm:p-6 backdrop-blur-xl">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-600 dark:text-purple-300">
                {t.intro.journeyTitle}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {t.intro.journeyNodes.map((node) => (
                  <motion.div
                    key={node.step}
                    whileHover={{ y: -3 }}
                    className="relative rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-[#060d24]/85 p-3.5 shadow-sm"
                  >
                    <span className="inline-flex rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                      {node.step}
                    </span>
                    <h3 className="mt-2 text-xs font-bold text-slate-900 dark:text-white">
                      {node.title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                      {node.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Professional & Creative Personality Cards */}
            <div className="intro-reveal mt-8">
              <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                {t.intro.personalityTitle}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {t.intro.personalityCards.map((card) => {
                  const isProfessional = card.id === "professional";
                  return (
                    <motion.div
                      key={card.id}
                      whileHover={{ y: -5, scale: 1.01 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className={`relative overflow-hidden rounded-3xl border p-5 sm:p-6 shadow-lg backdrop-blur-xl ${
                        isProfessional
                          ? "border-blue-500/30 bg-gradient-to-br from-white/95 to-blue-50/70 dark:from-[#0b173a]/95 dark:to-[#070f28]/95"
                          : "border-purple-500/30 bg-gradient-to-br from-white/95 to-purple-50/70 dark:from-[#161038]/95 dark:to-[#090b24]/95"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                            isProfessional
                              ? "bg-blue-500/15 text-blue-700 dark:text-blue-300"
                              : "bg-purple-500/15 text-purple-700 dark:text-purple-300"
                          }`}
                        >
                          {card.badge}
                        </span>
                        {isProfessional ? (
                          <Briefcase className="h-4 w-4 text-blue-500" />
                        ) : (
                          <Sparkles className="h-4 w-4 text-purple-500" />
                        )}
                      </div>

                      <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {card.description}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-slate-900/10 dark:border-white/10 pt-3">
                        {card.traits.map((trait) => (
                          <li
                            key={trait}
                            className="flex items-center gap-2 text-xs font-medium text-slate-800 dark:text-slate-200"
                          >
                            <CheckCircle2
                              className={`h-3.5 w-3.5 shrink-0 ${
                                isProfessional ? "text-blue-500" : "text-purple-500"
                              }`}
                            />
                            <span>{trait}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="intro-reveal mt-7">
              <a
                href="#career"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-blue-300 transition hover:text-purple-600 dark:hover:text-purple-300"
              >
                <span>{t.intro.careerCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
