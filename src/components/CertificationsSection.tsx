"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  Bot,
  Cpu,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
  ZoomIn,
} from "lucide-react";
import { getLocalizedCertifications } from "@/data/locales/achievementsTranslations";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type {
  LocalizedAchievementsTranslations,
  PortfolioCertificationItem,
} from "@/types/portfolio";

const CERT_ICONS: Record<PortfolioCertificationItem["badgeVariant"], typeof Award> = {
  scrum: BadgeCheck,
  pm: ShieldCheck,
  "ai-databricks": Cpu,
  "ai-gen": Sparkles,
  prompt: Terminal,
  "ai-workshop": Bot,
};

interface CertificationBadgeCardProps {
  cert: PortfolioCertificationItem;
  labels: LocalizedAchievementsTranslations;
  onOpenPreview: (cert: PortfolioCertificationItem, src: string) => void;
}

function CertificationBadgeCard({ cert, labels, onOpenPreview }: CertificationBadgeCardProps) {
  const Icon = CERT_ICONS[cert.badgeVariant];
  const isAi = cert.category === "ai-tech";

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.34 }}
      whileHover={{ y: -4 }}
      className="editorial-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 transition-colors duration-200 hover:border-border-accent"
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] ${
          isAi ? "bg-accent" : "bg-champagne"
        }`}
      />

      <div>
        <div className="flex items-start justify-between gap-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-accent bg-surface text-accent transition-transform duration-300 group-hover:scale-105">
            <Icon className="h-5 w-5" />
          </span>

          <span className="rounded-md border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-champagne-text">
            {isAi ? labels.badgeAi : labels.badgeLeadership}
          </span>
        </div>

        <h4 className="mt-4 font-display text-xl font-bold leading-snug text-foreground sm:text-[1.35rem]">
          {cert.title}
        </h4>

        <p className="mt-2 text-xs leading-relaxed text-muted">{cert.focusSummary}</p>

        {(cert.issuer || cert.issueDate || cert.credentialId) && (
          <div className="mt-4 space-y-1 rounded-lg border border-border-subtle bg-surface px-3 py-2.5 font-mono text-[10px]">
            {cert.issuer && (
              <div className="flex justify-between gap-2 text-foreground">
                <span className="text-muted">{labels.issuerLabel}</span>
                <span className="truncate font-medium">{cert.issuer}</span>
              </div>
            )}
            {(cert.issueDate || cert.credentialId) && (
              <div className="flex justify-between gap-2 text-foreground">
                <span className="text-muted">{labels.dateIdLabel}</span>
                <span className="truncate font-medium">
                  {[cert.issueDate, cert.credentialId].filter(Boolean).join(" · ")}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {cert.certificateImageSrc && (
        <div className="mt-4 border-t border-border-subtle pt-4">
          <button
            type="button"
            onClick={() => onOpenPreview(cert, cert.certificateImageSrc!)}
            className="group/img relative block aspect-[16/10] w-full overflow-hidden rounded-lg border border-border-accent bg-surface"
          >
            <Image
              src={cert.certificateImageSrc}
              alt={`${cert.title} certificate`}
              fill
              sizes="320px"
              className="object-contain p-1 transition-transform duration-300 group-hover/img:scale-105"
            />
            <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-[#102C26]/85 px-2.5 py-1 font-mono text-[10px] text-[#E9DFC9]">
              <ZoomIn className="h-3 w-3" />
              {labels.previewBadge}
            </span>
          </button>
        </div>
      )}
    </motion.article>
  );
}

export function CertificationsSection() {
  const { locale, t } = useLanguage();
  const labels = t.achievements;
  const professionalCerts = getLocalizedCertifications(locale, "professional");
  const aiTechCerts = getLocalizedCertifications(locale, "ai-tech");

  const [previewModal, setPreviewModal] = useState<{
    cert: PortfolioCertificationItem;
    src: string;
  } | null>(null);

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
      className="relative scroll-mt-24 overflow-x-clip border-b border-border-subtle bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-champagne-text">
            <Sparkles className="h-3.5 w-3.5 text-champagne" />
            {labels.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {labels.headingPrefix}{" "}
            <span className="text-champagne-text">{labels.headingHighlight}</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">{labels.subheading}</p>
        </motion.div>

        {/* 1. Professional Certifications */}
        <div className="mt-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-champagne-text">
                {labels.professionalEyebrow}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-foreground sm:text-3xl">
                {labels.professionalHeading}
              </h3>
            </div>
            <span className="rounded-md border border-border-subtle bg-card px-3 py-1 font-mono text-[11px] text-muted">
              {professionalCerts.length} {labels.credentialsCountLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {professionalCerts.map((cert) => (
              <CertificationBadgeCard
                key={cert.id}
                cert={cert}
                labels={labels}
                onOpenPreview={(c, src) => setPreviewModal({ cert: c, src })}
              />
            ))}
          </div>
        </div>

        {/* 2. AI & Technology Certifications */}
        <div className="mt-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-champagne-text">
                {labels.aiEyebrow}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-foreground sm:text-3xl">
                {labels.aiHeading}
              </h3>
            </div>
            <span className="rounded-md border border-border-subtle bg-card px-3 py-1 font-mono text-[11px] text-muted">
              {aiTechCerts.length} {labels.credentialsCountLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aiTechCerts.map((cert) => (
              <CertificationBadgeCard
                key={cert.id}
                cert={cert}
                labels={labels}
                onOpenPreview={(c, src) => setPreviewModal({ cert: c, src })}
              />
            ))}
          </div>
        </div>

        {/* 3. Academic Education */}
        <div className="mt-12">
          <div className="mb-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-champagne-text">
              {labels.educationEyebrow}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-foreground sm:text-3xl">
              {labels.educationHeading}
            </h3>
          </div>

          <div className="editorial-card relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl p-6 sm:flex-row sm:items-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-champagne via-accent to-champagne"
            />
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border-accent bg-surface text-accent">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h4 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                  {labels.educationDegree}
                </h4>
                <p className="mt-1 text-sm text-muted">{labels.educationUniversity}</p>
              </div>
            </div>
            <span className="w-fit rounded-md border border-border-accent bg-surface px-3 py-1 font-mono text-xs font-semibold text-champagne-text">
              {labels.educationYear}
            </span>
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#091814]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-preview-title"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6"
            >
              <button
                type="button"
                onClick={() => setPreviewModal(null)}
                aria-label={labels.modalCloseLabel}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-surface text-foreground hover:border-border-accent"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-[11px] uppercase tracking-widest text-champagne-text">
                {labels.modalEyebrow}
              </p>
              <h4
                id="certificate-preview-title"
                className="mt-1 font-display text-2xl font-bold text-foreground"
              >
                {previewModal.cert.title}
              </h4>

              <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-border-subtle bg-surface">
                <Image
                  src={previewModal.src}
                  alt={previewModal.cert.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 720px"
                  className="object-contain p-2"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
