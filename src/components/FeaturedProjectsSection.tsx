"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, BookOpen, Newspaper, ShoppingBag, Smartphone, Sparkles, X } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { FeaturedProject } from "@/types/portfolio";

function PhoneWireframeMockup({
  variant,
  title,
  badge,
}: {
  variant: FeaturedProject["mockupVariant"];
  title: string;
  badge: string;
}) {
  const variantIcon =
    variant === "commerce" ? (
      <Smartphone className="h-4 w-4 text-blue-500" />
    ) : variant === "marketplace" ? (
      <ShoppingBag className="h-4 w-4 text-cyan-500" />
    ) : variant === "news" ? (
      <Newspaper className="h-4 w-4 text-purple-500" />
    ) : (
      <BookOpen className="h-4 w-4 text-indigo-500" />
    );

  return (
    <div className="relative mx-auto w-full max-w-[230px] rounded-[1.75rem] border border-slate-900/15 dark:border-white/15 bg-white/90 dark:bg-[#050b1d]/95 p-3 shadow-xl transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.02]">
      {/* Phone Speaker Notch */}
      <div className="mx-auto mb-2.5 flex w-16 items-center justify-center gap-1 rounded-full bg-slate-200 dark:bg-slate-800 py-1">
        <span className="h-1 w-6 rounded-full bg-slate-400/70 dark:bg-slate-600" />
      </div>

      {/* Stylized Abstract Wireframe Screen */}
      <div className="space-y-2.5 rounded-2xl border border-dashed border-blue-500/25 bg-slate-50/90 dark:bg-[#091433]/90 p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {variantIcon}
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              {title}
            </span>
          </div>
          <span className="h-2 w-2 rounded-full bg-blue-500/70" />
        </div>

        {/* Variant-specific abstract UI skeleton */}
        {variant === "commerce" && (
          <div className="space-y-2">
            <div className="h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-2 flex flex-col justify-end">
              <div className="h-2 w-2/3 rounded bg-slate-400/40 dark:bg-white/25" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-12 rounded-lg bg-slate-200/80 dark:bg-white/5" />
              <div className="h-12 rounded-lg bg-slate-200/80 dark:bg-white/5" />
            </div>
          </div>
        )}

        {variant === "marketplace" && (
          <div className="space-y-2">
            <div className="h-6 rounded-lg bg-slate-200/90 dark:bg-white/10" />
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-14 rounded-lg bg-gradient-to-b from-blue-500/20 to-cyan-500/15" />
              <div className="h-14 rounded-lg bg-slate-200/80 dark:bg-white/5" />
              <div className="h-14 rounded-lg bg-slate-200/80 dark:bg-white/5" />
            </div>
            <div className="h-7 rounded-lg bg-blue-500/15" />
          </div>
        )}

        {variant === "news" && (
          <div className="space-y-2">
            <div className="flex gap-1.5">
              <span className="h-2 w-10 rounded-full bg-blue-500/50" />
              <span className="h-2 w-8 rounded-full bg-slate-300 dark:bg-white/15" />
              <span className="h-2 w-10 rounded-full bg-purple-500/50" />
            </div>
            <div className="h-14 rounded-xl bg-gradient-to-r from-purple-500/20 to-blue-500/20" />
            <div className="space-y-1.5">
              <div className="h-2.5 w-full rounded bg-slate-300/80 dark:bg-white/15" />
              <div className="h-2.5 w-4/5 rounded bg-slate-200 dark:bg-white/10" />
            </div>
          </div>
        )}

        {variant === "education" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-lg bg-indigo-500/15 px-2.5 py-2">
              <span className="h-2 w-16 rounded bg-indigo-400/50" />
              <span className="h-3 w-3 rounded-full bg-indigo-500/60" />
            </div>
            <div className="space-y-1.5">
              <div className="h-6 rounded-lg bg-slate-200/80 dark:bg-white/5" />
              <div className="h-6 rounded-lg bg-slate-200/80 dark:bg-white/5" />
              <div className="h-6 rounded-lg bg-slate-200/80 dark:bg-white/5" />
            </div>
          </div>
        )}

        <div className="pt-1 text-center font-mono text-[9px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
          {badge}
        </div>
      </div>
    </div>
  );
}

export function FeaturedProjectsSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".project-preview-card", {
          y: 30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" ref={sectionRef} className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
            <Sparkles className="h-3.5 w-3.5 text-purple-500" />
            {t.projects.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {t.projects.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.projects.subheading}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {t.projects.items.map((project) => (
            <motion.article
              key={project.id}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="project-preview-card group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-slate-900/10 dark:border-white/10 bg-white/85 dark:bg-[#0a132c]/85 p-6 sm:p-8 shadow-xl backdrop-blur-xl transition-colors duration-300 hover:border-blue-500/45"
            >
              {/* Mockup Stage */}
              <div
                className={`relative overflow-hidden rounded-2xl border border-slate-900/10 dark:border-white/10 bg-gradient-to-br ${project.gradient} px-5 pt-6 pb-5`}
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white/85 dark:bg-[#081026]/85 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                    {project.platformTag}
                  </span>
                  <span className="font-mono text-[10px] text-slate-600 dark:text-slate-300">
                    {project.category}
                  </span>
                </div>

                <PhoneWireframeMockup
                  variant={project.mockupVariant}
                  title={project.title}
                  badge={t.projects.mockupBadge}
                />
              </div>

              {/* Project Meta & Actions */}
              <div className="mt-6 flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.summary}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {project.placeholderNote}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-900/10 dark:border-white/10 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stackTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-900/10 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-700 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="group/btn inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0e225c] via-blue-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-600/20 transition-all duration-300 hover:shadow-lg hover:shadow-purple-600/30 hover:brightness-110"
                  >
                    <span>{t.projects.viewCaseStudy}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Placeholder Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border border-blue-500/30 bg-white dark:bg-[#081028] p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={t.projects.modalClose}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex rounded-full bg-blue-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-300">
                {selectedProject.platformTag} · {t.projects.modalTitleSuffix}
              </span>

              <h3
                id="case-study-modal-title"
                className="mt-4 font-display text-3xl font-bold text-slate-900 dark:text-white"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedProject.summary}
              </p>

              <div className="mt-5 rounded-2xl border border-dashed border-purple-500/35 bg-purple-500/5 p-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {t.projects.modalNotice}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md"
                >
                  {t.projects.modalClose}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
