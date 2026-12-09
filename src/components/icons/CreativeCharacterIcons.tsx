import type { CreativeCharacterProfile } from "@/types/portfolio";

export function CreativeCharacterAvatar({
  characterId,
  className = "h-20 w-20",
}: {
  characterId: CreativeCharacterProfile["id"];
  className?: string;
}) {
  if (characterId === "rishi") {
    return (
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
        <circle cx="40" cy="40" r="38" fill="#0EA5E9" fillOpacity="0.16" stroke="#38BDF8" strokeWidth="2" />
        {/* Yellow vest shoulders */}
        <path d="M18 70C20 57 29 52 40 52C51 52 60 57 62 70" fill="#FBBF24" />
        <path d="M31 52L40 64L49 52" fill="#2563EB" />
        {/* Face */}
        <circle cx="40" cy="37" r="15" fill="#FDBA74" />
        {/* Cap */}
        <path d="M24 34C24 22 31 16 40 16C49 16 56 22 56 34H24Z" fill="#2563EB" />
        <path d="M22 33H59C61 33 62 35 60 36H24L22 33Z" fill="#1D4ED8" />
        {/* Expressive eyes & bright smile */}
        <circle cx="34.5" cy="38" r="2.2" fill="#0F172A" />
        <circle cx="45.5" cy="38" r="2.2" fill="#0F172A" />
        <path d="M35 44C37.5 47 42.5 47 45 44" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (characterId === "mom") {
    return (
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
        <circle cx="40" cy="40" r="38" fill="#D946EF" fillOpacity="0.16" stroke="#E879F9" strokeWidth="2" />
        {/* Long dark hair back */}
        <path d="M21 38C21 21 29 14 40 14C51 14 59 21 59 38V62C59 64 55 66 53 66H27C25 66 21 64 21 62V38Z" fill="#1E1B4B" />
        {/* Warm blazer/top */}
        <path d="M20 71C22 58 30 53 40 53C50 53 58 58 60 71" fill="#A855F7" />
        {/* Face */}
        <circle cx="40" cy="37" r="14" fill="#FDBA74" />
        {/* Sunglasses on head inspired by official thumbnail */}
        <rect x="28" y="21" width="10" height="6" rx="2.5" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1" />
        <rect x="42" y="21" width="10" height="6" rx="2.5" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1" />
        <path d="M38 24H42" stroke="#F8FAFC" strokeWidth="1.2" />
        {/* Hair framing */}
        <path d="M26 35C28 28 34 26 40 26C46 26 52 28 54 35" stroke="#1E1B4B" strokeWidth="3.5" strokeLinecap="round" />
        {/* Eyes & warm smile */}
        <circle cx="35" cy="38" r="2" fill="#0F172A" />
        <circle cx="45" cy="38" r="2" fill="#0F172A" />
        <path d="M35 44C37.5 46.8 42.5 46.8 45 44" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // Magic Bag character: blue animated bag with big eyes & gold star
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      <circle cx="40" cy="40" r="38" fill="#3B82F6" fillOpacity="0.16" stroke="#60A5FA" strokeWidth="2" />
      {/* Handle */}
      <path d="M33 21C33 16 47 16 47 21" stroke="#1D4ED8" strokeWidth="3.5" strokeLinecap="round" />
      {/* Backpack body */}
      <rect x="21" y="21" width="38" height="44" rx="12" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.8" />
      {/* Big cheerful eyes */}
      <circle cx="32.5" cy="34" r="4.6" fill="#FFFFFF" />
      <circle cx="47.5" cy="34" r="4.6" fill="#FFFFFF" />
      <circle cx="33" cy="34.5" r="2.2" fill="#0F172A" />
      <circle cx="48" cy="34.5" r="2.2" fill="#0F172A" />
      {/* Happy smile */}
      <path d="M35 41.5C37.5 44 42.5 44 45 41.5" stroke="#DBEAFE" strokeWidth="2.2" strokeLinecap="round" />
      {/* Front pocket with gold star */}
      <rect x="26" y="47" width="28" height="14" rx="6" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="1.2" />
      <path
        d="M40 49.5L41.6 52.7L45.1 53.2L42.5 55.7L43.1 59.2L40 57.5L36.9 59.2L37.5 55.7L34.9 53.2L38.4 52.7L40 49.5Z"
        fill="#FACC15"
      />
      {/* Magic Sparkles */}
      <path d="M62 20L63.5 23.5L67 25L63.5 26.5L62 30L60.5 26.5L57 25L60.5 23.5L62 20Z" fill="#FDE047" />
    </svg>
  );
}
