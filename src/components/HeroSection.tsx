"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  Compass,
  FolderGit2,
  MessageSquareHeart,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SITE_ASSETS } from "@/data/siteConfig";
import { PortraitPlaceholder } from "@/components/PortraitPlaceholder";
import { MagneticLink } from "@/components/MagneticButton";

export function HeroSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const rafMoveRef = useRef<number | null>(null);
  const pendingPointerRef = useRef({ normX: 0.5, normY: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches) return;

    let revertFn: (() => void) | undefined;
    let cancelled = false;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled || !sectionRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          gsap.to(".hero-parallax-portrait", {
            y: 34,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.85,
            },
          });
        }, sectionRef);
        revertFn = () => ctx.revert();
      }
    );

    return () => {
      cancelled = true;
      revertFn?.();
      if (rafMoveRef.current !== null) cancelAnimationFrame(rafMoveRef.current);
    };
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    pendingPointerRef.current = {
      normX: (e.clientX - rect.left) / rect.width,
      normY: (e.clientY - rect.top) / rect.height,
    };

    if (rafMoveRef.current !== null) return;
    rafMoveRef.current = requestAnimationFrame(() => {
      rafMoveRef.current = null;
      const { normX, normY } = pendingPointerRef.current;
      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(680px circle at ${(normX * 100).toFixed(1)}% ${(normY * 100).toFixed(1)}%, rgba(185, 164, 119, 0.14), rgba(29, 81, 67, 0.16) 42%, transparent 74%)`;
      }
      if (portraitWrapRef.current) {
        const rx = ((0.5 - normY) * 5).toFixed(2);
        const ry = ((normX - 0.5) * 6).toFixed(2);
        portraitWrapRef.current.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
    });
  };

  const handleMouseLeave = () => {
    if (portraitWrapRef.current) {
      portraitWrapRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* Centralized Emerald / Warm Ivory Editorial Canvas (zero CSS filter blur layers) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--hero-gradient)" }}
      />

      {/* Interactive Pointer Glint (rAF DOM only, zero React re-render) */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(680px circle at 52% 40%, rgba(185, 164, 119, 0.12), rgba(29, 81, 67, 0.14) 42%, transparent 74%)",
        }}
      />

      {/* Fine Editorial Architectural Border Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-20 bottom-10 hidden lg:block border border-border-subtle/60"
      />

      {/* Main Editorial Hero Composition */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left Column: Expressive Serif Identity & Actions */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="inline-flex items-center gap-2.5 border-b border-border-accent pb-2 font-mono text-xs uppercase tracking-[0.22em] text-champagne-text">
            <Sparkles className="h-3.5 w-3.5 text-champagne" />
            <span>{t.hero.badge}</span>
          </div>

          {/* Oversized Bold Editorial Name */}
          <h1 className="animate-name-reveal mt-6 font-display text-5xl font-bold tracking-tight text-foreground sm:text-7xl lg:text-[5.25rem] leading-[0.98]">
            {t.hero.name}
          </h1>

          <div className="mt-6 space-y-2.5">
            <p className="text-xl font-semibold tracking-tight text-champagne-text sm:text-2xl">
              {t.hero.role}
            </p>
            <p className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-muted">
              <span className="h-1.5 w-6 shrink-0 bg-accent" />
              <span>{t.hero.experienceLine}</span>
            </p>
          </div>

          <blockquote className="mt-7 max-w-xl border-l-2 border-champagne pl-5 text-base leading-relaxed text-muted sm:text-lg">
            &ldquo;{t.hero.description}&rdquo;
          </blockquote>

          {/* Clean Editorial Action Row */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticLink
              href="#career"
              className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-accent-ink shadow-lg transition-opacity hover:opacity-92"
            >
              <Compass className="h-4 w-4" />
              <span>{t.hero.ctaJourney}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticLink>

            <MagneticLink
              href="#projects"
              className="inline-flex items-center gap-2.5 rounded-full border border-border-accent bg-surface/80 px-6 py-3.5 text-sm font-semibold text-foreground transition-colors duration-200 hover:bg-card"
            >
              <FolderGit2 className="h-4 w-4 text-champagne-text" />
              <span>{t.hero.ctaProjects}</span>
            </MagneticLink>

            <MagneticLink
              href="#contact"
              className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold text-champagne-text underline-offset-4 hover:underline"
            >
              <MessageSquareHeart className="h-4 w-4" />
              <span>{t.hero.ctaConnect}</span>
            </MagneticLink>
          </div>
        </div>

        {/* Right Column: Clean Magazine-Style Portrait Frame */}
        <div className="hero-parallax-portrait lg:col-span-5 relative mx-auto w-full max-w-[340px] sm:max-w-[430px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 -right-3 h-full w-full rounded-2xl border border-border-accent/55 hidden sm:block"
          />
          <div ref={portraitWrapRef} className="transition-transform duration-200 ease-out">
            <PortraitPlaceholder
              variant="hero"
              imageSrc={SITE_ASSETS.heroPortraitSrc}
              imageAlt="Sheetal Gajjar portrait at tech conference"
              title={t.hero.portraitTitle}
              subtitle={t.hero.portraitSubtitle}
              hint={t.hero.portraitHint}
              footerLeft={t.hero.floatingRoleTag}
              footerRight={t.hero.floatingFocusTag}
            />
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#highlights"
        aria-label={t.hero.scrollLabel}
        className="group absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-champagne-text"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
          {t.hero.scrollLabel}
        </span>
        <ArrowDown className="h-3.5 w-3.5 animate-scroll-pulse" />
      </a>
    </section>
  );
}
