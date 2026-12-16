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
    <div className="editorial-card relative w-full aspect-[4/5] overflow-hidden rounded-2xl p-3 sm:p-4">
      {/* Subtle Champagne Architectural Corner Rules */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 z-20 h-4 w-4 border-t border-l border-champagne/70 dark:border-accent/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 z-20 h-4 w-4 border-t border-r border-champagne/70 dark:border-accent/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 h-4 w-4 border-b border-l border-champagne/70 dark:border-accent/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 z-20 h-4 w-4 border-b border-r border-champagne/70 dark:border-accent/70"
      />

      {imageSrc ? (
        <div className="relative h-full w-full overflow-hidden rounded-xl border border-border-accent/50 bg-surface">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            loading={isHero ? undefined : "lazy"}
            sizes="(max-width: 768px) 90vw, 440px"
            className={`object-cover ${imagePositionClass}`}
            priority={isHero}
          />
          {showCornerCameraBadge && (
            <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest">
              <span className="rounded-md border border-[#E9DFC9]/30 bg-[#102C26]/80 px-2.5 py-1 text-[#F7F5EF]">
                {badgeLeft}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#B9A477]/45 bg-[#102C26]/80 px-2.5 py-1 text-[#E9DFC9]">
                <Camera className="h-3 w-3 text-[#B9A477]" />
                {badgeRight}
              </span>
            </div>
          )}
          {(footerLeft || footerRight) && (
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-[#102C26]/95 via-[#102C26]/70 to-transparent px-4 py-3.5 text-[11px] font-medium text-[#F7F5EF]">
              <span className="truncate">{footerLeft}</span>
              <span className="truncate font-mono text-[#E9DFC9]">{footerRight}</span>
            </div>
          )}
        </div>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-between rounded-xl border border-dashed border-border-accent bg-surface/60 p-5 sm:p-6 text-center">
          <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted">
            <span>{badgeLeft}</span>
            <span className="inline-flex items-center gap-1 rounded-md bg-accent/15 px-2.5 py-0.5 text-accent">
              <Camera className="h-3 w-3" />
              {badgeRight}
            </span>
          </div>

          <div className="my-auto flex flex-col items-center py-4">
            <div className="relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full border border-border-accent bg-card">
              <UserRound className="h-11 w-11 sm:h-12 sm:w-12 text-accent" strokeWidth={1.5} />
            </div>
            <p className="mt-5 text-base font-semibold text-foreground">{title}</p>
            <p className="mt-1 text-xs font-medium text-champagne-text">{subtitle}</p>
            <p className="mt-2 max-w-[235px] font-mono text-[11px] leading-relaxed text-muted">
              {hint}
            </p>
          </div>

          {footerLeft || footerRight ? (
            <div className="flex w-full items-center justify-between gap-2 border-t border-border-subtle pt-3 text-[11px] font-medium text-muted">
              <span className="truncate">{footerLeft}</span>
              <span className="truncate text-champagne-text">{footerRight}</span>
            </div>
          ) : (
            <div className="champagne-rule w-16" />
          )}
        </div>
      )}
    </div>
  );
}
