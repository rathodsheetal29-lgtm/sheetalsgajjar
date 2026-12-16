"use client";

import { motion } from "framer-motion";

export type LandmarkVariant =
  | "surat-bridge"
  | "pune-fort"
  | "surat-hub"
  | "ahmedabad-riverfront"
  | "ahmedabad-skyline";

interface CityLandmarkProps {
  variant: LandmarkVariant;
  illuminated: boolean;
  isActive: boolean;
  isFinal?: boolean;
}

export function CityLandmark({
  variant,
  illuminated,
  isActive,
  isFinal = false,
}: CityLandmarkProps) {
  const strokeColor = isFinal
    ? illuminated
      ? "#E9DFC9"
      : "rgba(185,164,119,0.55)"
    : illuminated
      ? "#B9A477"
      : "rgba(185,164,119,0.45)";

  const accentStroke = illuminated ? "#2D7A66" : "rgba(29,81,67,0.45)";

  return (
    <motion.div
      animate={
        isActive
          ? { scale: 1.06, y: -2, opacity: 1 }
          : illuminated
            ? { scale: 1, y: 0, opacity: 0.92 }
            : { scale: 0.96, y: 0, opacity: 0.65 }
      }
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="relative flex h-16 w-28 items-end justify-center select-none"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-2 bottom-0 h-10 rounded-full transition-opacity duration-500 ${
          illuminated ? "opacity-80" : "opacity-20"
        }`}
        style={{
          background: isFinal
            ? "radial-gradient(ellipse at bottom, rgba(233,223,201,0.32), transparent 72%)"
            : "radial-gradient(ellipse at bottom, rgba(185,164,119,0.28), transparent 72%)",
        }}
      />

      <svg
        viewBox="0 0 120 68"
        fill="none"
        aria-hidden="true"
        className="relative z-10 h-full w-full overflow-visible"
      >
        <line
          x1="8"
          y1="62"
          x2="112"
          y2="62"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />

        {variant === "surat-bridge" && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M 18 62 L 42 20 L 66 62" stroke={strokeColor} strokeWidth="1.8" />
            <line x1="42" y1="20" x2="22" y2="62" stroke={accentStroke} strokeWidth="1" />
            <line x1="42" y1="20" x2="54" y2="62" stroke={accentStroke} strokeWidth="1" />
            <rect x="74" y="34" width="12" height="28" rx="1.5" stroke={strokeColor} strokeWidth="1.5" />
            <rect x="90" y="24" width="14" height="38" rx="1.5" stroke={accentStroke} strokeWidth="1.5" />
            <polygon
              points="42,8 48,14 42,20 36,14"
              stroke={strokeColor}
              strokeWidth="1.4"
              fill={illuminated ? "rgba(185,164,119,0.22)" : "none"}
            />
          </g>
        )}

        {variant === "pune-fort" && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M 12 62 Q 30 34 48 52 Q 72 28 106 62" stroke={accentStroke} strokeWidth="1.2" />
            <rect x="34" y="32" width="52" height="30" rx="2" stroke={strokeColor} strokeWidth="1.6" />
            <path
              d="M 48 62 L 48 45 Q 60 36 72 45 L 72 62"
              stroke={strokeColor}
              strokeWidth="1.6"
              fill={illuminated ? "rgba(185,164,119,0.18)" : "none"}
            />
            <path d="M 32 32 L 38 24 L 44 32 M 76 32 L 82 24 L 88 32" stroke={accentStroke} strokeWidth="1.4" />
          </g>
        )}

        {variant === "surat-hub" && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <rect x="20" y="38" width="16" height="24" rx="2" stroke={accentStroke} strokeWidth="1.5" />
            <path
              d="M 44 62 L 44 22 L 60 12 L 76 22 L 76 62"
              stroke={strokeColor}
              strokeWidth="1.8"
              fill={illuminated ? "rgba(185,164,119,0.16)" : "none"}
            />
            <line x1="60" y1="12" x2="60" y2="62" stroke={accentStroke} strokeWidth="1.2" />
            <rect x="84" y="32" width="16" height="30" rx="2" stroke={accentStroke} strokeWidth="1.5" />
            <line x1="50" y1="30" x2="70" y2="30" stroke={strokeColor} strokeWidth="1" />
            <line x1="50" y1="40" x2="70" y2="40" stroke={strokeColor} strokeWidth="1" />
          </g>
        )}

        {variant === "ahmedabad-riverfront" && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M 16 56 Q 60 22 104 56" stroke={strokeColor} strokeWidth="2" />
            <path d="M 28 56 Q 60 32 92 56" stroke={accentStroke} strokeWidth="1.3" />
            <line x1="60" y1="24" x2="60" y2="62" stroke={strokeColor} strokeWidth="1.4" />
            <rect x="20" y="42" width="12" height="20" rx="1.5" stroke={accentStroke} strokeWidth="1.3" />
            <rect x="88" y="38" width="12" height="24" rx="1.5" stroke={accentStroke} strokeWidth="1.3" />
          </g>
        )}

        {variant === "ahmedabad-skyline" && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <rect x="18" y="38" width="14" height="24" rx="2" stroke={accentStroke} strokeWidth="1.5" />
            <rect x="36" y="26" width="16" height="36" rx="2" stroke={strokeColor} strokeWidth="1.6" />
            <path
              d="M 56 62 L 56 14 L 64 8 L 72 14 L 72 62"
              stroke={strokeColor}
              strokeWidth="2"
              fill={illuminated ? "rgba(233,223,201,0.22)" : "none"}
            />
            <rect x="76" y="30" width="14" height="32" rx="2" stroke={accentStroke} strokeWidth="1.5" />
            <rect x="94" y="42" width="12" height="20" rx="2" stroke={strokeColor} strokeWidth="1.4" />
            <circle cx="64" cy="4" r="2.2" fill={strokeColor} />
          </g>
        )}
      </svg>
    </motion.div>
  );
}
