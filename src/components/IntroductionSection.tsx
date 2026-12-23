"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Compass,
  FileDown,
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
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [selectedHighlightId, setSelectedHighlightId] = useState<string>(
    t.intro.interactiveHighlights[0]?.id ?? "it-exp"
  );

  useGsapReveal(sectionRef, { selector: ".intro-reveal", y: 24, duration: 0.65, stagger: 0.08 });

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const activeHighlight =
    t.intro.interactiveHighlights.find((item) => item.id === selectedHighlightId) ??
    t.intro.interactiveHighlights[0];

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width;
    const normY = (e.clientY - rect.top) / rect.height;
    const rx = ((0.5 - normY) * 5).toFixed(2);
    const ry = ((normX - 0.5) * 6).toFixed(2);

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      if (portraitWrapRef.current) {
        portraitWrapRef.current.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
    });
  };

  const handlePortraitLeave = () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    if (portraitWrapRef.current) {
      portraitWrapRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    }
  };

  return (
    <section id="about" ref={sectionRef} className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Portrait Frame + Surat to Ahmedabad Origin Card */}
          <div className="lg:col-span-5 space-y-6">
            <div
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              className="intro-reveal relative mx-auto w-full max-w-md"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 -left-2.5 h-full w-full rounded-2xl border border-border-accent/50 hidden sm:block"
              />

              <div ref={portraitWrapRef} className="transition-transform duration-200 ease-out">
                <PortraitPlaceholder
                  variant="intro"
                  imageSrc={SITE_ASSETS.aboutPortraitSrc}
                  imageAlt="Sheetal Gajjar portrait wearing black outfit on balcony"
                  imagePositionClass="object-[center_22%]"
                  showCornerCameraBadge
                  title={t.intro.photoTitle}
                  subtitle={t.intro.photoSubtitle}
                  hint={t.intro.photoHint}
                  badgeLeft={t.intro.portraitBadgeLeft}
                  badgeRight="SG"
                  footerLeft={t.intro.routeOrigin}
                  footerRight={t.intro.routeDestination}
                />
              </div>
            </div>

            {/* Surat to Ahmedabad Journey Card */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="intro-reveal editorial-card relative mx-auto w-full max-w-md overflow-hidden rounded-2xl p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-champagne-text">
                <span className="inline-flex items-center gap-1.5">
                  <Compass className="h-3.5 w-3.5 text-champagne" />
                  {t.intro.routeCardTitle}
                </span>
                <span className="rounded-md border border-border-accent bg-surface px-2.5 py-0.5 text-foreground">
                  {t.intro.routeStateLabel}
                </span>
              </div>

              {/* Surat -> Ahmedabad Route Track */}
              <div className="mt-4 grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] items-center gap-2 sm:flex sm:items-center sm:justify-between sm:gap-3">
                <div className="min-w-0">
                  <div className="flex items-start gap-1 text-[10px] sm:text-xs font-mono leading-tight text-muted">
                    <MapPin className="mt-0.5 h-3 w-3 sm:h-3.5 sm:w-3.5 text-champagne shrink-0" />
                    <span>{t.intro.routeOriginLabel}</span>
                  </div>
                  <div className="mt-1 text-sm sm:text-base font-bold leading-snug text-foreground">
                    {t.intro.routeOrigin}
                  </div>
                </div>

                <div className="relative flex w-full sm:flex-1 sm:min-w-[2.5rem] items-center px-1 sm:px-2">
                  <div className="champagne-rule w-full" />
                  <span className="mx-auto h-2 w-2 shrink-0 rounded-full bg-champagne" />
                </div>

                <div className="min-w-0 text-right">
                  <div className="flex items-start justify-end gap-1 text-[10px] sm:text-xs font-mono leading-tight text-muted">
                    <span>{t.intro.routeDestinationLabel}</span>
                    <MapPin className="mt-0.5 h-3 w-3 sm:h-3.5 sm:w-3.5 text-accent shrink-0" />
                  </div>
                  <div className="mt-1 text-sm sm:text-base font-bold leading-snug text-foreground">
                    {t.intro.routeDestination}
                  </div>
                </div>
              </div>

              {/* Authentic Surat & Ahmedabad City Photographs */}
              <div className="relative mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-border-subtle bg-surface">
                  <Image
                    src={SITE_ASSETS.suratCitySrc}
                    alt={t.intro.suratPhotoAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 88vw, 210px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102C26]/90 via-[#102C26]/20 to-transparent"
                  />
                  <div className="absolute inset-x-2.5 bottom-2 flex items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-md border border-[#E9DFC9]/30 bg-[#102C26]/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#F7F5EF]">
                      <MapPin className="h-3 w-3 text-[#B9A477] shrink-0" />
                      <span>{t.intro.routeOrigin}</span>
                    </span>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:flex absolute left-1/2 top-1/2 z-10 h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border-accent bg-accent text-accent-ink shadow-md"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>

                <div className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-border-subtle bg-surface">
                  <Image
                    src={SITE_ASSETS.ahmedabadCitySrc}
                    alt={t.intro.ahmedabadPhotoAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 88vw, 210px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102C26]/90 via-[#102C26]/20 to-transparent"
                  />
                  <div className="absolute inset-x-2.5 bottom-2 flex items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-md border border-[#E9DFC9]/30 bg-[#102C26]/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#F7F5EF]">
                      <MapPin className="h-3 w-3 text-[#E9DFC9] shrink-0" />
                      <span>{t.intro.routeDestination}</span>
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-3.5 border-t border-border-subtle pt-3 text-xs leading-relaxed text-muted">
                {t.intro.routeCaption}
              </p>
            </motion.div>
          </div>

          {/* Right Column: Editorial Story, Interactive Highlights & Personality Cards */}
          <div className="lg:col-span-7">
            <div className="intro-reveal inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-champagne-text">
              <Sparkles className="h-3.5 w-3.5 text-champagne" />
              <span>{t.intro.eyebrow}</span>
            </div>

            <h2 className="intro-reveal mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl leading-[1.08]">
              {t.intro.heading}
            </h2>

            {/* Personal Introduction Paragraphs */}
            <div className="intro-reveal mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-[17px]">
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
                      className={`rounded-xl border p-3.5 text-left transition-colors duration-200 ${
                        isActive
                          ? "border-accent bg-accent text-accent-ink shadow-md"
                          : "border-border-subtle bg-card text-foreground hover:border-border-accent"
                      }`}
                    >
                      <div className="font-display text-2xl font-bold">{item.value}</div>
                      <div
                        className={`mt-0.5 font-mono text-[10px] uppercase tracking-wider ${
                          isActive ? "opacity-85" : "text-muted"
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
                  className="mt-3 rounded-xl border border-border-accent bg-surface px-4 py-3 text-xs sm:text-sm text-foreground"
                >
                  <span className="font-semibold text-champagne-text">
                    {activeHighlight.label}:
                  </span>{" "}
                  <span className="text-muted">{activeHighlight.detail}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Professional & Creative Personality Cards */}
            <div className="intro-reveal mt-9">
              <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne-text">
                {t.intro.personalityTitle}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {t.intro.personalityCards.map((card) => {
                  const isProfessional = card.id === "professional";
                  return (
                    <motion.div
                      key={card.id}
                      whileHover={{ y: -4 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className="editorial-card relative overflow-hidden rounded-2xl p-6"
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] ${
                          isProfessional ? "bg-accent" : "bg-champagne"
                        }`}
                      />

                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md border border-border-accent bg-surface px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-champagne-text">
                          {card.badge}
                        </span>
                        {isProfessional ? (
                          <Briefcase className="h-4 w-4 text-accent" />
                        ) : (
                          <Sparkles className="h-4 w-4 text-champagne" />
                        )}
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {card.description}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-border-subtle pt-3">
                        {card.traits.map((trait) => (
                          <li
                            key={trait}
                            className="flex items-center gap-2 text-xs font-medium text-foreground"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-champagne-text" />
                            <span>{trait}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="intro-reveal mt-8 flex flex-wrap items-center gap-4">
              {SITE_ASSETS.resumePdfSrc && (
                <a
                  href={SITE_ASSETS.resumePdfSrc}
                  download="Sheetal-Gajjar-Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-xs font-bold uppercase tracking-wider text-accent-ink shadow-md transition-opacity hover:opacity-92"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>{t.intro.resumeCta}</span>
                </a>
              )}

              <a
                href="#career"
                className="group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-champagne-text transition-colors hover:text-foreground"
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
