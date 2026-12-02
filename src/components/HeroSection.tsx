"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  Compass,
  Cpu,
  FolderGit2,
  GitBranch,
  Layers,
  MessageSquareHeart,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SITE_ASSETS } from "@/data/siteConfig";
import { PortraitPlaceholder } from "@/components/PortraitPlaceholder";
import { MagneticLink } from "@/components/MagneticButton";

const FLOATING_TECH_BADGES = [
  {
    label: "Android",
    sub: "Kotlin · Jetpack",
    icon: Smartphone,
    position: "-top-4 -left-2 sm:-left-7",
    delay: "0s",
    depth: 14,
    accent: "from-emerald-400/25 to-blue-500/25 border-emerald-400/35 text-emerald-700 dark:text-emerald-300",
  },
  {
    label: "iOS",
    sub: "Swift · SwiftUI",
    icon: Cpu,
    position: "top-20 -right-2 sm:-right-9",
    delay: "0.9s",
    depth: -16,
    accent: "from-blue-500/25 to-indigo-500/25 border-blue-400/35 text-blue-700 dark:text-blue-300",
  },
  {
    label: "Cross-Platform",
    sub: "Flutter · RN",
    icon: Layers,
    position: "bottom-20 -left-2 sm:-left-8",
    delay: "1.4s",
    depth: 18,
    accent: "from-purple-500/25 to-fuchsia-500/25 border-purple-400/35 text-purple-700 dark:text-purple-300",
  },
  {
    label: "Agile Delivery",
    sub: "CI/CD · Scale",
    icon: GitBranch,
    position: "-bottom-4 right-2 sm:-right-5",
    delay: "0.5s",
    depth: -12,
    accent: "from-sky-500/25 to-purple-500/25 border-sky-400/35 text-sky-700 dark:text-sky-300",
  },
];

const HERO_PARTICLES = [
  { top: "16%", left: "14%", size: "h-1.5 w-1.5", color: "bg-blue-400/60", duration: "5s" },
  { top: "24%", left: "48%", size: "h-2 w-2", color: "bg-purple-400/50", duration: "7s" },
  { top: "68%", left: "18%", size: "h-1.5 w-1.5", color: "bg-cyan-400/55", duration: "6s" },
  { top: "76%", left: "54%", size: "h-2 w-2", color: "bg-indigo-400/50", duration: "8s" },
  { top: "20%", left: "84%", size: "h-1.5 w-1.5", color: "bg-purple-300/60", duration: "6.5s" },
  { top: "62%", left: "90%", size: "h-2 w-2", color: "bg-blue-300/55", duration: "7.5s" },
];

export function HeroSection() {
  const { t } = useLanguage();
  const [pointer, setPointer] = useState({ x: 50, y: 40 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.to(".hero-parallax-slow", {
          y: -65,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
        gsap.to(".hero-parallax-portrait", {
          y: 38,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width;
    const normY = (e.clientY - rect.top) / rect.height;
    setPointer({ x: normX * 100, y: normY * 100 });

    if (!window.matchMedia("(pointer: coarse)").matches) {
      setTilt({
        rx: (0.5 - normY) * 8,
        ry: (normX - 0.5) * 10,
        px: (normX - 0.5) * 18,
        py: (normY - 0.5) * 14,
      });
    }
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* Base Editorial Navy / Light Canvas */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,#e0e7ff_0%,#f6f8fc_55%,#eef2ff_100%)] dark:bg-[radial-gradient(ellipse_at_top,#0c1a42_0%,#040816_58%,#030510_100%)]" />

      {/* Interactive Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(640px circle at ${pointer.x}% ${pointer.y}%, rgba(59, 130, 246, 0.18), rgba(147, 51, 234, 0.12) 38%, transparent 72%)`,
        }}
      />

      {/* Ambient Gradient Orbs */}
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(${tilt.px * -0.5}px, ${tilt.py * -0.5}px, 0)` }}
        className="hero-parallax-slow pointer-events-none absolute -top-28 -left-24 h-80 w-80 sm:h-96 sm:w-96 rounded-full bg-blue-600/20 dark:bg-blue-600/25 blur-3xl animate-float-slow transition-transform duration-300"
      />
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(${tilt.px * 0.5}px, ${tilt.py * 0.5}px, 0)` }}
        className="hero-parallax-slow pointer-events-none absolute top-1/3 -right-24 h-80 w-80 sm:h-[28rem] sm:w-[28rem] rounded-full bg-purple-600/20 dark:bg-purple-600/25 blur-3xl animate-float-reverse transition-transform duration-300"
      />

      {/* Subtle Ambient Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {HERO_PARTICLES.map((particle, idx) => (
          <span
            key={idx}
            style={{ top: particle.top, left: particle.left, animationDuration: particle.duration }}
            className={`absolute rounded-full ${particle.size} ${particle.color} animate-float-slow hidden sm:block`}
          />
        ))}
      </div>

      {/* Subtle Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* 3D Floating Geometric Elements */}
      <div aria-hidden="true" className="hero-parallax-slow pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute top-28 left-[8%] h-14 w-14 rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-500/15 to-purple-500/10 backdrop-blur-sm animate-float-slow hidden md:block"
          style={{
            transform: `perspective(600px) rotateX(${22 + tilt.rx}deg) rotateY(${-24 + tilt.ry}deg) translate3d(${tilt.px * 0.4}px, ${tilt.py * 0.4}px, 0)`,
          }}
        />
        <div
          style={{ transform: `translate3d(${tilt.px * -0.45}px, ${tilt.py * -0.45}px, 0)` }}
          className="absolute bottom-28 left-[42%] h-10 w-10 rounded-full border border-purple-500/35 bg-purple-500/10 shadow-[0_0_25px_rgba(168,85,247,0.28)] animate-float-reverse hidden lg:block transition-transform duration-300"
        />
        <div className="absolute top-36 right-[44%] h-20 w-20 rounded-full border border-dashed border-blue-400/25 animate-orbit-slow hidden lg:block" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Editorial Typography & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-white/75 dark:bg-[#0c1738]/75 px-4 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-300 shadow-sm backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-purple-500" />
            <span>{t.hero.badge}</span>
          </motion.div>

          {/* Animated Name Reveal */}
          <div className="mt-6 overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl leading-[1.03]"
            >
              <span className="bg-gradient-to-r from-[#0a1638] via-blue-600 to-purple-600 dark:from-white dark:via-blue-300 dark:to-purple-400 bg-clip-text text-transparent animate-gradient-text">
                {t.hero.name}
              </span>
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="mt-5 space-y-2"
          >
            <p className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              {t.hero.role}
            </p>
            <p className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm font-medium uppercase tracking-wider text-blue-700 dark:text-blue-300">
              <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
              <span>{t.hero.experienceLine}</span>
            </p>
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="mt-6 max-w-2xl border-l-2 border-blue-500/60 dark:border-purple-400/60 pl-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
          >
            &ldquo;{t.hero.description}&rdquo;
          </motion.blockquote>

          {/* 3 Magnetic Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticLink
              href="#career"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0e225c] via-blue-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-shadow duration-300 hover:shadow-xl hover:shadow-purple-600/35"
            >
              <Compass className="h-4 w-4" />
              <span>{t.hero.ctaJourney}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticLink>

            <MagneticLink
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-slate-900/15 dark:border-white/15 bg-white/80 dark:bg-[#0b1636]/75 px-6 py-3.5 text-sm font-semibold text-slate-900 dark:text-white backdrop-blur-md transition-colors duration-300 hover:border-blue-500/50"
            >
              <FolderGit2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>{t.hero.ctaProjects}</span>
            </MagneticLink>

            <MagneticLink
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-purple-500/35 bg-purple-500/10 px-6 py-3.5 text-sm font-semibold text-purple-700 dark:text-purple-300 transition-colors duration-300 hover:bg-purple-500/20"
            >
              <MessageSquareHeart className="h-4 w-4" />
              <span>{t.hero.ctaConnect}</span>
            </MagneticLink>
          </motion.div>
        </div>

        {/* Right Column: 3D Depth Portrait Card & Floating Tech Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2 }}
          className="hero-parallax-portrait lg:col-span-5 relative mx-auto w-full max-w-[330px] sm:max-w-md"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-blue-600/25 via-indigo-500/15 to-purple-600/25 blur-2xl"
          />

          <motion.div
            animate={{
              rotateX: tilt.rx,
              rotateY: tilt.ry,
            }}
            transition={{ type: "spring", stiffness: 140, damping: 20 }}
            style={{ transformPerspective: 1000 }}
          >
            <PortraitPlaceholder
              variant="hero"
              imageSrc={SITE_ASSETS.heroPortraitSrc}
              title={t.hero.portraitTitle}
              subtitle={t.hero.portraitSubtitle}
              hint={t.hero.portraitHint}
              footerLeft={t.hero.floatingRoleTag}
              footerRight={t.hero.floatingFocusTag}
            />
          </motion.div>

          {FLOATING_TECH_BADGES.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.label}
                whileHover={{ scale: 1.07, y: -3 }}
                animate={{
                  x: (tilt.px / 18) * badge.depth * 0.4,
                  y: (tilt.py / 14) * badge.depth * 0.4,
                }}
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
                style={{ animationDelay: badge.delay }}
                className={`absolute ${badge.position} ${
                  index % 2 === 0 ? "animate-float-slow" : "animate-float-reverse"
                } z-20 flex cursor-default items-center gap-2 rounded-2xl border bg-gradient-to-br ${badge.accent} bg-white/90 dark:bg-[#091330]/90 px-3 py-2 shadow-lg backdrop-blur-xl`}
              >
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl bg-white/80 dark:bg-white/10">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <div className="text-[11px] sm:text-xs font-bold">{badge.label}</div>
                  <div className="font-mono text-[9px] sm:text-[10px] opacity-80">{badge.sub}</div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <a
        href="#highlights"
        aria-label={t.hero.scrollLabel}
        className="group absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 transition hover:text-blue-600 dark:hover:text-blue-300"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.22em]">{t.hero.scrollLabel}</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-slate-900/20 dark:border-white/25 p-1">
          <span className="h-2 w-1 rounded-full bg-gradient-to-b from-blue-500 to-purple-500 animate-scroll-pulse" />
        </span>
        <ArrowDown className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-y-0.5" />
      </a>
    </section>
  );
}
