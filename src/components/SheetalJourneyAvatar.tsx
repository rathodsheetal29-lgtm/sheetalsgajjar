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

export function SheetalJourneyAvatar({
  avatarSrc,
  previousAvatarSrc,
  alt,
  backdropStyle,
  accentColor = "gold",
  variant = "chapter",
  evolutionState = "idle",
}: SheetalJourneyAvatarProps) {
  const prefersReducedMotion = useReducedMotion();
  const isTimeline = variant === "timeline";

  const boxClass = isTimeline
    ? "h-[260px] w-full sm:h-[280px] lg:h-[310px]"
    : "h-[300px] w-[220px] sm:h-[340px] sm:w-[250px] lg:h-[380px] lg:w-[280px]";

  const imageRadiusClass = backdropStyle === "transparent" ? "" : "rounded-2xl";

  const isActiveStage = evolutionState === "active";
  const isUpcomingStage = evolutionState === "upcoming";

  const glowOpacity = isUpcomingStage ? 0.32 : isActiveStage ? 0.95 : 0.65;
  const charScale =
    !isTimeline || prefersReducedMotion ? 1 : isActiveStage ? 1.03 : isUpcomingStage ? 0.96 : 1;
  const charOpacity = !isTimeline ? 1 : isUpcomingStage ? 0.55 : 1;

  const haloBackground =
    accentColor === "gold"
      ? "radial-gradient(circle at 50% 55%, rgba(233,223,201,0.32), rgba(185,164,119,0.16) 45%, transparent 72%)"
      : "radial-gradient(circle at 50% 55%, rgba(185,164,119,0.28), rgba(29,81,67,0.22) 48%, transparent 74%)";

  return (
    <div className="relative flex w-full items-center justify-center select-none">
      {/* Radial Backdrop Without Blur Overhead */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? { opacity: glowOpacity }
            : isActiveStage
              ? { opacity: [0.75, 1, 0.85], scale: [1, 1.04, 1.01] }
              : { opacity: glowOpacity, scale: 1 }
        }
        transition={{ duration: 1.2, ease: "easeInOut" }}
        style={{ background: haloBackground }}
        className="pointer-events-none absolute inset-0 rounded-full"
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
              : { y: [0, -4, 0] }
        }
        transition={
          isTimeline
            ? { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
            : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
        }
        className={`relative z-10 ${boxClass}`}
      >
        <div className={`relative h-full w-full ${imageRadiusClass} overflow-hidden`}>
          {isTimeline && isActiveStage && previousAvatarSrc && !prefersReducedMotion && (
            <motion.div
              key={`morph-echo-${previousAvatarSrc}`}
              aria-hidden="true"
              initial={{ opacity: 0.45, scale: 0.96 }}
              animate={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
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

          {isTimeline && isActiveStage && !prefersReducedMotion && (
            <motion.div
              key={`morph-veil-${avatarSrc}`}
              aria-hidden="true"
              initial={{ y: "100%", opacity: 0.4 }}
              animate={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.85, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-x-0 z-10 h-20 bg-gradient-to-b from-transparent via-[#E9DFC9]/30 to-transparent"
            />
          )}

          <Image
            src={avatarSrc}
            alt={alt}
            fill
            sizes={
              isTimeline
                ? "(max-width: 768px) 85vw, (max-width: 1280px) 220px, 240px"
                : "(max-width: 768px) 240px, 280px"
            }
            className="object-contain object-bottom drop-shadow-[0_14px_24px_rgba(16,44,38,0.4)] transition-[filter] duration-500"
            priority={!isTimeline}
          />
        </div>
      </motion.div>
    </div>
  );
}
