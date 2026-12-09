"use client";

import type { ComponentType, SVGProps } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Camera,
  Compass,
  Globe,
  GraduationCap,
  Mail,
  Music2,
  Play,
  Sparkles,
} from "lucide-react";
import { InstagramIcon, YouTubeIcon } from "@/components/icons/BrandIcons";
import { CreativeCharacterAvatar } from "@/components/icons/CreativeCharacterIcons";
import {
  AiStudioCanvasArtwork,
  AnimatedAudioBars,
  KidsProProductArtwork,
  LifestyleHorizonArtwork,
  ViewfinderTimelineArtwork,
} from "@/components/icons/CreativeVisuals";
import type { CreativeVentureId, CreativeVentureItem } from "@/types/portfolio";

export const CREATIVE_VENTURE_ICONS: Record<
  CreativeVentureId,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  kidspro: GraduationCap,
  "rishi-magic-bag": BookOpen,
  "content-creation": YouTubeIcon,
  "music-songwriting": Music2,
  "ai-experiments": Sparkles,
  "visual-production": Camera,
  "lifestyle-adventures": Compass,
};

const BENTO_SPAN_MAP: Record<CreativeVentureId, string> = {
  kidspro: "lg:col-span-6",
  "rishi-magic-bag": "lg:col-span-6",
  "content-creation": "lg:col-span-7",
  "music-songwriting": "lg:col-span-5",
  "ai-experiments": "lg:col-span-7",
  "visual-production": "lg:col-span-5",
  "lifestyle-adventures": "md:col-span-2 lg:col-span-12",
};

const LINK_PLATFORM_ICONS = {
  youtube: YouTubeIcon,
  instagram: InstagramIcon,
  website: Globe,
  email: Mail,
} as const;

interface CreativeVentureCardProps {
  venture: CreativeVentureItem;
  index: number;
  exploreCta: string;
  onExplore: (id: CreativeVentureId) => void;
}

export function CreativeVentureCard({
  venture,
  index,
  exploreCta,
  onExplore,
}: CreativeVentureCardProps) {
  const Icon = CREATIVE_VENTURE_ICONS[venture.iconKey];
  const spanClass = BENTO_SPAN_MAP[venture.id] ?? "lg:col-span-6";
  const leadVideo = venture.videos?.[0] ?? null;

  return (
    <motion.article
      id={venture.id === "lifestyle-adventures" ? "life-beyond" : undefined}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.38, delay: index * 0.05 }}
      whileHover={{ y: -6, scale: 1.008 }}
      className={`${spanClass} group relative flex flex-col justify-between overflow-hidden rounded-[1.85rem] border border-slate-900/10 dark:border-white/10 bg-white/88 dark:bg-[#08122f]/90 p-6 sm:p-7 shadow-xl backdrop-blur-xl transition-all duration-300 ${venture.borderGlow}`}
    >
      {/* Colorful Category Wash & Animated Top Edge */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${venture.accentGradient} opacity-65 transition-opacity duration-300 group-hover:opacity-100`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${venture.pillGradient} opacity-85`}
      />

      <div className="relative z-10 space-y-4">
        {/* Card Top Row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${venture.pillGradient} text-white shadow-md transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105`}
            >
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <p
                className={`font-mono text-[10px] font-bold uppercase tracking-wider ${venture.badgeTextClass}`}
              >
                {venture.categoryLabel}
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {venture.title}
              </h3>
            </div>
          </div>

          {venture.id === "music-songwriting" ? (
            <AnimatedAudioBars />
          ) : (
            <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
              0{index + 1}
            </span>
          )}
        </div>

        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          {venture.description}
        </p>

        {/* Distinct Visual Identities Per Venture */}
        {venture.characters && (
          <div className="flex flex-wrap items-center gap-2.5">
            {venture.characters.map((char) => (
              <div
                key={char.id}
                className="flex items-center gap-2 rounded-2xl border border-white/25 bg-white/75 dark:bg-black/30 px-2.5 py-1.5 shadow-sm"
              >
                <CreativeCharacterAvatar characterId={char.id} className="h-8 w-8" />
                <span className="text-xs font-bold text-slate-800 dark:text-white">
                  {char.name}
                </span>
              </div>
            ))}
          </div>
        )}

        {leadVideo && (
          <a
            href={leadVideo.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 overflow-hidden rounded-2xl border border-slate-900/10 dark:border-white/15 bg-white/80 dark:bg-[#040a1d]/85 p-2 shadow-sm transition hover:border-cyan-400/60"
          >
            <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-xl bg-slate-950">
              <Image
                src={leadVideo.thumbnailUrl}
                alt={leadVideo.title}
                fill
                loading="lazy"
                sizes="112px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                <Play className="h-4 w-4 fill-white text-white" />
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-mono text-[10px] font-semibold text-rose-600 dark:text-cyan-300">
                {leadVideo.tag}
              </p>
              <p className="line-clamp-2 text-xs font-bold text-slate-900 dark:text-white">
                {leadVideo.title}
              </p>
            </div>
          </a>
        )}

        {venture.id === "kidspro" && (
          <>
            <KidsProProductArtwork />
            {venture.pillars && (
              <div className="flex flex-wrap gap-1.5">
                {venture.pillars.map((p) => (
                  <span
                    key={p.title}
                    className="rounded-full border border-sky-500/25 bg-sky-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-sky-800 dark:text-sky-200"
                  >
                    {p.title}
                  </span>
                ))}
              </div>
            )}
          </>
        )}

        {venture.id === "ai-experiments" && (
          <>
            <AiStudioCanvasArtwork />
            {venture.pillars && (
              <div className="flex flex-wrap gap-1.5">
                {venture.pillars.map((p) => (
                  <span
                    key={p.title}
                    className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-cyan-800 dark:text-cyan-200"
                  >
                    {p.title}
                  </span>
                ))}
              </div>
            )}
          </>
        )}

        {venture.id === "visual-production" && (
          <>
            <ViewfinderTimelineArtwork />
            {venture.pillars && (
              <div className="flex flex-wrap gap-1.5">
                {venture.pillars.map((p) => (
                  <span
                    key={p.title}
                    className="rounded-full border border-sky-500/25 bg-sky-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-sky-800 dark:text-sky-200"
                  >
                    {p.title}
                  </span>
                ))}
              </div>
            )}
          </>
        )}

        {venture.id === "lifestyle-adventures" && (
          <>
            <LifestyleHorizonArtwork />
            {venture.passions && (
              <div className="flex flex-wrap gap-1.5">
                {venture.passions.map((p) => (
                  <span
                    key={p.id}
                    className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-800 dark:text-emerald-200"
                  >
                    {p.title}
                  </span>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Footer Links & Explore Action */}
      <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 dark:border-white/10 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          {venture.externalLinks?.map((link) => {
            const LinkIcon = LINK_PLATFORM_ICONS[link.platform];
            const isEmail = link.url.startsWith("mailto:");
            return (
              <a
                key={link.id}
                href={link.url}
                target={isEmail ? undefined : "_blank"}
                rel={isEmail ? undefined : "noopener noreferrer"}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/15 dark:border-white/20 bg-white/80 dark:bg-white/5 px-3 py-1.5 font-mono text-[10px] font-semibold text-slate-800 dark:text-cyan-200 transition hover:border-cyan-400/60"
              >
                <LinkIcon className="h-3.5 w-3.5" />
                <span>{link.handle}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onExplore(venture.id)}
          className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${venture.pillGradient} px-4 py-2 text-xs font-semibold text-white shadow-md transition hover:scale-[1.03] hover:brightness-110`}
        >
          <span>{exploreCta}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.article>
  );
}
