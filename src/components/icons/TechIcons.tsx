"use client";

import { useId, type SVGProps } from "react";
import type { SkillIconKey } from "@/types/portfolio";

interface TechIconProps extends SVGProps<SVGSVGElement> {
  iconKey: SkillIconKey;
}

export function TechIcon({ iconKey, className = "h-7 w-7", ...props }: TechIconProps) {
  const uid = useId().replace(/:/g, "");
  switch (iconKey) {
    /* ------------------------------------------------------------------ */
    /* 1. MOBILE DEVELOPMENT                                              */
    /* ------------------------------------------------------------------ */
    case "flutter":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <path d="M17.5 3L5.5 15L9.2 18.7L24.9 3H17.5Z" fill="#54C5F8" />
          <path d="M17.5 14.3L11.1 20.7L14.8 24.4L24.9 14.3H17.5Z" fill="#38BDF8" />
          <path d="M14.8 24.4L17.5 27.1L24.9 27.1L18.5 20.7L14.8 24.4Z" fill="#0284C7" />
          <path d="M11.1 20.7L14.8 17L18.5 20.7L14.8 24.4L11.1 20.7Z" fill="#7DD3FC" />
        </svg>
      );

    case "react-native":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <circle cx="16" cy="16" r="2.6" fill="#22D3EE" />
          <ellipse cx="16" cy="16" rx="12.5" ry="4.9" stroke="#38BDF8" strokeWidth="1.7" />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.9"
            transform="rotate(60 16 16)"
            stroke="#22D3EE"
            strokeWidth="1.7"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.9"
            transform="rotate(120 16 16)"
            stroke="#67E8F9"
            strokeWidth="1.7"
          />
        </svg>
      );

    case "native-android":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <path d="M9.6 7.5L11.8 11.2" stroke="#3DDC84" strokeWidth="2" strokeLinecap="round" />
          <path d="M22.4 7.5L20.2 11.2" stroke="#3DDC84" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M7 21C7 14.9 11 10.5 16 10.5C21 10.5 25 14.9 25 21H7Z"
            fill="#3DDC84"
          />
          <circle cx="12.4" cy="16.4" r="1.4" fill="#061224" />
          <circle cx="19.6" cy="16.4" r="1.4" fill="#061224" />
          <rect x="8.5" y="22.5" width="15" height="3.2" rx="1.6" fill="#22C55E" opacity="0.8" />
        </svg>
      );

    case "native-ios":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <path
            d="M19.8 5.2C20.5 4.3 20.9 3.1 20.7 2C19.6 2.1 18.3 2.7 17.5 3.6C16.8 4.4 16.3 5.6 16.5 6.8C17.7 6.9 19 6.2 19.8 5.2Z"
            fill="#93C5FD"
          />
          <path
            d="M25.6 21.8C24.9 23.3 24.5 24 23.6 25.3C22.4 27 20.8 29 18.9 29C17.1 29 16.7 27.9 14.4 27.9C12.1 27.9 11.6 29.1 9.9 29C8 29 6.5 27.1 5.3 25.4C2.4 21.1 2.7 15.1 5.8 11.8C7.6 9.9 10.1 9.1 12 9.1C14.1 9.1 15.4 10.3 17.1 10.3C18.8 10.3 19.8 9.1 22.1 9.1C23.8 9.1 25.6 9.9 26.8 11.4C22.6 13.7 23.3 19.8 25.6 21.8Z"
            fill="currentColor"
            className="text-slate-800 dark:text-slate-100"
          />
        </svg>
      );

    case "kotlin":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <defs>
            <linearGradient id={`kotlinGrad-${uid}`} x1="4" y1="28" x2="28" y2="4" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0095D5" />
              <stop offset="52%" stopColor="#7F52FF" />
              <stop offset="100%" stopColor="#E44857" />
            </linearGradient>
          </defs>
          <path d="M5 5H27L16 16L27 27H5V5Z" fill={`url(#kotlinGrad-${uid})`} />
          <path d="M5 16L16 5H5V16Z" fill="#38BDF8" opacity="0.55" />
        </svg>
      );

    case "java":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <path
            d="M13 4.5C15.5 6.8 11.2 8.7 13.5 11.5M18 3.5C20.2 5.8 16.4 7.8 18.3 10.5"
            stroke="#F97316"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M8 14.5H21V19.5C21 22.8 18.1 25 14.5 25C10.9 25 8 22.8 8 19.5V14.5Z"
            fill="#38BDF8"
            fillOpacity="0.22"
            stroke="#38BDF8"
            strokeWidth="1.9"
          />
          <path
            d="M21 15.5H23.2C24.8 15.5 25.8 16.5 25.8 18C25.8 19.5 24.8 20.5 23.2 20.5H21"
            stroke="#38BDF8"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path d="M6.5 27.5C11.5 29 18.5 29 24.5 27.5" stroke="#FB923C" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case "jetpack-compose":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <path d="M16 3.5L26.5 9.5V22.5L16 28.5L5.5 22.5V9.5L16 3.5Z" stroke="#3DDC84" strokeWidth="2" fill="#0EA5E9" fillOpacity="0.16" />
          <path d="M16 8.5L22.5 12.2V19.8L16 23.5L9.5 19.8V12.2L16 8.5Z" fill="#4285F4" fillOpacity="0.85" />
          <path d="M16 8.5L22.5 12.2L16 16L9.5 12.2L16 8.5Z" fill="#3DDC84" />
        </svg>
      );

    case "kmm":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <rect x="4.5" y="7" width="11" height="18" rx="2.2" stroke="#7F52FF" strokeWidth="1.9" fill="#7F52FF" fillOpacity="0.18" />
          <rect x="16.5" y="7" width="11" height="18" rx="2.2" stroke="#22D3EE" strokeWidth="1.9" fill="#22D3EE" fillOpacity="0.18" />
          <path d="M11 16H21M18 13L21 16L18 19M14 13L11 16L14 19" stroke="#C084FC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "swift":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <defs>
            <linearGradient id={`swiftGrad-${uid}`} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#EF4444" />
            </linearGradient>
          </defs>
          <rect x="3.5" y="3.5" width="25" height="25" rx="6.5" fill={`url(#swiftGrad-${uid})`} />
          <path
            d="M23.5 21.8C22.4 23.8 19.6 25 16.4 25C11.4 25 7.4 21.6 6.2 19.5C9.2 21.5 13 21.5 15.6 19.7C11.8 17 8.8 12.8 7.5 10.6C10.5 12.9 14.3 15.1 17 16.2C14.8 13.7 12.7 10.5 11.7 8.4C15.2 11.4 18.6 14 21 15.8C22 12.9 21.4 9.7 19.8 7.3C24 10.6 25.6 16.6 23.8 20.6C24.7 21.8 25.4 23.1 25.2 24.4C24.4 23.4 23.9 22.6 23.5 21.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "objective-c":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <rect x="3.5" y="5" width="25" height="22" rx="5.5" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.7" />
          <path d="M9.5 10.5H7.5V21.5H9.5" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22.5 10.5H24.5V21.5H22.5" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="16" r="3.4" stroke="#A78BFA" strokeWidth="2" />
          <path d="M19.4 14.8V17.4C19.4 18.6 20.5 19.2 21.2 18.4" stroke="#A78BFA" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    /* ------------------------------------------------------------------ */
    /* 2. CLOUD & TECHNOLOGY                                              */
    /* ------------------------------------------------------------------ */
    case "aws":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <text
            x="16"
            y="16.5"
            textAnchor="middle"
            fill="currentColor"
            className="text-slate-800 dark:text-white"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
            letterSpacing="0.4"
          >
            AWS
          </text>
          <path
            d="M6.5 20.5C11.8 24.2 19.8 24.4 25.2 20.5"
            stroke="#FF9900"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M22.8 19.5L26 20.2L24.8 23.2"
            stroke="#FF9900"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "azure":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <path d="M17.2 4.5L9.2 19.8L4.5 25.5H12.2L17.2 4.5Z" fill="#38BDF8" />
          <path d="M17.2 4.5L13.5 14.8L20.8 23.6L11.5 25.5H27.5L17.2 4.5Z" fill="#0284C7" />
        </svg>
      );

    case "firebase":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <path d="M7.5 23.8L10.8 5.4C11 4.4 12.4 4.2 12.9 5.1L16.2 11.4L7.5 23.8Z" fill="#F59E0B" />
          <path d="M7.5 23.8L18.9 12.4C19.5 11.8 20.5 12.1 20.7 12.9L24.5 23.8L16.3 28.4C16.1 28.5 15.8 28.5 15.6 28.4L7.5 23.8Z" fill="#FBBF24" />
          <path d="M7.5 23.8L22.2 9.4C22.8 8.8 23.8 9.1 23.9 9.9L24.5 23.8L16 28.5L7.5 23.8Z" fill="#F97316" fillOpacity="0.55" />
        </svg>
      );

    case "rest-apis":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <circle cx="7" cy="16" r="3" fill="#22D3EE" />
          <circle cx="25" cy="9" r="3" fill="#60A5FA" />
          <circle cx="25" cy="23" r="3" fill="#A855F7" />
          <path d="M9.8 14.8L22 10.2M9.8 17.2L22 21.8" stroke="#38BDF8" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M14.5 13L13 16L14.5 19M17.5 13L19 16L17.5 19" stroke="#E0F2FE" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "cicd":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <path
            d="M11.2 11.2C8.4 11.2 6.2 13.4 6.2 16C6.2 18.6 8.4 20.8 11.2 20.8C14.8 20.8 17.2 11.2 20.8 11.2C23.6 11.2 25.8 13.4 25.8 16C25.8 18.6 23.6 20.8 20.8 20.8C17.2 20.8 14.8 11.2 11.2 11.2Z"
            stroke={`url(#cicdGrad-${uid})`}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id={`cicdGrad-${uid}`} x1="6" y1="16" x2="26" y2="16" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          <path d="M23.5 9.2L26 12L22.2 12.8" stroke="#A855F7" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* ------------------------------------------------------------------ */
    /* 3. PROJECT & DELIVERY LEADERSHIP                                   */
    /* ------------------------------------------------------------------ */
    case "agile":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <path
            d="M23.8 13.8C22.8 9.6 19.1 6.8 14.8 6.8C9.7 6.8 5.6 10.9 5.6 16C5.6 21.1 9.7 25.2 14.8 25.2H26.2"
            stroke="#22D3EE"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path d="M21.2 11.8L24.2 14.8L26.5 11.2" stroke="#22D3EE" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M23.5 22.5L26.8 25.2L23.5 27.9" stroke="#A855F7" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="14.8" cy="16" r="2.8" fill="#60A5FA" />
        </svg>
      );

    case "scrum":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <rect x="6" y="7" width="20" height="14" rx="3" stroke="#60A5FA" strokeWidth="1.9" fill="#3B82F6" fillOpacity="0.14" />
          <path d="M12.5 7V21M19.5 7V21" stroke="#60A5FA" strokeWidth="1.4" strokeOpacity="0.55" />
          <rect x="7.8" y="10" width="3" height="2.4" rx="0.8" fill="#22D3EE" />
          <rect x="14.5" y="13.5" width="3" height="2.4" rx="0.8" fill="#A855F7" />
          <rect x="21.2" y="10" width="3" height="2.4" rx="0.8" fill="#38BDF8" />
          <path d="M9 25.5H23M20.5 23L23.5 25.5L20.5 28" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "jira":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <path
            d="M26.5 5.5H15.2C15.2 8.7 17.8 11.3 21 11.3H23.2V13.4C23.2 16.6 25.8 19.2 29 19.2V8C29 6.6 27.9 5.5 26.5 5.5Z"
            fill="#2684FF"
          />
          <path
            d="M20.5 11.5H9.2C9.2 14.7 11.8 17.3 15 17.3H17.2V19.4C17.2 22.6 19.8 25.2 23 25.2V14C23 12.6 21.9 11.5 20.5 11.5Z"
            fill="#38BDF8"
          />
          <path
            d="M14.5 17.5H3.2C3.2 20.7 5.8 23.3 9 23.3H11.2V25.4C11.2 28.6 13.8 31.2 17 31.2V20C17 18.6 15.9 17.5 14.5 17.5Z"
            fill="#60A5FA"
            opacity="0.85"
          />
        </svg>
      );

    case "team-leadership":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <circle cx="16" cy="9" r="3.2" fill="#A855F7" />
          <circle cx="8" cy="14" r="2.4" fill="#38BDF8" />
          <circle cx="24" cy="14" r="2.4" fill="#38BDF8" />
          <path d="M10.5 22.5C10.5 19.2 13 17 16 17C19 17 21.5 19.2 21.5 22.5" stroke="#C084FC" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M4.5 25C4.5 22.7 6 21 8 21C9.2 21 10.2 21.5 10.8 22.4" stroke="#38BDF8" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M27.5 25C27.5 22.7 26 21 24 21C22.8 21 21.8 21.5 21.2 22.4" stroke="#38BDF8" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case "client-management":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <path
            d="M5 14L10.5 9L16 13.5L21.5 9L27 14L22.5 20.5L16 24.5L9.5 20.5L5 14Z"
            fill="#3B82F6"
            fillOpacity="0.16"
            stroke="#38BDF8"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M11.5 16L14.5 19L20.8 13" stroke="#A855F7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "project-management":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <rect x="4.5" y="6" width="23" height="20" rx="4" stroke="#60A5FA" strokeWidth="1.9" fill="#1D4ED8" fillOpacity="0.14" />
          <rect x="8" y="11" width="9" height="2.8" rx="1.4" fill="#38BDF8" />
          <rect x="11.5" y="15.5" width="11" height="2.8" rx="1.4" fill="#818CF8" />
          <rect x="15" y="20" width="8.5" height="2.8" rx="1.4" fill="#C084FC" />
        </svg>
      );

    case "delivery-management":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <path
            d="M16 4.5C21 7.2 23.5 12.2 22.8 18.8L16 23.2L9.2 18.8C8.5 12.2 11 7.2 16 4.5Z"
            fill="#6366F1"
            fillOpacity="0.22"
            stroke="#38BDF8"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="13.5" r="2.3" fill="#22D3EE" />
          <path d="M12.5 24.5L16 27.8L19.5 24.5" stroke="#C084FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* ------------------------------------------------------------------ */
    /* 4. AI & INNOVATION                                                 */
    /* ------------------------------------------------------------------ */
    case "generative-ai":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <defs>
            <linearGradient id={`genAiGrad-${uid}`} x1="6" y1="6" x2="26" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#C084FC" />
            </linearGradient>
          </defs>
          <path
            d="M15.5 4L17.9 11.6L25.5 14L17.9 16.4L15.5 24L13.1 16.4L5.5 14L13.1 11.6L15.5 4Z"
            fill={`url(#genAiGrad-${uid})`}
          />
          <path d="M24 20L25 22.8L27.8 23.8L25 24.8L24 27.6L23 24.8L20.2 23.8L23 22.8L24 20Z" fill="#38BDF8" />
        </svg>
      );

    case "prompt-engineering":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <rect x="4" y="6" width="24" height="20" rx="4.5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M8.5 12L12.5 15.5L8.5 19" stroke="#22D3EE" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14.5 19H20.5" stroke="#A855F7" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="22.8" cy="11.5" r="2" fill="#E879F9" />
        </svg>
      );

    case "ai-tools":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <rect x="8.5" y="8.5" width="15" height="15" rx="3.5" fill="#6366F1" fillOpacity="0.22" stroke="#818CF8" strokeWidth="1.9" />
          <path
            d="M12.5 5V8.5M19.5 5V8.5M12.5 23.5V27M19.5 23.5V27M5 12.5H8.5M5 19.5H8.5M23.5 12.5H27M23.5 19.5H27"
            stroke="#22D3EE"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M16 11.8L17.1 14.9L20.2 16L17.1 17.1L16 20.2L14.9 17.1L11.8 16L14.9 14.9L16 11.8Z" fill="#C084FC" />
        </svg>
      );

    case "creative-experiments":
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
          <path
            d="M13 5.5H19M14.5 5.5V11.2L8.2 21.8C7.1 23.6 8.4 26 10.6 26H21.4C23.6 26 24.9 23.6 23.8 21.8L17.5 11.2V5.5"
            stroke="#38BDF8"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M10.4 20.2C13 18.6 18.5 21.6 21.6 20.2L22.8 22.2C23.4 23.2 22.7 24.5 21.4 24.5H10.6C9.3 24.5 8.6 23.2 9.2 22.2L10.4 20.2Z" fill="#A855F7" fillOpacity="0.65" />
          <circle cx="15" cy="17" r="1.4" fill="#22D3EE" />
          <circle cx="18.2" cy="14.2" r="1.1" fill="#E879F9" />
        </svg>
      );
  }
}
