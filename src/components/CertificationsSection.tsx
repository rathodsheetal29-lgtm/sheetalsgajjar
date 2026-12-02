"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Award, BadgeCheck, ShieldCheck, Sparkles } from "lucide-react";
import { CERTIFICATIONS_LIST } from "@/data/siteConfig";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import type { CertificationEntry } from "@/types/portfolio";

const BADGE_ICON: Record<CertificationEntry["badgeType"], typeof Award> = {
  award: Award,
  certificate: BadgeCheck,
  leadership: ShieldCheck,
};

export function CertificationsSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useGsapReveal(sectionRef, { selector: ".cert-card", stagger: 0.1 });

  return (
    <section id="achievements" ref={sectionRef} className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-purple-600 dark:text-purple-400">
            <Sparkles className="h-3.5 w-3.5 text-blue-500" />
            {t.certifications.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {t.certifications.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.certifications.subheading}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CERTIFICATIONS_LIST.map((cert) => {
            const Icon = BADGE_ICON[cert.badgeType];

            return (
              <motion.article
                key={cert.id}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className={`cert-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-7 shadow-lg backdrop-blur-xl transition-colors duration-300 ${
                  cert.isPlaceholder
                    ? "border-dashed border-purple-500/35 bg-white/70 dark:bg-[#09122b]/70"
                    : "border-blue-500/35 bg-gradient-to-b from-white/95 to-blue-50/60 dark:from-[#0d193d]/95 dark:to-[#081028]/95 hover:border-blue-400/60"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md">
                      <Icon className="h-5 w-5" />
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        cert.isPlaceholder
                          ? "border border-dashed border-purple-500/40 bg-purple-500/10 text-purple-700 dark:text-purple-300"
                          : "bg-blue-500/15 text-blue-700 dark:text-blue-300"
                      }`}
                    >
                      {cert.isPlaceholder
                        ? t.certifications.editableBadge
                        : t.certifications.verifiedBadge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
                    {cert.issuer}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-900/10 dark:border-white/10 pt-4 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <span>{cert.year}</span>
                  <span className="h-1.5 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-75" />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
