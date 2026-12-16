"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import {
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
};

export function SocialMediaSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useGsapReveal(sectionRef, { selector: ".social-card", stagger: 0.08 });

  return (
    <section id="social" ref={sectionRef} className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-champagne-text">
            <Sparkles className="h-3.5 w-3.5 text-champagne" />
            {t.social.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {t.social.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">{t.social.subheading}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SOCIAL_PROFILES.map((profile) => {
            const Icon = SOCIAL_ICONS[profile.id];

            return (
              <motion.a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="social-card editorial-card group relative overflow-hidden rounded-2xl p-6 transition-colors hover:border-border-accent"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-champagne via-accent to-champagne opacity-70"
                />

                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-accent bg-surface text-accent transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-surface px-3 py-1 font-mono text-[10px] font-semibold text-champagne-text">
                        {t.social.visitLabel}
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold text-foreground">
                      {profile.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-champagne-text">
                      {profile.handle}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted">
                      {t.social.taglines[profile.id] ?? profile.tagline}
                    </p>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
