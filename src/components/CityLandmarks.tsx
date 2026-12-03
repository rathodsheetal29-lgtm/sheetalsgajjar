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
      ? "#fbbf24"
      : "rgba(251,191,36,0.45)"
    : illuminated
      ? "#38bdf8"
      : "rgba(96,165,250,0.42)";

  const accentStroke = isFinal
    ? illuminated
      ? "#c084fc"
      : "rgba(192,132,252,0.4)"
    : illuminated
      ? "#818cf8"
      : "rgba(129,140,248,0.35)";

  return (
    <motion.div
      animate={
        isActive
          ? { scale: 1.08, y: -3, opacity: 1 }
          : illuminated
            ? { scale: 1, y: 0, opacity: 0.95 }
            : { scale: 0.96, y: 0, opacity: 0.65 }
      }
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative flex h-16 w-28 items-end justify-center select-none"
    >
      {/* Ambient Illumination Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-3 bottom-0 h-10 rounded-full blur-xl transition-opacity duration-500 ${
          illuminated ? "opacity-90" : "opacity-25"
        } ${
          isFinal
            ? "bg-gradient-to-t from-amber-400/45 to-purple-500/35"
            : "bg-gradient-to-t from-cyan-400/40 to-blue-600/30"
        }`}
      />

      <svg
        viewBox="0 0 120 68"
        fill="none"
        aria-hidden="true"
        className="relative z-10 h-full w-full overflow-visible"
      >
        {/* Base Horizon Line */}
        <line
          x1="8"
          y1="62"
          x2="112"
          y2="62"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />

        {variant === "surat-bridge" && (
          <g strokeLinecap="round" strokeLinejoin="round">
            {/* Tapi Cable Bridge Pylons + Diamond Crest */}
            <path d="M 18 62 L 42 20 L 66 62" stroke={strokeColor} strokeWidth="1.8" />
            <line x1="42" y1="20" x2="22" y2="62" stroke={accentStroke} strokeWidth="1" strokeOpacity="0.7" />
            <line x1="42" y1="20" x2="54" y2="62" stroke={accentStroke} strokeWidth="1" strokeOpacity="0.7" />
            <rect x="74" y="34" width="12" height="28" rx="1.5" stroke={strokeColor} strokeWidth="1.5" />
            <rect x="90" y="24" width="14" height="38" rx="1.5" stroke={accentStroke} strokeWidth="1.5" />
            {/* Stylized Diamond Facet */}
            <polygon points="42,8 48,14 42,20 36,14" stroke={strokeColor} strokeWidth="1.4" fill={illuminated ? "rgba(56,189,248,0.22)" : "none"} />
          </g>
        )}

        {variant === "pune-fort" && (
          <g strokeLinecap="round" strokeLinejoin="round">
            {/* Sahyadri Ridge + Heritage Fort Arch */}
            <path d="M 12 62 Q 30 34 48 52 Q 72 28 106 62" stroke={accentStroke} strokeWidth="1.2" strokeOpacity="0.6" />
            <rect x="34" y="32" width="52" height="30" rx="2" stroke={strokeColor} strokeWidth="1.6" />
            <path d="M 48 62 L 48 45 Q 60 36 72 45 L 72 62" stroke={strokeColor} strokeWidth="1.6" fill={illuminated ? "rgba(99,102,241,0.2)" : "none"} />
            <path d="M 32 32 L 38 24 L 44 32 M 76 32 L 82 24 L 88 32" stroke={accentStroke} strokeWidth="1.4" />
          </g>
        )}

        {variant === "surat-hub" && (
          <g strokeLinecap="round" strokeLinejoin="round">
            {/* Modern Surat Diamond & Tech Towers */}
            <rect x="20" y="38" width="16" height="24" rx="2" stroke={accentStroke} strokeWidth="1.5" />
            <path d="M 44 62 L 44 22 L 60 12 L 76 22 L 76 62" stroke={strokeColor} strokeWidth="1.8" fill={illuminated ? "rgba(56,189,248,0.16)" : "none"} />
            <line x1="60" y1="12" x2="60" y2="62" stroke={accentStroke} strokeWidth="1.2" />
            <rect x="84" y="32" width="16" height="30" rx="2" stroke={accentStroke} strokeWidth="1.5" />
            <line x1="50" y1="30" x2="70" y2="30" stroke={strokeColor} strokeWidth="1" />
            <line x1="50" y1="40" x2="70" y2="40" stroke={strokeColor} strokeWidth="1" />
          </g>
        )}

        {variant === "ahmedabad-riverfront" && (
          <g strokeLinecap="round" strokeLinejoin="round">
            {/* Sabarmati Riverfront & Atal Pedestrian Bridge Curve */}
            <path d="M 16 56 Q 60 22 104 56" stroke={strokeColor} strokeWidth="2" />
            <path d="M 28 56 Q 60 32 92 56" stroke={accentStroke} strokeWidth="1.3" />
            <line x1="60" y1="24" x2="60" y2="62" stroke={strokeColor} strokeWidth="1.4" />
            <rect x="20" y="42" width="12" height="20" rx="1.5" stroke={accentStroke} strokeWidth="1.3" />
            <rect x="88" y="38" width="12" height="24" rx="1.5" stroke={accentStroke} strokeWidth="1.3" />
          </g>
        )}

        {variant === "ahmedabad-skyline" && (
          <g strokeLinecap="round" strokeLinejoin="round">
            {/* Illuminated Executive Ahmedabad Skyline */}
            <rect x="18" y="38" width="14" height="24" rx="2" stroke={accentStroke} strokeWidth="1.5" />
            <rect x="36" y="26" width="16" height="36" rx="2" stroke={strokeColor} strokeWidth="1.6" />
            <path d="M 56 62 L 56 14 L 64 8 L 72 14 L 72 62" stroke={strokeColor} strokeWidth="2" fill={illuminated ? "rgba(251,191,36,0.18)" : "none"} />
            <rect x="76" y="30" width="14" height="32" rx="2" stroke={accentStroke} strokeWidth="1.5" />
            <rect x="94" y="42" width="12" height="20" rx="2" stroke={strokeColor} strokeWidth="1.4" />
            {/* Crown Star */}
            <circle cx="64" cy="4" r="2.2" fill={strokeColor} />
          </g>
        )}
      </svg>
    </motion.div>
  );
}
