"use client";

import type { ComponentType, SVGProps } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bike,
  Camera,
  CheckCircle2,
  Compass,
  Flame,
  Globe,
  Mail,
  Play,
  UtensilsCrossed,
  Video,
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
import { useLanguage } from "@/components/providers/LanguageProvider";
import { CREATIVE_VENTURE_ICONS } from "@/components/creative/CreativeVentureCard";
import type {
  CreativePassionItem,
  CreativeVentureId,
  CreativeVentureItem,
} from "@/types/portfolio";

const SHOWCASE_LINK_ICONS = {
  youtube: YouTubeIcon,
  instagram: InstagramIcon,
  website: Globe,
  email: Mail,
} as const;

const PASSION_ICONS: Record<
  CreativePassionItem["iconKey"],
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  cooking: UtensilsCrossed,
  dancing: Flame,
  photography: Camera,
  editing: Video,
  travel: Compass,
  driving: Bike,
  reels: Video,
};

interface CreativeVentureShowcaseProps {
  venture: CreativeVentureItem;
  allVentures: CreativeVentureItem[];
  onBack: () => void;
  onSelectVenture: (id: CreativeVentureId) => void;
  backLabel: string;
  watchLabel: string;
}

export function CreativeVentureShowcase({
  venture,
  allVentures,
  onBack,
  onSelectVenture,
  backLabel,
  watchLabel,
}: CreativeVentureShowcaseProps) {
  const { t } = useLanguage();
  const cw = t.creativeWorld;
  const Icon = CREATIVE_VENTURE_ICONS[venture.iconKey];
  const currentIdx = allVentures.findIndex((v) => v.id === venture.id);
  const prevVenture = allVentures[(currentIdx - 1 + allVentures.length) % allVentures.length];
  const nextVenture = allVentures[(currentIdx + 1) % allVentures.length];

  return (
    <motion.div
      key={`detail-${venture.id}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="mt-8 space-y-6"
    >
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-border-accent bg-card px-4 py-2 text-xs sm:text-sm font-semibold text-foreground transition-colors hover:bg-accent hover:text-accent-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{backLabel}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectVenture(prevVenture.id)}
            aria-label={`${cw.previousLabel}: ${prevVenture.shortTitle}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-card px-3 py-1.5 font-mono text-[11px] font-medium text-muted transition-colors hover:border-border-accent hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{prevVenture.shortTitle}</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectVenture(nextVenture.id)}
            aria-label={`${cw.nextLabel}: ${nextVenture.shortTitle}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-card px-3 py-1.5 font-mono text-[11px] font-medium text-muted transition-colors hover:border-border-accent hover:text-foreground"
          >
            <span className="hidden sm:inline">{nextVenture.shortTitle}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Editorial Hero Stage Banner */}
      <div className="editorial-card relative overflow-hidden rounded-2xl p-6 sm:p-10">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${venture.accentGradient} opacity-35`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${venture.pillGradient}`}
        />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${venture.pillGradient} text-white shadow-sm`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="rounded-md border border-border-accent bg-surface px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-champagne-text">
                {venture.tagline}
              </span>
            </div>

            <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {venture.title}
            </h3>
            <p className="mt-1.5 text-base sm:text-lg font-semibold text-champagne-text">
              {venture.headline}
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
              {venture.description}
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {venture.highlights.map((hl) => (
                <li
                  key={hl}
                  className="flex items-start gap-2 rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-xs leading-snug text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-text" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            {venture.externalLinks && venture.externalLinks.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {venture.externalLinks.map((link) => {
                  const LinkIcon = SHOWCASE_LINK_ICONS[link.platform];
                  const isEmail = link.url.startsWith("mailto:");
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target={isEmail ? undefined : "_blank"}
                      rel={isEmail ? undefined : "noopener noreferrer"}
                      className="inline-flex items-center gap-2.5 rounded-full bg-accent px-5 py-2.5 text-xs sm:text-sm font-semibold text-accent-ink shadow-sm transition-opacity hover:opacity-90"
                    >
                      <LinkIcon className="h-4 w-4" />
                      <span>{link.label}</span>
                      <span className="hidden sm:inline font-mono text-[11px] opacity-80">
                        ({link.handle})
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div className="w-full max-w-xs shrink-0">
            {venture.id === "kidspro" && <KidsProProductArtwork />}
            {venture.id === "rishi-magic-bag" && venture.characters && (
              <div className="rounded-2xl border border-border-accent bg-surface p-5 text-center">
                <div className="flex items-center justify-center gap-3">
                  {venture.characters.map((char) => (
                    <CreativeCharacterAvatar
                      key={char.id}
                      characterId={char.id}
                      className="h-14 w-14"
                    />
                  ))}
                </div>
                <span className="mt-3 block font-mono text-[10px] uppercase tracking-widest text-champagne-text">
                  {cw.originalCastLabel}
                </span>
              </div>
            )}
            {venture.id === "music-songwriting" && (
              <div className="rounded-2xl border border-border-accent bg-surface p-5 text-center">
                <div className="mb-2 flex justify-center">
                  <AnimatedAudioBars />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-champagne-text">
                  {cw.sunoLyricsLabel}
                </span>
              </div>
            )}
            {venture.id === "ai-experiments" && <AiStudioCanvasArtwork />}
            {venture.id === "visual-production" && <ViewfinderTimelineArtwork />}
            {venture.id === "corporate-unfiltered" && (
              <div className="rounded-2xl border border-border-accent bg-surface p-5 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white shadow-md">
                  <InstagramIcon className="h-7 w-7" />
                </div>
                <span className="mt-3 block font-mono text-xs font-bold text-foreground">
                  @corporate.unfiltered29
                </span>
              </div>
            )}
            {venture.id === "lifestyle-adventures" && <LifestyleHorizonArtwork />}
          </div>
        </div>
      </div>

      {/* Character Universe */}
      {venture.characters && venture.characters.length > 0 && (
        <div className="editorial-card rounded-2xl p-6 sm:p-8">
          <div className="mb-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-champagne-text">
              {cw.characterUniverseEyebrow}
            </p>
            <h4 className="mt-1 font-display text-2xl font-bold text-foreground">
              {cw.characterUniverseHeading}
            </h4>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {venture.characters.map((char) => (
              <motion.div
                key={char.id}
                whileHover={{ y: -3 }}
                className="flex flex-col items-center rounded-xl border border-border-subtle bg-surface p-5 text-center"
              >
                <CreativeCharacterAvatar characterId={char.id} className="h-24 w-24" />
                <span
                  className={`mt-3 rounded-full bg-gradient-to-r ${char.badgeGradient} px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white`}
                >
                  {char.role}
                </span>
                <h5 className="mt-2 font-display text-2xl font-bold text-foreground">{char.name}</h5>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{char.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Pillars Grid */}
      {venture.pillars && venture.pillars.length > 0 && (
        <div
          className={`grid grid-cols-1 gap-4 ${
            venture.pillars.length === 6 ? "sm:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-3"
          }`}
        >
          {venture.pillars.map((pillar, pIdx) => (
            <motion.div
              key={pillar.title}
              whileHover={{ y: -3 }}
              className="editorial-card rounded-xl p-5"
            >
              <span
                className={`inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br ${venture.pillGradient} font-mono text-xs font-bold text-white`}
              >
                0{pIdx + 1}
              </span>
              <h5 className="mt-3 font-display text-xl font-bold text-foreground">{pillar.title}</h5>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-muted">{pillar.detail}</p>
            </motion.div>
          ))}
        </div>
      )}

      {/* Verified Video Thumbnail Gallery */}
      {venture.videos && venture.videos.length > 0 && (
        <div className="editorial-card rounded-2xl p-6 sm:p-8">
          <div className="mb-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-champagne-text">
              {cw.verifiedEpisodesEyebrow}
            </p>
            <h4 className="mt-1 font-display text-2xl font-bold text-foreground">
              {cw.watchOnYouTubeHeading}
            </h4>
          </div>

          <div
            className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${
              venture.videos.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
            }`}
          >
            {venture.videos.map((video) => (
              <a
                key={video.id}
                href={video.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-xl border border-border-subtle bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-border-accent"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#0D211C]">
                  <Image
                    src={video.thumbnailUrl}
                    alt={video.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 92vw, 320px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/10">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-ink shadow-md ring-4 ring-white/20 transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </div>
                  <span className="absolute left-2.5 top-2.5 rounded-md bg-[#102C26]/85 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#E9DFC9]">
                    {video.tag}
                  </span>
                </div>

                <div className="p-4">
                  <h5 className="line-clamp-2 text-sm font-bold text-foreground group-hover:text-champagne-text">
                    {video.title}
                  </h5>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                    {video.subtitle}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-champagne-text">
                    <span>{watchLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Lifestyle Passions Grid */}
      {venture.passions && venture.passions.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {venture.passions.map((passion, idx) => {
            const PassionIcon = PASSION_ICONS[passion.iconKey];
            const spanClass = idx === 4 ? "sm:col-span-2 lg:col-span-2" : "";

            return (
              <div
                key={passion.id}
                className={`${spanClass} editorial-card group relative overflow-hidden rounded-2xl p-6 transition-transform hover:-translate-y-1 hover:border-border-accent`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${passion.gradient} opacity-35 transition-opacity group-hover:opacity-65`}
                />
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-accent bg-surface text-accent">
                        <PassionIcon className="h-5 w-5" />
                      </span>
                      <span className="rounded-md border border-border-subtle bg-surface px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-champagne-text">
                        {passion.tag}
                      </span>
                    </div>

                    <h5 className="mt-4 font-display text-2xl font-bold text-foreground">
                      {passion.title}
                    </h5>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted">
                      {passion.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-border-subtle pt-3">
                    {passion.mediaUrl ? (
                      <a
                        href={passion.mediaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-champagne-text hover:underline"
                      >
                        <Play className="h-3.5 w-3.5" />
                        <span>{passion.mediaLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="font-mono text-[10px] text-muted">{passion.mediaLabel}</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
