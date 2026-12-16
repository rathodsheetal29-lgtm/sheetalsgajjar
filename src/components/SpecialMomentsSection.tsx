"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Camera, Sparkles, X, ZoomIn } from "lucide-react";
import { getLocalizedSpecialMoments } from "@/data/locales/achievementsTranslations";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { SpecialMomentPhoto } from "@/types/portfolio";

export function SpecialMomentsSection() {
  const { locale, t } = useLanguage();
  const photos = getLocalizedSpecialMoments(locale);
  const [lightboxPhoto, setLightboxPhoto] = useState<SpecialMomentPhoto | null>(null);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxPhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxPhoto]);

  return (
    <section
      id="special-moments"
      className="relative scroll-mt-24 overflow-x-clip py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-champagne-text">
              <Camera className="h-3.5 w-3.5 text-champagne" />
              {t.moments.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {t.moments.headingPrefix}{" "}
              <span className="text-champagne-text">{t.moments.headingHighlight}</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{t.moments.subheading}</p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border-accent bg-surface px-4 py-1.5 font-mono text-xs text-champagne-text">
            <Award className="h-3.5 w-3.5 text-champagne" />
            {t.moments.galleryBadge}
          </span>
        </motion.div>

        {/* Three Editorial Photograph Frames */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, idx) => (
            <motion.article
              key={photo.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="editorial-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-4 sm:p-5 transition-colors hover:border-border-accent"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-champagne via-accent to-champagne opacity-80"
              />

              <button
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                aria-label={`${t.moments.viewPhotoAriaPrefix} ${photo.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border-subtle bg-[#0B1E19] focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <Image
                  src={photo.imageSrc}
                  alt={photo.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 94vw, (max-width: 1024px) 45vw, 380px"
                  className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-[#E9DFC9]/30 bg-[#102C26]/85 px-3 py-1 font-mono text-[11px] font-medium text-[#E9DFC9] transition-colors group-hover:bg-[#B9A477] group-hover:text-[#102C26]">
                  <ZoomIn className="h-3.5 w-3.5" />
                  <span>{t.moments.viewFullPhotoLabel}</span>
                </span>
              </button>

              <div className="mt-5 px-1 sm:px-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-border-accent bg-surface px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-champagne-text">
                    <Sparkles className="h-3 w-3 text-champagne" />
                    {photo.occasion}
                  </span>
                  <span className="font-mono text-[11px] text-muted">0{idx + 1}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem]">
                  {photo.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{photo.caption}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Full-Resolution Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#091814]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="moment-lightbox-title"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-card relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl p-4 sm:p-6"
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label={t.moments.closeLightboxLabel}
                className="sticky float-right top-0 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-surface text-foreground hover:border-border-accent"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="overflow-hidden rounded-xl bg-[#0B1E19]">
                <Image
                  src={lightboxPhoto.imageSrc}
                  alt={lightboxPhoto.alt}
                  width={lightboxPhoto.width}
                  height={lightboxPhoto.height}
                  sizes="95vw"
                  className="mx-auto h-auto max-h-[72vh] w-auto object-contain"
                />
              </div>

              <div className="mt-4 px-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-champagne-text">
                  {lightboxPhoto.occasion}
                </p>
                <h4
                  id="moment-lightbox-title"
                  className="mt-1 font-display text-2xl font-bold text-foreground"
                >
                  {lightboxPhoto.title}
                </h4>
                <p className="mt-1 text-sm text-muted">{lightboxPhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
