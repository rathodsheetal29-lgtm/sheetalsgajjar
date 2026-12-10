"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "@/components/icons/BrandIcons";
import { SOCIAL_PROFILES } from "@/data/siteConfig";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import type { SocialProfileConfig } from "@/types/portfolio";

const SOCIAL_ICONS: Record<SocialProfileConfig["id"], typeof InstagramIcon> = {
  instagram: InstagramIcon,
  youtube: YouTubeIcon,
  linkedin: LinkedInIcon,
  facebook: FacebookIcon,
};

export function SocialMediaSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedPendingId, setSelectedPendingId] = useState<string | null>(null);

  useGsapReveal(sectionRef, { selector: ".social-card", stagger: 0.08 });

  return (
    <section id="social" ref={sectionRef} className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-purple-600 dark:text-purple-400">
            <Sparkles className="h-3.5 w-3.5 text-blue-500" />
            {t.social.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {t.social.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.social.subheading}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SOCIAL_PROFILES.map((profile) => {
            const Icon = SOCIAL_ICONS[profile.id];
            const isLive = Boolean(profile.url);
            const isPendingSelected = selectedPendingId === profile.id;

            const cardContent = (
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/85 dark:bg-[#0b1738]/90 text-blue-600 dark:text-blue-300 shadow-sm">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/75 dark:bg-white/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-700 dark:text-slate-200">
                      {isLive ? t.social.visitLabel : t.social.pendingLabel}
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {profile.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-blue-700 dark:text-blue-300">
                    {profile.handle}
                  </p>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {t.social.taglines[profile.id] ?? profile.tagline}
                  </p>
                </div>

                {isPendingSelected && !isLive && (
                  <p className="mt-4 rounded-xl border border-dashed border-purple-500/40 bg-purple-500/10 p-2.5 font-mono text-[10px] leading-relaxed text-purple-700 dark:text-purple-200">
                    {t.social.pendingNotice}
                  </p>
                )}
              </div>
            );

            return isLive && profile.url ? (
              <motion.a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="social-card group relative overflow-hidden rounded-3xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-[#09122b]/85 p-6 shadow-lg backdrop-blur-xl transition-colors hover:border-blue-500/45"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${profile.accent} opacity-60 transition-opacity group-hover:opacity-100`}
                />
                {cardContent}
              </motion.a>
            ) : (
              <motion.button
                key={profile.id}
                type="button"
                onClick={() =>
                  setSelectedPendingId((prev) => (prev === profile.id ? null : profile.id))
                }
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="social-card group relative overflow-hidden rounded-3xl border border-dashed border-slate-900/15 dark:border-white/15 bg-white/80 dark:bg-[#09122b]/80 p-6 text-left shadow-lg backdrop-blur-xl transition-colors hover:border-purple-500/45"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${profile.accent} opacity-50 transition-opacity group-hover:opacity-90`}
                />
                {cardContent}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
