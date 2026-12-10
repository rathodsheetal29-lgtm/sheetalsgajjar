"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  Bot,
  Cpu,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  Upload,
  Users,
  X,
  ZoomIn,
} from "lucide-react";
import {
  getLocalizedAchievementCounters,
  getLocalizedCertifications,
} from "@/data/locales/achievementsTranslations";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type {
  AchievementCounterItem,
  LocalizedAchievementsTranslations,
  PortfolioCertificationItem,
} from "@/types/portfolio";

const COUNTER_ICONS = [Award, Layers, Users, Trophy];

const COUNTER_ACCENTS: Record<AchievementCounterItem["accent"], string> = {
  blue: "from-blue-600 to-indigo-600 shadow-blue-600/25",
  cyan: "from-cyan-500 to-blue-600 shadow-cyan-500/25",
  purple: "from-purple-600 to-indigo-600 shadow-purple-600/25",
  amber: "from-amber-500 to-purple-600 shadow-amber-500/25",
};

const CERT_ICONS: Record<
  PortfolioCertificationItem["badgeVariant"],
  typeof Award
> = {
  scrum: BadgeCheck,
  pm: ShieldCheck,
  "ai-databricks": Cpu,
  "ai-gen": Sparkles,
  prompt: Terminal,
  "ai-workshop": Bot,
};

function AchievementCounterValue({ item }: { item: AchievementCounterItem }) {
  const [primaryVal, setPrimaryVal] = useState(item.target);
  const [rangeVal, setRangeVal] = useState(item.rangeStart ?? 0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revertCtx: (() => void) | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();

        Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
          ([{ default: gsap }, { ScrollTrigger }]) => {
            if (cancelled || !ref.current) return;
            gsap.registerPlugin(ScrollTrigger);
            const state = { primary: 0, start: 0 };
            const ctx = gsap.context(() => {
              gsap.to(state, {
                primary: item.target,
                start: item.rangeStart ?? 0,
                duration: 1.35,
                ease: "power3.out",
                onStart: () => {
                  setPrimaryVal(0);
                  if (item.rangeStart !== undefined) setRangeVal(0);
                },
                onUpdate: () => {
                  setPrimaryVal(Math.round(state.primary));
                  if (item.rangeStart !== undefined) setRangeVal(Math.round(state.start));
                },
              });
            }, ref);
            revertCtx = () => ctx.revert();
          }
        );
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
      revertCtx?.();
    };
  }, [item.rangeStart, item.target]);

  return (
    <div
      ref={ref}
      className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[2.75rem]"
    >
      {item.rangeStart !== undefined ? (
        <span>
          {rangeVal}–{primaryVal}
        </span>
      ) : (
        <span>
          {primaryVal}
          {item.suffix}
        </span>
      )}
    </div>
  );
}

interface CertificationBadgeCardProps {
  cert: PortfolioCertificationItem;
  uploadedPreviewUrl: string | null;
  labels: LocalizedAchievementsTranslations;
  onUploadFile: (certId: string, file: File) => void;
  onClearUpload: (certId: string) => void;
  onOpenPreview: (cert: PortfolioCertificationItem, src: string) => void;
}

function CertificationBadgeCard({
  cert,
  uploadedPreviewUrl,
  labels,
  onUploadFile,
  onClearUpload,
  onOpenPreview,
}: CertificationBadgeCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const Icon = CERT_ICONS[cert.badgeVariant];
  const isAi = cert.category === "ai-tech";
  const activeImageSrc = uploadedPreviewUrl ?? cert.certificateImageSrc;

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onUploadFile(cert.id, file);
    }
    event.target.value = "";
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.38 }}
      whileHover={{ y: -5 }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border p-5 sm:p-6 shadow-xl backdrop-blur-xl transition-colors duration-300 ${
        isAi
          ? "border-cyan-500/25 bg-white/88 dark:bg-[#081330]/90 hover:border-cyan-400/55"
          : "border-blue-500/25 bg-white/88 dark:bg-[#091433]/90 hover:border-purple-400/55"
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r ${
          isAi
            ? "from-cyan-400 via-blue-500 to-violet-500"
            : "from-blue-500 via-purple-500 to-cyan-400"
        }`}
      />

      <div>
        {/* Badge Visual Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="relative">
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3 ${
                isAi
                  ? "from-cyan-500 via-blue-600 to-violet-600 shadow-cyan-500/25"
                  : "from-[#0e225c] via-blue-600 to-purple-600 shadow-blue-600/25"
              }`}
            >
              <Icon className="h-5 w-5" />
            </span>
          </div>

          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
              isAi
                ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300"
                : "border-purple-500/30 bg-purple-500/10 text-purple-700 dark:text-purple-300"
            }`}
          >
            {isAi ? labels.badgeAi : labels.badgeLeadership}
          </span>
        </div>

        <h4 className="mt-4 font-display text-xl font-bold leading-snug text-slate-900 dark:text-white sm:text-[1.35rem]">
          {cert.title}
        </h4>

        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {cert.focusSummary}
        </p>

        {/* Editable Metadata Slots — zero fabricated authorities/dates/IDs */}
        <div className="mt-4 space-y-1 rounded-xl border border-slate-900/8 dark:border-white/10 bg-slate-50/85 dark:bg-[#060d23]/80 px-3 py-2.5 font-mono text-[10px]">
          <div className="flex justify-between gap-2 text-slate-600 dark:text-slate-300">
            <span className="text-slate-400 dark:text-slate-500">{labels.issuerLabel}</span>
            <span className="truncate font-medium">
              {cert.issuer ?? labels.editableIssuerPlaceholder}
            </span>
          </div>
          <div className="flex justify-between gap-2 text-slate-600 dark:text-slate-300">
            <span className="text-slate-400 dark:text-slate-500">{labels.dateIdLabel}</span>
            <span className="truncate font-medium">
              {cert.issueDate || cert.credentialId
                ? [cert.issueDate, cert.credentialId].filter(Boolean).join(" · ")
                : labels.editableDatePlaceholder}
            </span>
          </div>
        </div>
      </div>

      {/* Certificate Image Preview & Interactive Upload Slot */}
      <div className="mt-4 border-t border-slate-900/10 dark:border-white/10 pt-4">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          aria-label={`${labels.uploadAriaPrefix} ${cert.title}`}
          className="sr-only"
        />

        {activeImageSrc ? (
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => onOpenPreview(cert, activeImageSrc)}
              className="group/img relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-cyan-500/35 bg-slate-950/80"
            >
              <Image
                src={activeImageSrc}
                alt={`${cert.title} certificate`}
                fill
                sizes="320px"
                unoptimized={activeImageSrc.startsWith("blob:")}
                className="object-contain p-1 transition-transform duration-300 group-hover/img:scale-105"
              />
              <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 font-mono text-[10px] text-cyan-200">
                <ZoomIn className="h-3 w-3" />
                {labels.previewBadge}
              </span>
            </button>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-blue-600 dark:text-cyan-300 hover:underline"
              >
                <Upload className="h-3 w-3" />
                {labels.replaceCertCta}
              </button>
              {uploadedPreviewUrl && (
                <button
                  type="button"
                  onClick={() => onClearUpload(cert.id)}
                  className="font-mono text-[10px] text-rose-500 hover:underline"
                >
                  {labels.clearPreviewCta}
                </button>
              )}
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-blue-500/35 bg-blue-500/5 px-3 py-2.5 font-mono text-[11px] font-semibold text-blue-700 dark:border-cyan-400/30 dark:bg-cyan-500/5 dark:text-cyan-200 transition hover:border-cyan-400 hover:bg-cyan-500/10"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>{labels.uploadPreviewCta}</span>
          </button>
        )}
      </div>
    </motion.article>
  );
}

export function CertificationsSection() {
  const { locale, t } = useLanguage();
  const counters = getLocalizedAchievementCounters(locale);
  const professionalCerts = getLocalizedCertifications(locale, "professional");
  const aiTechCerts = getLocalizedCertifications(locale, "ai-tech");
  const labels = t.achievements;

  const [uploadedCerts, setUploadedCerts] = useState<Record<string, string>>({});
  const [previewModal, setPreviewModal] = useState<{
    cert: PortfolioCertificationItem;
    src: string;
  } | null>(null);

  const handleUploadFile = (certId: string, file: File) => {
    const objectUrl = URL.createObjectURL(file);
    setUploadedCerts((prev) => {
      if (prev[certId]) URL.revokeObjectURL(prev[certId]);
      return { ...prev, [certId]: objectUrl };
    });
  };

  const handleClearUpload = (certId: string) => {
    setUploadedCerts((prev) => {
      if (prev[certId]) URL.revokeObjectURL(prev[certId]);
      const next = { ...prev };
      delete next[certId];
      return next;
    });
  };

  useEffect(() => {
    if (!previewModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewModal(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewModal]);

  return (
    <section
      id="achievements"
      className="relative scroll-mt-24 overflow-x-clip py-20 sm:py-28"
    >
      {/* Ambient Dark Navy + Blue/Cyan/Purple Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float-slow absolute -left-24 top-16 h-80 w-80 rounded-full bg-blue-600/12 blur-3xl dark:bg-blue-600/20" />
        <div className="animate-float-reverse absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-purple-600/12 blur-3xl dark:bg-purple-600/20" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.2em] text-blue-700 dark:border-cyan-400/25 dark:bg-cyan-500/10 dark:text-cyan-300">
            <Sparkles className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
            {labels.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {labels.headingPrefix}{" "}
            <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
              {labels.headingHighlight}
            </span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {labels.subheading}
          </p>
        </motion.div>

        {/* 1. Career Achievements — Animated Counters */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {counters.map((item, idx) => {
            const Icon = COUNTER_ICONS[idx % COUNTER_ICONS.length];
            const accentClass = COUNTER_ACCENTS[item.accent];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-slate-900/10 dark:border-white/12 bg-white/88 dark:bg-[#081331]/90 p-6 shadow-xl backdrop-blur-xl transition hover:border-cyan-400/45"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 opacity-75"
                />

                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${accentClass} text-white shadow-md transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    0{idx + 1}
                  </span>
                </div>

                <div className="mt-5">
                  <AchievementCounterValue item={item} />
                  <h3 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 2. Professional Certifications (3 Cards) */}
        <div className="mt-14">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-600 dark:text-cyan-300">
                {labels.professionalEyebrow}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                {labels.professionalHeading}
              </h3>
            </div>
            <span className="rounded-full border border-slate-900/10 dark:border-white/15 bg-white/75 dark:bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
              {professionalCerts.length} {labels.credentialsCountLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {professionalCerts.map((cert) => (
              <CertificationBadgeCard
                key={cert.id}
                cert={cert}
                uploadedPreviewUrl={uploadedCerts[cert.id] ?? null}
                labels={labels}
                onUploadFile={handleUploadFile}
                onClearUpload={handleClearUpload}
                onOpenPreview={(c, src) => setPreviewModal({ cert: c, src })}
              />
            ))}
          </div>
        </div>

        {/* 3. AI & Technology Certifications (4 Cards) */}
        <div className="mt-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-purple-600 dark:text-purple-300">
                {labels.aiEyebrow}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                {labels.aiHeading}
              </h3>
            </div>
            <span className="rounded-full border border-slate-900/10 dark:border-white/15 bg-white/75 dark:bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
              {aiTechCerts.length} {labels.credentialsCountLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aiTechCerts.map((cert) => (
              <CertificationBadgeCard
                key={cert.id}
                cert={cert}
                uploadedPreviewUrl={uploadedCerts[cert.id] ?? null}
                labels={labels}
                onUploadFile={handleUploadFile}
                onClearUpload={handleClearUpload}
                onOpenPreview={(c, src) => setPreviewModal({ cert: c, src })}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Lightbox Preview Modal */}
      <AnimatePresence>
        {previewModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-preview-title"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-cyan-400/30 bg-[#071029] p-6 text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPreviewModal(null)}
                aria-label={labels.modalCloseLabel}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-300">
                {labels.modalEyebrow}
              </p>
              <h4
                id="certificate-preview-title"
                className="mt-1 font-display text-2xl font-bold"
              >
                {previewModal.cert.title}
              </h4>

              <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-black/50">
                <Image
                  src={previewModal.src}
                  alt={previewModal.cert.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 720px"
                  unoptimized={previewModal.src.startsWith("blob:")}
                  className="object-contain p-2"
                />
              </div>

              {previewModal.src.startsWith("blob:") && (
                <p className="mt-3 flex items-center gap-2 rounded-xl border border-dashed border-cyan-400/30 bg-cyan-500/10 px-3.5 py-2.5 font-mono text-[11px] text-cyan-200">
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {labels.modalLocalNotePrefix} <code>public/images/certificates/</code>{" "}
                    {labels.modalLocalNoteMiddle} <code>certificateImageSrc</code>{" "}
                    {labels.modalLocalNoteSuffix}
                  </span>
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
