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
  Laugh,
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
  "corporate-unfiltered": Laugh,
  "lifestyle-adventures": Compass,
};

const BENTO_SPAN_MAP: Record<CreativeVentureId, string> = {
  kidspro: "lg:col-span-5",
  "rishi-magic-bag": "lg:col-span-7",
  "content-creation": "lg:col-span-7",
  "music-songwriting": "lg:col-span-5",
  "ai-experiments": "lg:col-span-6",
  "visual-production": "lg:col-span-6",
  "corporate-unfiltered": "lg:col-span-5",
  "lifestyle-adventures": "lg:col-span-7",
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
  const featuredVideos = venture.videos?.slice(0, 2) ?? [];

  return (
    <motion.article
      id={venture.id === "lifestyle-adventures" ? "life-beyond" : undefined}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.36, delay: index * 0.04 }}
      whileHover={{ y: -4 }}
      className={`${spanClass} editorial-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7 transition-colors duration-200 hover:border-border-accent`}
    >
      {/* Subtle Project-Specific Wash & Top Expressive Bar */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${venture.accentGradient} opacity-35 transition-opacity duration-300 group-hover:opacity-60`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${venture.pillGradient} opacity-90`}
      />

      <div className="relative z-10 space-y-5">
        {/* Card Header Row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${venture.pillGradient} text-white shadow-sm transition-transform duration-300 group-hover:scale-105`}
            >
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-champagne-text">
                {venture.categoryLabel}
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-[1.7rem]">
                {venture.title}
              </h3>
            </div>
          </div>

          {venture.id === "music-songwriting" ? (
            <AnimatedAudioBars />
          ) : (
            <span className="font-mono text-xs font-semibold text-muted">0{index + 1}</span>
          )}
        </div>

        <p className="text-sm leading-relaxed text-muted">{venture.description}</p>

        {/* Character Cast */}
        {venture.characters && (
          <div className="flex flex-wrap items-center gap-2.5">
            {venture.characters.map((char) => (
              <div
                key={char.id}
                className="flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-2.5 py-1.5"
              >
                <CreativeCharacterAvatar characterId={char.id} className="h-8 w-8" />
                <span className="text-xs font-bold text-foreground">{char.name}</span>
              </div>
            ))}
          </div>
        )}

        {/* Larger Expressive Video Thumbnail Gallery */}
        {featuredVideos.length > 0 && (
          <div
            className={`grid gap-3 ${
              featuredVideos.length > 1 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
            }`}
          >
            {featuredVideos.map((video) => (
              <a
                key={video.id}
                href={video.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/vid overflow-hidden rounded-xl border border-border-subtle bg-surface transition-colors hover:border-border-accent"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#0D211C]">
                  <Image
                    src={video.thumbnailUrl}
                    alt={video.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 90vw, 320px"
                    className="object-cover transition-transform duration-500 group-hover/vid:scale-105"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover/vid:bg-black/10">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-ink shadow-md transition-transform duration-300 group-hover/vid:scale-110">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </span>
                  </span>
                  <span className="absolute left-2 top-2 rounded-md bg-[#102C26]/85 px-2 py-0.5 font-mono text-[9px] font-semibold text-[#E9DFC9]">
                    {video.tag}
                  </span>
                </div>
                <div className="p-2.5">
                  <p className="line-clamp-1 text-xs font-bold text-foreground group-hover/vid:text-champagne-text">
                    {video.title}
                  </p>
                </div>
              </a>
            ))}
          </div>
        )}

        {venture.id === "kidspro" && (
          <>
            <KidsProProductArtwork />
            {venture.pillars && (
              <div className="flex flex-wrap gap-1.5">
                {venture.pillars.map((p) => (
                  <span
                    key={p.title}
                    className="rounded-md border border-border-subtle bg-surface px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground"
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
                    className="rounded-md border border-border-subtle bg-surface px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground"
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
                    className="rounded-md border border-border-subtle bg-surface px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground"
                  >
                    {p.title}
                  </span>
                ))}
              </div>
            )}
          </>
        )}

        {venture.id === "corporate-unfiltered" && venture.pillars && (
          <div className="space-y-3 rounded-xl border border-border-accent bg-surface p-4">
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold text-champagne-text">
              <span>@corporate.unfiltered29</span>
              <span>Instagram Reels</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {venture.pillars.map((p) => (
                <span
                  key={p.title}
                  className="rounded-md border border-border-subtle bg-card px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground"
                >
                  {p.title}
                </span>
              ))}
            </div>
          </div>
        )}

        {venture.id === "lifestyle-adventures" && (
          <>
            <LifestyleHorizonArtwork />
            {venture.passions && (
              <div className="flex flex-wrap gap-1.5">
                {venture.passions.map((p) => (
                  <span
                    key={p.id}
                    className="rounded-md border border-border-subtle bg-surface px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground"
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
      <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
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
                className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3 py-1.5 font-mono text-[10px] font-semibold text-champagne-text transition-colors hover:border-border-accent"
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
          className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${venture.pillGradient} px-4 py-2 text-xs font-semibold text-white shadow-sm transition-transform hover:scale-[1.02]`}
        >
          <span>{exploreCta}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.article>
  );
}
