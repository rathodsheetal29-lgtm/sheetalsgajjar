"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clapperboard,
  Film,
  Laugh,
  Play,
  Sparkles,
} from "lucide-react";
import { InstagramIcon } from "@/components/icons/BrandIcons";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { CORPORATE_UNFILTERED_CONFIG } from "@/data/corporateUnfilteredData";

export function CorporateUnfilteredSection() {
  const { t } = useLanguage();
  const tr = t.corporateUnfiltered;
  const { title, handle, instagramUrl, reelSlots } = CORPORATE_UNFILTERED_CONFIG;

  const localizedSlots = reelSlots.map((slot) => {
    const slotTr = tr.reelSlots.find((s) => s.id === slot.id);
    return {
      ...slot,
      title: slotTr?.title ?? slot.title,
      topicTag: slotTr?.topicTag ?? slot.topicTag,
      description: slotTr?.description ?? slot.description,
    };
  });

  return (
    <section
      id="corporate-unfiltered"
      className="relative scroll-mt-24 overflow-x-clip py-20 sm:py-28"
    >
      {/* Subtle Instagram Sunset & Electric Navy Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float-slow absolute -left-24 top-20 h-80 w-80 rounded-full bg-rose-500/12 blur-3xl dark:bg-rose-500/18" />
        <div className="animate-float-reverse absolute -right-24 bottom-16 h-80 w-80 rounded-full bg-amber-500/12 blur-3xl dark:bg-purple-600/20" />
        <div className="absolute left-1/2 top-1/2 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-500/8 blur-3xl dark:bg-fuchsia-500/12" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Social-Media Creator Container */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2.25rem] border border-slate-900/10 dark:border-white/15 bg-white/88 dark:bg-[#07112b]/92 p-6 sm:p-10 shadow-2xl backdrop-blur-xl"
        >
          {/* Instagram Gradient Top Bar */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-amber-400 via-rose-500 to-purple-600"
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Brand Identity, Story & CTA (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              {/* Eyebrow & Instagram Handle Pill */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-rose-500/25 bg-rose-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-rose-700 dark:border-fuchsia-400/30 dark:bg-fuchsia-500/10 dark:text-fuchsia-300">
                  <Laugh className="h-3.5 w-3.5 text-amber-500" />
                  {tr.eyebrow}
                </span>
              </div>

              {/* Creator Ring + Title */}
              <div className="flex items-center gap-4">
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 p-[3px] shadow-lg shadow-rose-500/25">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-white dark:bg-[#060e24]">
                    <InstagramIcon className="h-7 w-7 text-rose-500 dark:text-fuchsia-300" />
                  </div>
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                    {title}
                  </h2>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-blue-700 dark:text-cyan-300">
                    {handle}
                  </p>
                </div>
              </div>

              {/* Tagline Callout */}
              <div className="inline-flex items-center gap-2 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/12 via-rose-500/10 to-purple-500/12 px-4 py-2 text-sm font-semibold text-slate-900 dark:text-amber-200">
                <Sparkles className="h-4 w-4 shrink-0 text-amber-500" />
                <span>{tr.tagline}</span>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {tr.description}
              </p>

              {/* Content Theme Tags */}
              <div className="flex flex-wrap gap-2">
                {tr.themes.map((theme) => (
                  <span
                    key={theme}
                    className="rounded-full border border-slate-900/10 dark:border-white/12 bg-slate-100/85 dark:bg-white/5 px-3 py-1 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200"
                  >
                    {theme}
                  </span>
                ))}
              </div>

              {/* Primary Instagram CTA Button */}
              <div className="pt-2">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-600/25 transition duration-300 hover:scale-[1.02] hover:shadow-xl hover:brightness-110"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>
                    {tr.followCtaPrefix} {handle} {tr.followCtaSuffix}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* Right Column: Instagram Reel Preview Cards (7 cols) */}
            <div className="lg:col-span-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-cyan-300">
                  <Clapperboard className="h-4 w-4 text-rose-500" />
                  <span>{tr.showcaseHeading}</span>
                </div>
                <span className="rounded-full border border-dashed border-slate-900/15 dark:border-white/15 bg-slate-50/80 dark:bg-white/5 px-3 py-0.5 font-mono text-[10px] text-slate-600 dark:text-slate-300">
                  {tr.editableSlotsBadge}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {localizedSlots.map((slot, idx) => {
                  const targetHref = slot.reelUrl ?? instagramUrl;

                  return (
                    <motion.a
                      key={slot.id}
                      href={targetHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -6, scale: 1.015 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className="group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] border border-slate-900/12 dark:border-white/15 bg-gradient-to-b from-[#0b1536] via-[#0e193d] to-[#1a1036] p-3 text-white shadow-xl transition hover:border-rose-400/60"
                    >
                      {/* Top Reel Progress Bar Aesthetic */}
                      <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
                        <span className="h-1 flex-1 rounded-full bg-gradient-to-r from-amber-400 via-rose-500 to-purple-500 opacity-80" />
                        <span className="font-mono text-[9px] font-semibold text-slate-300">
                          0{idx + 1}
                        </span>
                      </div>

                      {/* 9:14 Vertical Reel Thumbnail / Clean Editable Placeholder */}
                      <div className="relative aspect-[9/14] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050b1f]">
                        {slot.thumbnailSrc ? (
                          <>
                            <Image
                              src={slot.thumbnailSrc}
                              alt={slot.title}
                              fill
                              loading="lazy"
                              sizes="(max-width: 640px) 85vw, 220px"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/15">
                              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-rose-600 shadow-lg transition-transform group-hover:scale-110">
                                <Play className="ml-0.5 h-5 w-5 fill-current" />
                              </span>
                            </span>
                          </>
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-between bg-gradient-to-br from-[#0a1638] via-[#131d4a] to-[#27123f] p-3 text-center">
                            <span className="max-w-full rounded-full border border-dashed border-amber-400/40 bg-amber-400/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-amber-200">
                              {tr.editableReelSlotBadge}
                            </span>

                            <div className="flex w-full min-w-0 flex-col items-center gap-2">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-rose-300 shadow-inner transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                                <Film className="h-5 w-5" />
                              </span>
                              <p className="w-full break-words font-display text-base font-bold leading-snug text-white">
                                {slot.title}
                              </p>
                              <p className="w-full break-words text-[11px] leading-relaxed text-slate-300">
                                {slot.description}
                              </p>
                            </div>

                            <span className="inline-flex max-w-full items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 font-mono text-[9px] font-semibold text-cyan-200">
                              <InstagramIcon className="h-3 w-3 shrink-0 text-fuchsia-300" />
                              <span className="truncate">{handle}</span>
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Card Footer */}
                      <div className="mt-3 flex items-center justify-between gap-2 px-1">
                        <span className="truncate font-mono text-[10px] font-medium text-cyan-200">
                          {slot.topicTag}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-semibold text-amber-300 group-hover:text-white">
                          <span>{slot.reelUrl ? tr.watchReelLabel : tr.openIgLabel}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
