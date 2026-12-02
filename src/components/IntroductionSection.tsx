"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SITE_ASSETS } from "@/data/siteConfig";
import { PortraitPlaceholder } from "@/components/PortraitPlaceholder";
import { useGsapReveal } from "@/hooks/useGsapReveal";

export function IntroductionSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useGsapReveal(sectionRef, { selector: ".intro-reveal", y: 28, duration: 0.75, stagger: 0.1 });

  return (
    <section id="about" ref={sectionRef} className="relative scroll-mt-24 py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-80 -translate-y-1/2 bg-gradient-to-r from-blue-600/5 via-purple-600/10 to-indigo-600/5 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Replaceable Profile Photo Placeholder */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            className="intro-reveal lg:col-span-5 mx-auto w-full max-w-sm sm:max-w-md"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-purple-600/20 via-blue-600/15 to-transparent blur-xl"
              />
              <PortraitPlaceholder
                variant="intro"
                imageSrc={SITE_ASSETS.aboutPortraitSrc}
                title={t.intro.photoTitle}
                subtitle={t.intro.photoSubtitle}
                hint={t.intro.photoHint}
                badgeLeft="ABOUT · PROFILE"
                badgeRight="PHOTO"
              />
            </div>
          </motion.div>

          {/* Right Column: Editorial Copy & Pillars */}
          <div className="lg:col-span-7">
            <div className="intro-reveal inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
              <Sparkles className="h-3.5 w-3.5 text-purple-500" />
              <span>{t.intro.eyebrow}</span>
            </div>

            <h2 className="intro-reveal mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              <span className="bg-gradient-to-r from-[#0a1638] via-blue-700 to-purple-700 dark:from-white dark:via-blue-200 dark:to-purple-300 bg-clip-text text-transparent">
                {t.intro.heading}
              </span>
            </h2>

            <p className="intro-reveal mt-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
              {t.intro.body}
            </p>

            <div className="intro-reveal mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {t.intro.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white/75 dark:bg-[#0a132c]/70 p-4 backdrop-blur-md transition hover:border-blue-500/40"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                    <span>{pillar.title}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.subtitle}
                  </p>
                </div>
              ))}
            </div>

            <div className="intro-reveal mt-8">
              <div className="flex flex-wrap gap-2">
                {t.intro.skillsTags.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3.5 py-1.5 font-mono text-[11px] font-medium text-blue-700 dark:text-blue-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-7">
                <a
                  href="#skills"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-blue-300 transition hover:text-purple-600 dark:hover:text-purple-300"
                >
                  <span>{t.intro.careerCta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
