"use client";

import { ArrowUp, Mail, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { MagneticLink } from "@/components/MagneticButton";

export function ConnectFooter() {
  const { t } = useLanguage();

  return (
    <footer id="contact" className="relative scroll-mt-24 border-t border-slate-900/10 dark:border-white/10 pt-20 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-blue-500/25 bg-gradient-to-br from-[#0b1840] via-[#132663] to-[#3b1d73] p-8 sm:p-12 text-white shadow-2xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-purple-500/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -bottom-16 h-64 w-64 rounded-full bg-blue-500/25 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-blue-200">
                <Sparkles className="h-3.5 w-3.5 text-purple-300" />
                {t.connect.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                {t.connect.heading}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-blue-100/85">
                {t.connect.subheading}
              </p>
            </div>

            <MagneticLink
              href="mailto:connect@sheetalgajjar.com"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0b1840] shadow-lg transition hover:bg-blue-50"
            >
              <Mail className="h-4 w-4 text-blue-600" />
              <span>{t.connect.emailCta}</span>
            </MagneticLink>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-900/10 dark:border-white/10 pt-6 text-xs text-slate-600 dark:text-slate-400 sm:flex-row">
          <p>{t.connect.copyright}</p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {t.nav.items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="transition hover:text-blue-600 dark:hover:text-blue-300"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#home"
              className="inline-flex items-center gap-1 font-medium text-blue-600 dark:text-blue-300 hover:underline"
            >
              <span>{t.connect.topLink}</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
