"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

interface SheetalJourneyAvatarProps {
  avatarSrc: string;
  previousAvatarSrc?: string;
  alt: string;
  backdropStyle: "transparent" | "light" | "dark";
  accentColor?: "cyan" | "blue" | "indigo" | "purple" | "gold";
  variant?: "chapter" | "timeline";
  evolutionState?: "idle" | "upcoming" | "active" | "completed";
}

const GLOW_GRADIENTS: Record<NonNullable<SheetalJourneyAvatarProps["accentColor"]>, string> = {
  cyan: "from-cyan-400/35 via-blue-500/20 to-purple-500/25",
  blue: "from-blue-500/35 via-cyan-400/20 to-indigo-500/25",
  indigo: "from-indigo-500/35 via-blue-500/20 to-purple-500/25",
  purple: "from-purple-500/40 via-fuchsia-500/20 to-blue-500/25",
  gold: "from-amber-400/35 via-purple-500/25 to-cyan-400/25",
};

export function SheetalJourneyAvatar({
  avatarSrc,
  previousAvatarSrc,
  alt,
  backdropStyle,
  accentColor = "purple",
  variant = "chapter",
  evolutionState = "idle",
}: SheetalJourneyAvatarProps) {
  const prefersReducedMotion = useReducedMotion();
  const isTimeline = variant === "timeline";
  const glowClass = GLOW_GRADIENTS[accentColor];

  const boxClass = isTimeline
    ? "h-[260px] w-full sm:h-[280px] lg:h-[310px]"
    : "h-[300px] w-[220px] sm:h-[340px] sm:w-[250px] lg:h-[380px] lg:w-[280px]";

  const imageRadiusClass =
    backdropStyle === "transparent" ? "" : "rounded-2xl";

  const isActiveStage = evolutionState === "active";
  const isUpcomingStage = evolutionState === "upcoming";

  const glowOpacity = isUpcomingStage ? 0.35 : isActiveStage ? 1 : 0.72;
  const charScale = !isTimeline || prefersReducedMotion ? 1 : isActiveStage ? 1.03 : isUpcomingStage ? 0.96 : 1;
  const charOpacity = !isTimeline ? 1 : isUpcomingStage ? 0.55 : 1;

  return (
    <div className="relative flex w-full items-center justify-center select-none">
      {/* Subtle Radial Glow Behind Avatar */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? { opacity: glowOpacity }
            : isActiveStage
              ? { opacity: [0.8, 1, 0.85], scale: [1, 1.07, 1.02] }
              : { opacity: glowOpacity, scale: 1 }
        }
        transition={{ duration: 1.4, ease: "easeInOut" }}
        className={`pointer-events-none absolute inset-2 rounded-full bg-gradient-to-tr ${glowClass} blur-2xl`}
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? { opacity: charOpacity, scale: 1 }
            : isTimeline
              ? {
                  opacity: charOpacity,
                  scale: charScale,
                  y: isActiveStage ? -3 : 0,
                }
              : { y: [0, -5, 0] }
        }
        transition={
          isTimeline
            ? { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
            : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
        }
        className={`relative z-10 ${boxClass}`}
      >
        <div className={`relative h-full w-full ${imageRadiusClass} overflow-hidden`}>
          {/* Morph-like Crossfade Echo from Previous Career Stage */}
          {isTimeline && isActiveStage && previousAvatarSrc && !prefersReducedMotion && (
            <motion.div
              key={`morph-echo-${previousAvatarSrc}`}
              aria-hidden="true"
              initial={{ opacity: 0.48, scale: 0.95 }}
              animate={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0"
            >
              <Image
                src={previousAvatarSrc}
                alt=""
                fill
                sizes="(max-width: 768px) 85vw, (max-width: 1280px) 220px, 240px"
                className="object-contain object-bottom"
              />
            </motion.div>
          )}

          {/* Subtle Optical Transition Shimmer Veil when Active */}
          {isTimeline && isActiveStage && !prefersReducedMotion && (
            <motion.div
              key={`morph-veil-${avatarSrc}`}
              aria-hidden="true"
              initial={{ y: "100%", opacity: 0.45 }}
              animate={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-x-0 z-10 h-20 bg-gradient-to-b from-transparent via-cyan-300/30 to-transparent"
            />
          )}

          <Image
            src={avatarSrc}
            alt={alt}
            fill
            sizes={isTimeline ? "(max-width: 768px) 85vw, (max-width: 1280px) 220px, 240px" : "(max-width: 768px) 240px, 280px"}
            className="object-contain object-bottom drop-shadow-[0_14px_24px_rgba(2,6,23,0.45)] transition-[filter] duration-500"
            priority={!isTimeline}
          />
        </div>
      </motion.div>
    </div>
  );
}
