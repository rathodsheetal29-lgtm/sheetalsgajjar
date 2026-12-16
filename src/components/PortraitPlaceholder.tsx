"use client";

import Image from "next/image";
import { Camera, UserRound } from "lucide-react";

interface PortraitPlaceholderProps {
  variant?: "hero" | "intro";
  imageSrc?: string | null;
  imageAlt?: string;
  imagePositionClass?: string;
  showCornerCameraBadge?: boolean;
  title: string;
  subtitle: string;
  hint: string;
  badgeLeft?: string;
  badgeRight?: string;
  footerLeft?: string;
  footerRight?: string;
}

export function PortraitPlaceholder({
  variant = "hero",
  imageSrc,
  imageAlt = "Sheetal Gajjar portrait",
  imagePositionClass = "object-[center_42%]",
  showCornerCameraBadge = false,
  title,
  subtitle,
  hint,
  badgeLeft = "PORTRAIT · 4:5",
  badgeRight = "SG",
  footerLeft,
  footerRight,
}: PortraitPlaceholderProps) {
  const isHero = variant === "hero";

  return (
    <div
      className="relative w-full aspect-[4/5] overflow-hidden rounded-[2rem] border border-slate-900/10 dark:border-white/15 bg-gradient-to-b from-white/90 to-slate-100/90 dark:from-[#0c183c]/90 dark:to-[#060c1f]/95 p-5 sm:p-6 shadow-2xl backdrop-blur-xl"
    >
      {/* Architectural Corner Brackets */}
      <span className="pointer-events-none absolute top-4 left-4 z-20 h-5 w-5 rounded-tl-md border-t-2 border-l-2 border-blue-500/60" />
      <span className="pointer-events-none absolute top-4 right-4 z-20 h-5 w-5 rounded-tr-md border-t-2 border-r-2 border-purple-500/60" />
      <span className="pointer-events-none absolute bottom-4 left-4 z-20 h-5 w-5 rounded-bl-md border-b-2 border-l-2 border-purple-500/60" />
      <span className="pointer-events-none absolute bottom-4 right-4 z-20 h-5 w-5 rounded-br-md border-b-2 border-r-2 border-blue-500/60" />

      {imageSrc ? (
        <div className="relative h-full w-full overflow-hidden rounded-2xl border border-blue-500/20">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            loading={isHero ? undefined : "lazy"}
            sizes="(max-width: 768px) 90vw, 420px"
            className={`object-cover ${imagePositionClass}`}
            priority={isHero}
          />
          {showCornerCameraBadge && (
            <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest">
              <span className="rounded-full border border-white/20 bg-slate-950/65 px-2.5 py-0.5 text-slate-100 backdrop-blur-md">
                {badgeLeft}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-slate-950/65 px-2.5 py-0.5 text-cyan-200 backdrop-blur-md">
                <Camera className="h-3 w-3" />
                {badgeRight}
              </span>
            </div>
          )}
          {(footerLeft || footerRight) && (
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-[#040816]/90 via-[#040816]/60 to-transparent px-4 py-3 text-[11px] font-medium text-white">
              <span className="truncate">{footerLeft}</span>
              <span className="truncate text-blue-300">{footerRight}</span>
            </div>
          )}
        </div>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-between rounded-2xl border border-dashed border-blue-500/35 dark:border-blue-400/30 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/10 p-5 sm:p-6 text-center">
          <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
            <span>{badgeLeft}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2.5 py-0.5 text-blue-600 dark:text-blue-300">
              <Camera className="h-3 w-3" />
              {badgeRight}
            </span>
          </div>

          <div className="my-auto flex flex-col items-center py-4">
            <div className="relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full border border-blue-500/30 bg-gradient-to-br from-blue-600/15 to-purple-600/20 shadow-inner">
              <UserRound className="h-11 w-11 sm:h-12 sm:w-12 text-blue-600 dark:text-blue-300" strokeWidth={1.5} />
              <span className="absolute -inset-2 rounded-full border border-dashed border-purple-400/30 animate-orbit-slow" />
            </div>

            <p className="mt-5 text-base font-semibold text-slate-900 dark:text-white">{title}</p>
            <p className="mt-1 text-xs font-medium text-blue-700 dark:text-blue-300">{subtitle}</p>
            <p className="mt-2 max-w-[235px] font-mono text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {hint}
            </p>
          </div>

          {footerLeft || footerRight ? (
            <div className="flex w-full items-center justify-between gap-2 border-t border-slate-900/10 dark:border-white/10 pt-3 text-[11px] font-medium text-slate-600 dark:text-slate-300">
              <span className="truncate">{footerLeft}</span>
              <span className="truncate text-purple-600 dark:text-purple-300">{footerRight}</span>
            </div>
          ) : (
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-blue-500/40 to-purple-500/40" />
          )}
        </div>
      )}
    </div>
  );
}
