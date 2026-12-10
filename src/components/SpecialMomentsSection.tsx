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
      {/* Cinematic Dark Navy Atmospheric Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050d25]/45 to-transparent dark:via-[#060f2b]/75" />
        <div className="animate-float-slow absolute -left-20 top-24 h-80 w-80 rounded-full bg-purple-600/14 blur-3xl dark:bg-purple-600/22" />
        <div className="animate-float-reverse absolute -right-20 bottom-16 h-80 w-80 rounded-full bg-blue-600/14 blur-3xl dark:bg-cyan-500/18" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/10 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.2em] text-purple-700 dark:text-cyan-300">
              <Camera className="h-3.5 w-3.5 text-amber-500" />
              {t.moments.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {t.moments.headingPrefix}{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                {t.moments.headingHighlight}
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.moments.subheading}
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-900/10 dark:border-white/15 bg-white/80 dark:bg-white/5 px-4 py-1.5 font-mono text-xs text-slate-700 dark:text-slate-200">
            <Award className="h-3.5 w-3.5 text-amber-500" />
            {t.moments.galleryBadge}
          </span>
        </motion.div>

        {/* Two Large Responsive Gallery Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {photos.map((photo, idx) => (
            <motion.article
              key={photo.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-slate-900/10 dark:border-white/15 bg-white/90 dark:bg-[#07112c]/92 p-4 sm:p-6 shadow-2xl backdrop-blur-xl transition-colors hover:border-cyan-400/50"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 opacity-85"
              />

              {/* Exact Aspect-Ratio Unaltered Photo Frame */}
              <button
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                aria-label={`${t.moments.viewPhotoAriaPrefix} ${photo.title}`}
                className="relative w-full overflow-hidden rounded-2xl border border-slate-900/10 dark:border-white/10 bg-[#04091a] focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <Image
                  src={photo.imageSrc}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  sizes="(max-width: 1024px) 94vw, 590px"
                  className="h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/75 px-3 py-1 font-mono text-[11px] font-medium text-cyan-200 backdrop-blur-md transition group-hover:bg-blue-600/85 group-hover:text-white">
                  <ZoomIn className="h-3.5 w-3.5" />
                  <span>{t.moments.viewFullPhotoLabel}</span>
                </span>
              </button>

              {/* Editorial Caption */}
              <div className="mt-5 px-1 sm:px-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-700 dark:text-cyan-300">
                    <Sparkles className="h-3 w-3 text-purple-500 dark:text-purple-400" />
                    {photo.occasion}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[1.75rem]">
                  {photo.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {photo.caption}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Full-Resolution Photo Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="moment-lightbox-title"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-cyan-400/30 bg-[#060f26] p-4 sm:p-6 text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label={t.moments.closeLightboxLabel}
                className="sticky float-right top-0 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-slate-900/90 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="overflow-hidden rounded-2xl bg-black/50">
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
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                  {lightboxPhoto.occasion}
                </p>
                <h4
                  id="moment-lightbox-title"
                  className="mt-1 font-display text-2xl font-bold"
                >
                  {lightboxPhoto.title}
                </h4>
                <p className="mt-1 text-sm text-slate-300">{lightboxPhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
