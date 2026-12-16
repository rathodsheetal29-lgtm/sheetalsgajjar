"use client";

import { useId } from "react";
import { motion } from "framer-motion";

interface CareerMilestoneIcon3DProps {
  milestoneId: string;
  isActive: boolean;
  isReached: boolean;
  prefersReducedMotion: boolean;
  className?: string;
}

/**
 * Custom 3D-style multi-layered SVG career icons with emerald & champagne metallic gradients.
 * Animates subtly whenever the traveling progress marker activates the milestone.
 */
export function CareerMilestoneIcon3D({
  milestoneId,
  isActive,
  isReached,
  prefersReducedMotion,
  className = "h-7 w-7",
}: CareerMilestoneIcon3DProps) {
  const uid = useId().replace(/:/g, "");
  const emeraldGrad = `${uid}-emerald`;
  const goldGrad = `${uid}-gold`;
  const screenGrad = `${uid}-screen`;

  const shouldAnimate = !prefersReducedMotion && isActive;
  const mutedOpacity = isReached ? 1 : 0.72;

  return (
    <motion.div
      animate={
        shouldAnimate
          ? { scale: [0.92, 1.12, 1.03], rotate: [0, -3, 2, 0] }
          : { scale: 1, rotate: 0, opacity: mutedOpacity }
      }
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center justify-center"
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <defs>
          <linearGradient id={emeraldGrad} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="55%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#065F46" />
          </linearGradient>
          <linearGradient id={goldGrad} x1="6" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7F5EF" />
            <stop offset="45%" stopColor="#E9DFC9" />
            <stop offset="100%" stopColor="#B9A477" />
          </linearGradient>
          <linearGradient id={screenGrad} x1="8" y1="8" x2="32" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D5143" />
            <stop offset="100%" stopColor="#0A221C" />
          </linearGradient>
        </defs>

        {/* 2013: Android Robot + Code Brackets */}
        {milestoneId === "milestone-2013" && (
          <g>
            {/* 3D Base Shadow Tile */}
            <rect x="4" y="5" width="32" height="30" rx="8" fill="#061712" fillOpacity="0.4" />
            <rect
              x="4"
              y="4"
              width="32"
              height="30"
              rx="8"
              fill={`url(#${screenGrad})`}
              stroke={`url(#${goldGrad})`}
              strokeWidth="1.4"
            />
            {/* Code Brackets < > */}
            <path
              d="M11 15L7.5 19L11 23"
              stroke={`url(#${goldGrad})`}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M29 15L32.5 19L29 23"
              stroke={`url(#${goldGrad})`}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* 3D Android Head */}
            <path d="M16.2 12.2L14.5 9.4M23.8 12.2L25.5 9.4" stroke="#34D399" strokeWidth="1.6" strokeLinecap="round" />
            <path
              d="M13 21.2C13 16.7 16 13.5 20 13.5C24 13.5 27 16.7 27 21.2H13Z"
              fill={`url(#${emeraldGrad})`}
            />
            <rect x="14" y="22.3" width="12" height="4.2" rx="2" fill="#10B981" fillOpacity="0.85" />
            <circle cx="17.2" cy="18" r="1.1" fill="#F7F5EF" />
            <circle cx="22.8" cy="18" r="1.1" fill="#F7F5EF" />
          </g>
        )}

        {/* 2016: Laptop + Android Development */}
        {milestoneId === "milestone-2016" && (
          <g>
            {/* 3D Laptop Chassis */}
            <rect x="6" y="7" width="28" height="19" rx="3.5" fill={`url(#${goldGrad})`} />
            <rect x="8" y="9" width="24" height="15" rx="2" fill={`url(#${screenGrad})`} />
            {/* Laptop Base Keyboard Wing */}
            <path
              d="M3.5 28.5C3.5 27.6 4.2 27 5 27H35C35.8 27 36.5 27.6 36.5 28.5C36.5 29.8 35.4 31 34 31H6C4.6 31 3.5 29.8 3.5 28.5Z"
              fill={`url(#${goldGrad})`}
            />
            <rect x="16" y="27.8" width="8" height="1.2" rx="0.6" fill="#102C26" fillOpacity="0.6" />
            {/* Mini Android Emblem + Code Trace Inside Screen */}
            <path d="M12.5 18.5C12.5 15.8 14.3 14 16.8 14C19.3 14 21.1 15.8 21.1 18.5H12.5Z" fill={`url(#${emeraldGrad})`} />
            <path d="M14.3 13.2L13.4 11.7M19.3 13.2L20.2 11.7" stroke="#34D399" strokeWidth="1.3" strokeLinecap="round" />
            <line x1="23.5" y1="13" x2="29" y2="13" stroke="#E9DFC9" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="23.5" y1="16.5" x2="28" y2="16.5" stroke="#34D399" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="23.5" y1="20" x2="29.5" y2="20" stroke="#B9A477" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        )}

        {/* 2017: Kotlin + Jetpack Compose */}
        {milestoneId === "milestone-2017" && (
          <g>
            {/* Rounded Frame Backing */}
            <rect
              x="4"
              y="5"
              width="32"
              height="30"
              rx="8"
              fill={`url(#${screenGrad})`}
              stroke={`url(#${goldGrad})`}
              strokeWidth="1.4"
            />
            {/* Faceted 3D Kotlin Mark (left) */}
            <path d="M8.5 11.5H20L14 17.5L20 23.5H8.5V11.5Z" fill={`url(#${goldGrad})`} />
            <path d="M8.5 11.5H14.5L8.5 17.5V11.5Z" fill="#34D399" fillOpacity="0.85" />
            {/* Stylized Jetpack Compose Blocks (right) */}
            <rect x="22.5" y="10.5" width="9" height="6.2" rx="1.6" fill={`url(#${emeraldGrad})`} stroke="#E9DFC9" strokeWidth="0.9" />
            <rect x="21" y="17.8" width="5.2" height="10.2" rx="1.4" fill={`url(#${goldGrad})`} />
            <rect x="27.3" y="17.8" width="5.2" height="10.2" rx="1.4" fill="#10B981" stroke="#E9DFC9" strokeWidth="0.8" />
          </g>
        )}

        {/* 2019: Team Leadership + Collaboration */}
        {milestoneId === "milestone-2019" && (
          <g>
            <circle cx="20" cy="20" r="16" fill={`url(#${screenGrad})`} stroke={`url(#${goldGrad})`} strokeWidth="1.3" />
            {/* Collaboration Connecting Orbit */}
            <path
              d="M11.5 23.5C13.5 17.5 26.5 17.5 28.5 23.5"
              stroke="#34D399"
              strokeWidth="1.5"
              strokeDasharray="2.5 2"
              strokeLinecap="round"
            />
            {/* Side Team Nodes */}
            <circle cx="11.5" cy="18.5" r="2.7" fill={`url(#${emeraldGrad})`} />
            <path d="M7.8 26C8.3 23.5 10 22.5 11.5 22.5C13 22.5 14.2 23.5 14.6 25.5" stroke="#34D399" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="28.5" cy="18.5" r="2.7" fill={`url(#${emeraldGrad})`} />
            <path d="M25.4 25.5C25.8 23.5 27 22.5 28.5 22.5C30 22.5 31.7 23.5 32.2 26" stroke="#34D399" strokeWidth="1.6" strokeLinecap="round" />
            {/* Elevated Center Leader Node */}
            <circle cx="20" cy="14" r="3.6" fill={`url(#${goldGrad})`} />
            <path d="M14.5 26.2C15.2 21.8 17.5 19.8 20 19.8C22.5 19.8 24.8 21.8 25.5 26.2Z" fill={`url(#${goldGrad})`} />
          </g>
        )}

        {/* 2023: Project Management + Delivery Dashboard */}
        {milestoneId === "milestone-2023" && (
          <g>
            {/* 3D Dashboard Board */}
            <rect x="4" y="6" width="32" height="28" rx="6" fill={`url(#${screenGrad})`} stroke={`url(#${goldGrad})`} strokeWidth="1.5" />
            {/* Window Header Strip */}
            <rect x="4" y="6" width="32" height="6.5" rx="3" fill="#163B32" />
            <circle cx="9" cy="9.2" r="1.1" fill="#E9DFC9" />
            <circle cx="13" cy="9.2" r="1.1" fill="#34D399" />
            <circle cx="17" cy="9.2" r="1.1" fill="#B9A477" />
            {/* Delivery Kanban Columns + Ascending Velocity Chart */}
            <rect x="8.5" y="16" width="6" height="13.5" rx="1.6" fill="#1D5143" stroke="#34D399" strokeWidth="1" />
            <rect x="17" y="19" width="6" height="10.5" rx="1.6" fill={`url(#${emeraldGrad})`} />
            <rect x="25.5" y="14.5" width="6" height="15" rx="1.6" fill={`url(#${goldGrad})`} />
            {/* Gold Delivery Peak Check / Velocity Line */}
            <path
              d="M9 21L16 17.5L22 20L30 13.5"
              stroke="#F7F5EF"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="30" cy="13.5" r="2" fill="#34D399" stroke="#F7F5EF" strokeWidth="1" />
          </g>
        )}
      </svg>
    </motion.div>
  );
}
