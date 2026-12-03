"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface SheetalJourneyAvatarProps {
  avatarSrc: string;
  alt: string;
  backdropStyle: "transparent" | "light" | "dark";
  accentColor?: "cyan" | "blue" | "indigo" | "purple" | "gold";
  variant?: "chapter" | "timeline";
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
  alt,
  backdropStyle,
  accentColor = "purple",
  variant = "chapter",
}: SheetalJourneyAvatarProps) {
  const isTimeline = variant === "timeline";
  const glowClass = GLOW_GRADIENTS[accentColor];

  const boxClass = isTimeline
    ? "h-[260px] w-full sm:h-[280px] lg:h-[310px]"
    : "h-[300px] w-[220px] sm:h-[340px] sm:w-[250px] lg:h-[380px] lg:w-[280px]";

  const imageRadiusClass =
    backdropStyle === "transparent" ? "" : "rounded-2xl";

  return (
    <div className="relative flex w-full items-center justify-center select-none">
      {/* Subtle Radial Glow Behind Avatar */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-2 rounded-full bg-gradient-to-tr ${glowClass} blur-2xl`}
      />

      <motion.div
        animate={isTimeline ? undefined : { y: [0, -5, 0] }}
        transition={isTimeline ? undefined : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        className={`relative z-10 ${boxClass}`}
      >
        <div className={`relative h-full w-full ${imageRadiusClass} overflow-hidden`}>
          <Image
            src={avatarSrc}
            alt={alt}
            fill
            sizes={isTimeline ? "(max-width: 768px) 85vw, (max-width: 1280px) 220px, 240px" : "(max-width: 768px) 240px, 280px"}
            className="object-contain object-bottom drop-shadow-[0_14px_24px_rgba(2,6,23,0.45)]"
            priority={!isTimeline}
          />
        </div>
      </motion.div>
    </div>
  );
}
