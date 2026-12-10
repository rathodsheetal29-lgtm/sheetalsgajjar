"use client";

import { motion } from "framer-motion";
import { Compass, Film, ShieldCheck, Smartphone, Sparkles, UtensilsCrossed } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function KidsProProductArtwork() {
  const { t } = useLanguage();
  const art = t.creativeWorld.artwork;
  const modules = [
    { code: "ABC", label: art.earlyWords, color: "from-sky-400 to-blue-500" },
    { code: "123", label: art.funNumbers, color: "from-amber-400 to-orange-500" },
    { code: "★", label: art.shapesPlay, color: "from-emerald-400 to-teal-500" },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-sky-400/25 bg-gradient-to-br from-[#061838] via-[#09244d] to-[#082c3e] p-4 shadow-inner">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-400/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-200">
          <Smartphone className="h-3 w-3 text-cyan-300" />
          {art.kidsProAppBadge}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-200">
          <ShieldCheck className="h-3 w-3" />
          {art.kidSafeBadge}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {modules.map((mod) => (
          <div
            key={mod.code}
            className="flex flex-col items-center rounded-xl border border-white/15 bg-white/5 px-2 py-2.5 text-center backdrop-blur-sm"
          >
            <span
              className={`flex h-7 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${mod.color} font-display text-xs font-extrabold text-white shadow-sm`}
            >
              {mod.code}
            </span>
            <span className="mt-1.5 font-mono text-[10px] font-medium text-slate-200">
              {mod.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AnimatedAudioBars() {
  const heights = [40, 84, 56, 98, 66, 44, 80];
  return (
    <div aria-hidden="true" className="flex h-7 items-end gap-1">
      {heights.map((h, i) => (
        <motion.span
          key={i}
          animate={{ scaleY: [0.38, 1, 0.48] }}
          transition={{
            duration: 1.05 + i * 0.14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ height: `${h}%`, originY: 1 }}
          className="w-1 rounded-full bg-gradient-to-t from-violet-500 via-fuchsia-400 to-cyan-300"
        />
      ))}
    </div>
  );
}

export function AiStudioCanvasArtwork() {
  const { t } = useLanguage();
  const art = t.creativeWorld.artwork;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-[#071436] via-[#0c1d4c] to-[#1f124d] p-4 shadow-inner">
      <div className="flex items-center justify-between gap-3">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-200">
            <Sparkles className="h-3 w-3 text-amber-300" />
            {art.aiPromptFlow}
          </span>
          <p className="font-mono text-[11px] text-slate-300">
            {art.aiPipelineSub}
          </p>
        </div>

        <svg
          viewBox="0 0 88 56"
          fill="none"
          aria-hidden="true"
          className="h-14 w-22 shrink-0"
        >
          <circle cx="18" cy="28" r="6" fill="#22D3EE" fillOpacity="0.25" stroke="#22D3EE" strokeWidth="1.5" />
          <circle cx="44" cy="14" r="6" fill="#A855F7" fillOpacity="0.3" stroke="#C084FC" strokeWidth="1.5" />
          <circle cx="44" cy="42" r="6" fill="#3B82F6" fillOpacity="0.3" stroke="#60A5FA" strokeWidth="1.5" />
          <circle cx="72" cy="28" r="8" fill="#F59E0B" fillOpacity="0.25" stroke="#FBBF24" strokeWidth="1.5" />
          <path d="M24 26L38 16M24 30L38 40M50 16L64 25M50 40L64 31" stroke="#38BDF8" strokeWidth="1.4" strokeDasharray="3 2" />
          <circle cx="72" cy="28" r="2.5" fill="#FDE047" />
        </svg>
      </div>
    </div>
  );
}

export function ViewfinderTimelineArtwork() {
  const { t } = useLanguage();
  const art = t.creativeWorld.artwork;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-sky-400/25 bg-gradient-to-br from-[#06122f] via-[#0b1b44] to-[#17123d] p-4 shadow-inner">
      {/* Camera Corner Reticles */}
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-sky-200/85">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
          {art.recStatus}
        </span>
        <span className="inline-flex items-center gap-1 text-cyan-300">
          <Film className="h-3.5 w-3.5" />
          {art.timelineBadge}
        </span>
      </div>

      {/* Color-Coded Video Editing Tracks */}
      <div className="mt-3 space-y-1.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2/5 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300" />
          <span className="h-2.5 w-1/4 rounded-full bg-purple-400/75" />
          <span className="h-2.5 flex-1 rounded-full bg-blue-500/60" />
        </div>
        <div className="flex gap-1.5">
          <span className="h-2 w-1/5 rounded-full bg-amber-400/70" />
          <span className="h-2 w-3/5 rounded-full bg-gradient-to-r from-fuchsia-400/80 to-indigo-400/80" />
          <span className="h-2 flex-1 rounded-full bg-cyan-400/45" />
        </div>
      </div>
    </div>
  );
}

export function LifestyleHorizonArtwork() {
  const { t } = useLanguage();
  const art = t.creativeWorld.artwork;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-400/20 bg-gradient-to-r from-[#071f2e] via-[#0a1d42] to-[#27153d] p-4 shadow-inner">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-emerald-100">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-emerald-200">
            <Compass className="h-3 w-3" /> {art.highwaysLabel}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2.5 py-0.5 text-amber-200">
            <UtensilsCrossed className="h-3 w-3" /> {art.kitchenLabel}
          </span>
        </div>

        <svg viewBox="0 0 92 42" fill="none" aria-hidden="true" className="h-10 w-24 shrink-0">
          <path d="M4 34C22 14 42 12 60 24C72 32 82 22 90 12" stroke="url(#roadGrad)" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="72" cy="14" r="6" fill="#FBBF24" fillOpacity="0.3" stroke="#FBBF24" strokeWidth="1.4" />
          <defs>
            <linearGradient id="roadGrad" x1="4" y1="34" x2="90" y2="12" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="50%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#E879F9" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
