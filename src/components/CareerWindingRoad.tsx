"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue } from "framer-motion";
import type { CareerMilestone } from "@/data/careerJourney";
import { CareerMilestoneIcon3D } from "@/components/CareerMilestoneIcons";

// Preserved C1-continuous desktop S-curve passing directly through 5 column centers (x = 100, 300, 500, 700, 900)
const DESKTOP_ROAD_PATH =
  "M 24 118 C 56 128, 76 128, 100 128 C 190 128, 210 52, 300 52 C 390 52, 410 130, 500 130 C 590 130, 610 50, 700 50 C 790 50, 810 118, 900 118 C 934 118, 956 110, 976 102";

const DESKTOP_NODE_ANCHORS = [
  { x: 100, y: 128, xPct: "10%", yPct: "67.4%" },
  { x: 300, y: 52, xPct: "30%", yPct: "27.4%" },
  { x: 500, y: 130, xPct: "50%", yPct: "68.4%" },
  { x: 700, y: 50, xPct: "70%", yPct: "26.3%" },
  { x: 900, y: 118, xPct: "90%", yPct: "62.1%" },
] as const;

const DEFAULT_STOP_FRACTIONS = [0.085, 0.295, 0.505, 0.715, 0.925] as const;

interface DesktopWindingRoadProps {
  milestones: CareerMilestone[];
  activeStep: number;
  maxReachedStep: number;
  isPlaying?: boolean;
  prefersReducedMotion: boolean;
  onSelectStep: (index: number) => void;
}

/**
 * Full-width horizontal winding deep-emerald road SVG with champagne edges, dashed center markings,
 * continuous SVG path-sampling traveling marker, progressive drawing from 2013 to 2023,
 * and animated 3D-style career milestone icons at every bend.
 */
export function DesktopWindingRoad({
  milestones,
  activeStep,
  maxReachedStep,
  isPlaying = false,
  prefersReducedMotion,
  onSelectStep,
}: DesktopWindingRoadProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const stopFractionsRef = useRef<number[]>([...DEFAULT_STOP_FRACTIONS]);
  const [markerPoint, setMarkerPoint] = useState<{ x: number; y: number }>({
    x: DESKTOP_NODE_ANCHORS[0].x,
    y: DESKTOP_NODE_ANCHORS[0].y,
  });
  const progressMv = useMotionValue<number>(DEFAULT_STOP_FRACTIONS[0]);

  // Calibrate exact SVG path length fractions for x = 100, 300, 500, 700, 900 once on mount
  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl) return;
    const total = pathEl.getTotalLength();
    if (!total) return;

    const calibrated = DESKTOP_NODE_ANCHORS.map((target) => {
      let lo = 0;
      let hi = total;
      for (let i = 0; i < 16; i += 1) {
        const mid = (lo + hi) / 2;
        if (pathEl.getPointAtLength(mid).x < target.x) {
          lo = mid;
        } else {
          hi = mid;
        }
      }
      return ((lo + hi) / 2) / total;
    });

    stopFractionsRef.current = calibrated;
  }, []);

  const drawnFraction =
    DEFAULT_STOP_FRACTIONS[
      Math.min(Math.max(activeStep, maxReachedStep), DEFAULT_STOP_FRACTIONS.length - 1)
    ] ?? DEFAULT_STOP_FRACTIONS[0];

  // Animate the glowing progress marker smoothly along the winding Bézier curve
  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl) return;
    const total = pathEl.getTotalLength();
    if (!total) return;

    const endFraction =
      stopFractionsRef.current[Math.min(activeStep, stopFractionsRef.current.length - 1)] ?? 0.08;

    if (prefersReducedMotion) {
      progressMv.set(endFraction);
      const pt = pathEl.getPointAtLength(endFraction * total);
      setMarkerPoint({ x: pt.x, y: pt.y });
      return;
    }

    const controls = animate(progressMv, endFraction, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        const clamped = Math.max(0, Math.min(1, latest));
        const pt = pathEl.getPointAtLength(clamped * total);
        setMarkerPoint({ x: pt.x, y: pt.y });
      },
    });

    return () => controls.stop();
  }, [activeStep, prefersReducedMotion, progressMv]);

  return (
    <div className="relative mx-auto w-full select-none py-3">
      <div className="relative h-[200px] w-full">
        <svg
          viewBox="0 0 1000 190"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-full w-full overflow-visible"
        >
          {/* Road Drop Shadow */}
          <path
            d={DESKTOP_ROAD_PATH}
            transform="translate(0, 4)"
            fill="none"
            stroke="#061712"
            strokeOpacity="0.4"
            strokeWidth="44"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Champagne Gold Outer Edges */}
          <path
            d={DESKTOP_ROAD_PATH}
            fill="none"
            stroke="#B9A477"
            strokeOpacity="0.88"
            strokeWidth="42"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Deep Emerald Road Asphalt */}
          <path
            d={DESKTOP_ROAD_PATH}
            fill="none"
            stroke="#0C2922"
            strokeWidth="36"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Subtle Track Texture */}
          <path
            d={DESKTOP_ROAD_PATH}
            fill="none"
            stroke="#E9DFC9"
            strokeOpacity="0.2"
            strokeWidth="30"
            strokeDasharray="1 18"
            strokeLinecap="round"
          />

          {/* Muted Upcoming Dashed Centerline */}
          <path
            ref={pathRef}
            d={DESKTOP_ROAD_PATH}
            fill="none"
            stroke="#E9DFC9"
            strokeOpacity="0.28"
            strokeWidth="2.2"
            strokeDasharray="10 10"
            strokeLinecap="round"
          />

          {/* Animated Drawn Emerald-Gold Centerline */}
          <motion.path
            d={DESKTOP_ROAD_PATH}
            fill="none"
            stroke="#E9DFC9"
            strokeOpacity={0.95}
            strokeWidth="2.8"
            strokeDasharray="10 10"
            strokeLinecap="round"
            initial={false}
            animate={{ pathLength: drawnFraction }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
            }
          />

          {/* Soft Emerald Glow Trail Behind Traveler */}
          <motion.path
            d={DESKTOP_ROAD_PATH}
            fill="none"
            stroke="#10B981"
            strokeOpacity={0.35}
            strokeWidth="8"
            strokeLinecap="round"
            initial={false}
            animate={{ pathLength: drawnFraction }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
            }
          />

          {/* Glowing Traveling Progress Marker Riding the Curve */}
          <g transform={`translate(${markerPoint.x}, ${markerPoint.y})`}>
            {!prefersReducedMotion && (
              <circle
                r="14"
                fill="#10B981"
                fillOpacity="0.28"
              />
            )}
            <circle
              r="7.5"
              fill="#E9DFC9"
              stroke="#B9A477"
              strokeWidth="2"
            />
            <circle
              r="3"
              fill="#102C26"
            />
          </g>
        </svg>

        {/* 5 Clickable Milestone Badges with Animated 3D-Style Career Icons */}
        {milestones.map((milestone, idx) => {
          const anchor = DESKTOP_NODE_ANCHORS[idx] ?? DESKTOP_NODE_ANCHORS[0];
          const isCurrent = idx === activeStep;
          const isCompleted = idx < activeStep || (idx <= maxReachedStep && !isCurrent);
          const isReached = isCurrent || isCompleted;
          const labelAbove = idx % 2 === 1;

          return (
            <div
              key={`road-node-${milestone.id}`}
              style={{ left: anchor.xPct, top: anchor.yPct }}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            >
              {/* Floating Year & City Tag */}
              <div
                className={`pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold shadow-sm transition-colors duration-300 ${
                  labelAbove ? "-top-10" : "top-13"
                } ${
                  isCurrent
                    ? "border-[#E9DFC9] bg-[#0B241E] text-[#E9DFC9] shadow-[0_0_14px_rgba(16,185,129,0.45)]"
                    : isCompleted
                      ? "border-[#B9A477]/75 bg-card text-foreground"
                      : "border-border-subtle bg-surface/90 text-muted"
                }`}
              >
                {milestone.year} · {milestone.city}
              </div>

              {/* Interactive Milestone Button Carrying 3D Career Icon */}
              <button
                type="button"
                onClick={() => onSelectStep(idx)}
                aria-label={`${milestone.year} - ${milestone.location} - ${milestone.designationPrefix} ${milestone.designationHighlight}`}
                aria-current={isCurrent ? "step" : undefined}
                className={`group relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl border-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                  isCurrent
                    ? "scale-115 border-[#E9DFC9] bg-[#163B32] shadow-[0_0_26px_rgba(16,185,129,0.65),0_0_14px_rgba(233,223,201,0.45)] ring-2 ring-[#B9A477]"
                    : isCompleted
                      ? "border-[#B9A477] bg-[#12332B] shadow-[0_0_12px_rgba(185,164,119,0.28)] hover:scale-108"
                      : "border-[#B9A477]/45 bg-[#0B241E] opacity-85 hover:opacity-100 hover:scale-105 hover:border-[#B9A477]"
                }`}
              >
                {!prefersReducedMotion && isCurrent && isPlaying && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1.5 rounded-2xl border border-emerald-400/60 animate-ping"
                  />
                )}
                <CareerMilestoneIcon3D
                  milestoneId={milestone.id}
                  isActive={isCurrent}
                  isReached={isReached}
                  prefersReducedMotion={prefersReducedMotion}
                  className="h-8 w-8"
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Seamless per-segment vertical winding S-curve road SVG for Mobile & Tablet (< lg),
 * featuring the same emerald surface, champagne edges, traveling marker pulse,
 * and 3D-style career milestone icons directly on each alternating bend.
 */
export function MobileVerticalRoadSegment({
  index,
  milestone,
  isCurrent,
  isReached,
  isFirst,
  isLast,
  prefersReducedMotion,
  onSelect,
}: {
  index: number;
  milestone: CareerMilestone;
  isCurrent: boolean;
  isReached: boolean;
  isFirst: boolean;
  isLast: boolean;
  prefersReducedMotion: boolean;
  onSelect: () => void;
}) {
  const curvesLeft = index % 2 === 0;
  const bendX = curvesLeft ? 18 : 62;
  const startY = isFirst ? 28 : 0;
  const endY = isLast ? 172 : 200;

  const segmentPath = `M 40 ${startY} C 40 ${isFirst ? 55 : 42}, ${bendX} 58, ${bendX} 100 C ${bendX} 142, 40 ${isLast ? 145 : 158}, 40 ${endY}`;

  return (
    <div className="relative min-h-[112px] h-full w-16 sm:w-20 shrink-0 select-none">
      <svg
        viewBox="0 0 80 200"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="h-full w-full overflow-visible"
      >
        <path
          d={segmentPath}
          fill="none"
          stroke="#B9A477"
          strokeOpacity={isReached ? "0.92" : "0.48"}
          strokeWidth="26"
          strokeLinecap={isFirst || isLast ? "round" : "butt"}
          strokeLinejoin="round"
        />
        <path
          d={segmentPath}
          fill="none"
          stroke="#0C2922"
          strokeWidth="21"
          strokeLinecap={isFirst || isLast ? "round" : "butt"}
          strokeLinejoin="round"
        />
        <path
          d={segmentPath}
          fill="none"
          stroke={isReached ? "#10B981" : "#E9DFC9"}
          strokeOpacity={isReached ? "0.35" : "0"}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d={segmentPath}
          fill="none"
          stroke="#E9DFC9"
          strokeOpacity={isReached ? "0.9" : "0.32"}
          strokeWidth="1.8"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
      </svg>

      {/* Interactive 3D Career Icon Node on the Vertical Winding Bend */}
      <button
        type="button"
        onClick={onSelect}
        aria-label={`${milestone.year} - ${milestone.location} - ${milestone.designationPrefix} ${milestone.designationHighlight}`}
        aria-current={isCurrent ? "step" : undefined}
        style={{
          left: curvesLeft ? "22.5%" : "77.5%",
          top: "50%",
        }}
        className={`absolute z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl border-2 transition-all duration-300 ${
          isCurrent
            ? "scale-112 border-[#E9DFC9] bg-[#163B32] shadow-[0_0_20px_rgba(16,185,129,0.65)] ring-2 ring-[#B9A477]"
            : isReached
              ? "border-[#B9A477] bg-[#12332B] shadow-sm"
              : "border-[#B9A477]/45 bg-[#0B241E] opacity-80"
        }`}
      >
        <CareerMilestoneIcon3D
          milestoneId={milestone.id}
          isActive={isCurrent}
          isReached={isReached}
          prefersReducedMotion={prefersReducedMotion}
          className="h-7 w-7"
        />
      </button>
    </div>
  );
}
