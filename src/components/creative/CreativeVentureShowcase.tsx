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

const SHOWCASE_LINK_ICONS = {
  youtube: YouTubeIcon,
  instagram: InstagramIcon,
  website: Globe,
  email: Mail,
} as const;
import type {
  CreativePassionItem,
  CreativeVentureId,
  CreativeVentureItem,
} from "@/types/portfolio";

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
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="mt-8 space-y-6"
    >
      {/* Top Action Strip: Back to Creative World + Prev/Next */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-slate-900/15 dark:border-white/15 bg-white/85 dark:bg-[#091536]/90 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 dark:text-cyan-200 shadow-sm transition hover:-translate-x-0.5 hover:border-cyan-400/60"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{backLabel}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectVenture(prevVenture.id)}
            aria-label={`${cw.previousLabel}: ${prevVenture.shortTitle}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 dark:border-white/15 bg-white/75 dark:bg-white/5 px-3 py-1.5 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300 transition hover:border-purple-400/50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{prevVenture.shortTitle}</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectVenture(nextVenture.id)}
            aria-label={`${cw.nextLabel}: ${nextVenture.shortTitle}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 dark:border-white/15 bg-white/75 dark:bg-white/5 px-3 py-1.5 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300 transition hover:border-purple-400/50"
          >
            <span className="hidden sm:inline">{nextVenture.shortTitle}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Hero Stage Banner tailored to the active section */}
      <div className="relative overflow-hidden rounded-[2rem] border border-slate-900/10 dark:border-white/15 bg-white/90 dark:bg-[#08122f]/90 p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${venture.accentGradient} opacity-65`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${venture.pillGradient}`}
        />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${venture.pillGradient} text-white shadow-md`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="rounded-full border border-white/30 dark:border-white/15 bg-white/75 dark:bg-black/25 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-800 dark:text-cyan-200">
                {venture.tagline}
              </span>
            </div>

            <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {venture.title}
            </h3>
            <p className="mt-1.5 text-base sm:text-lg font-semibold text-blue-700 dark:text-cyan-200">
              {venture.headline}
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {venture.description}
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {venture.highlights.map((hl) => (
                <li
                  key={hl}
                  className="flex items-start gap-2 rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white/75 dark:bg-[#050c21]/70 px-3.5 py-2.5 text-xs leading-snug text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-500" />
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
                      className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0e225c] via-blue-600 to-purple-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:scale-[1.02] hover:brightness-110"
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

          {/* Right Accent Artwork */}
          <div className="w-full max-w-xs shrink-0">
            {venture.id === "kidspro" && <KidsProProductArtwork />}
            {venture.id === "rishi-magic-bag" && venture.characters && (
              <div className="rounded-3xl border border-white/20 bg-black/25 p-5 text-center backdrop-blur-md">
                <div className="flex items-center justify-center gap-3">
                  {venture.characters.map((char) => (
                    <CreativeCharacterAvatar
                      key={char.id}
                      characterId={char.id}
                      className="h-14 w-14"
                    />
                  ))}
                </div>
                <span className="mt-3 block font-mono text-[10px] uppercase tracking-widest text-amber-200">
                  {cw.originalCastLabel}
                </span>
              </div>
            )}
            {venture.id === "music-songwriting" && (
              <div className="rounded-3xl border border-white/20 bg-black/25 p-5 text-center backdrop-blur-md">
                <div className="mb-2 flex justify-center">
                  <AnimatedAudioBars />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-fuchsia-200">
                  {cw.sunoLyricsLabel}
                </span>
              </div>
            )}
            {venture.id === "ai-experiments" && <AiStudioCanvasArtwork />}
            {venture.id === "visual-production" && <ViewfinderTimelineArtwork />}
            {venture.id === "lifestyle-adventures" && <LifestyleHorizonArtwork />}
          </div>
        </div>
      </div>

      {/* Character Universe (Rishi, Mom, Magic Bag) */}
      {venture.characters && venture.characters.length > 0 && (
        <div className="rounded-[1.75rem] border border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-[#08122f]/80 p-6 sm:p-8 shadow-lg backdrop-blur-xl">
          <div className="mb-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-purple-600 dark:text-fuchsia-300">
              {cw.characterUniverseEyebrow}
            </p>
            <h4 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              {cw.characterUniverseHeading}
            </h4>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {venture.characters.map((char) => (
              <motion.div
                key={char.id}
                whileHover={{ y: -4 }}
                className="flex flex-col items-center rounded-2xl border border-slate-900/10 dark:border-white/10 bg-slate-50/90 dark:bg-[#0c183c]/85 p-5 text-center"
              >
                <CreativeCharacterAvatar characterId={char.id} className="h-24 w-24" />
                <span
                  className={`mt-3 rounded-full bg-gradient-to-r ${char.badgeGradient} px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white`}
                >
                  {char.role}
                </span>
                <h5 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {char.name}
                </h5>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {char.description}
                </p>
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
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-[#091433]/85 p-5 shadow-md backdrop-blur-md"
            >
              <span
                className={`inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br ${venture.pillGradient} font-mono text-xs font-bold text-white`}
              >
                0{pIdx + 1}
              </span>
              <h5 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                {pillar.title}
              </h5>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {pillar.detail}
              </p>
            </motion.div>
          ))}
        </div>
      )}

      {/* Verified Video Thumbnail Gallery (Lazy Loaded) */}
      {venture.videos && venture.videos.length > 0 && (
        <div className="rounded-[1.75rem] border border-slate-900/10 dark:border-white/10 bg-white/80 dark:bg-[#08122f]/80 p-6 sm:p-8 shadow-lg backdrop-blur-xl">
          <div className="mb-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-rose-600 dark:text-cyan-300">
              {cw.verifiedEpisodesEyebrow}
            </p>
            <h4 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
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
                className="group overflow-hidden rounded-2xl border border-slate-900/10 dark:border-white/10 bg-slate-50/90 dark:bg-[#050c22]/90 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/55 hover:shadow-xl"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                  <Image
                    src={video.thumbnailUrl}
                    alt={video.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 92vw, 320px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950/30 transition group-hover:bg-slate-950/15">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-600/90 text-white shadow-lg ring-4 ring-white/25 transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </div>
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-black/70 px-2.5 py-0.5 font-mono text-[10px] font-medium text-cyan-200 backdrop-blur-sm">
                    {video.tag}
                  </span>
                </div>

                <div className="p-4">
                  <h5 className="line-clamp-2 text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                    {video.title}
                  </h5>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {video.subtitle}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-blue-600 dark:text-cyan-300">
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
                className={`${spanClass} group relative overflow-hidden rounded-3xl border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-[#08122f]/85 p-6 shadow-md backdrop-blur-md transition hover:-translate-y-1 hover:border-cyan-400/50`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${passion.gradient} opacity-60 transition-opacity group-hover:opacity-95`}
                />
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/40 dark:border-white/15 bg-white/85 dark:bg-[#0a1535]/90 text-blue-600 dark:text-cyan-300 shadow-sm">
                        <PassionIcon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-slate-900/10 dark:border-white/15 bg-white/70 dark:bg-black/25 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                        {passion.tag}
                      </span>
                    </div>

                    <h5 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                      {passion.title}
                    </h5>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {passion.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-900/10 dark:border-white/10 pt-3">
                    {passion.mediaUrl ? (
                      <a
                        href={passion.mediaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-blue-700 dark:text-cyan-300 hover:underline"
                      >
                        <Play className="h-3.5 w-3.5" />
                        <span>{passion.mediaLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        {passion.mediaLabel}
                      </span>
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
