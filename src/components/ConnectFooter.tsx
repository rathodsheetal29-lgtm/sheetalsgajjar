"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  FileDown,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { InstagramIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { CONTACT_PROFILE } from "@/data/contactData";
import { SITE_ASSETS } from "@/data/siteConfig";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function ConnectFooter() {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const connectOptions = [
    {
      id: "email",
      title: t.connect.emailTitle,
      detail: CONTACT_PROFILE.email,
      href: `mailto:${CONTACT_PROFILE.email}`,
      external: false,
      icon: Mail,
    },
    {
      id: "linkedin",
      title: t.connect.linkedinTitle,
      detail: "linkedin.com/in/sheetal-rathod-4181a76a",
      href: CONTACT_PROFILE.linkedinUrl,
      external: true,
      icon: LinkedInIcon,
    },
    {
      id: "instagram",
      title: t.connect.instagramTitle,
      detail: "@sheetal1229",
      href: CONTACT_PROFILE.instagramUrl,
      external: true,
      icon: InstagramIcon,
    },
  ] as const;

  const revealMotion = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-border-accent/40 bg-surface pt-24 pb-12 text-foreground"
    >
      {/* Top Champagne Hairline Accent */}
      <div aria-hidden="true" className="champagne-rule pointer-events-none absolute inset-x-0 top-0" />

      {/* Subtle Emerald & Champagne Radial Glint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(185, 164, 119, 0.14), transparent 68%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        {/* Minimal Personal Invitation Header */}
        <motion.div {...revealMotion} className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border-accent bg-card px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-champagne-text uppercase">
            <Sparkles className="h-3.5 w-3.5 text-champagne" />
            <span>{t.connect.eyebrow}</span>
          </span>

          <h2 className="mt-6 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.6rem]">
            {t.connect.headingPrefix}{" "}
            <span className="text-champagne-text">{t.connect.headingHighlight}</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {t.connect.subheading}
          </p>
        </motion.div>

        {/* Three Minimal Interactive Contact Links */}
        <motion.div
          {...(shouldReduceMotion
            ? {}
            : {
                initial: { opacity: 0, y: 14 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, amount: 0.2 },
                transition: {
                  duration: 0.5,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1] as const,
                },
              })}
          className="mx-auto mt-14 grid max-w-lg grid-cols-1 gap-4 sm:gap-5 lg:max-w-none lg:grid-cols-3"
        >
          {connectOptions.map((option) => {
            const Icon = option.icon;
            return (
              <a
                key={option.id}
                href={option.href}
                target={option.external ? "_blank" : undefined}
                rel={option.external ? "noopener noreferrer" : undefined}
                className="editorial-card group relative flex items-center justify-between gap-3 rounded-2xl px-5 py-5 transition-transform duration-300 ease-out hover:-translate-y-1 hover:border-border-accent"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-accent bg-accent text-accent-ink transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className="min-w-0">
                    <span className="block text-[15px] font-semibold tracking-tight text-foreground group-hover:text-champagne-text">
                      {option.title}
                    </span>
                    <span className="mt-0.5 block break-words text-xs text-muted">
                      {option.detail}
                    </span>
                  </div>
                </div>

                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-champagne-text transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            );
          })}
        </motion.div>

        {/* Quiet Location & Quick WhatsApp Note */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-champagne" aria-hidden="true" />
            <span>{t.connect.locationDisplay}</span>
          </span>

          <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-champagne sm:inline-block" />

          <a
            href={CONTACT_PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-champagne-text hover:underline"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.connect.whatsappCta}</span>
          </a>

          {SITE_ASSETS.resumePdfSrc && (
            <>
              <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-champagne sm:inline-block" />
              <a
                href={SITE_ASSETS.resumePdfSrc}
                download="Sheetal-Gajjar-Resume.pdf"
                className="inline-flex items-center gap-1.5 font-medium text-champagne-text hover:underline"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.connect.resumeLabel}</span>
              </a>
            </>
          )}
        </div>

        {/* Preserved Bottom Footer Bar & Working Social Links */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-border-subtle pt-7 text-xs text-muted sm:flex-row">
          <p>{t.connect.copyright}</p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {t.nav.items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="hover:text-champagne-text"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${CONTACT_PROFILE.email}`}
              aria-label={t.connect.emailCta}
              className="rounded-lg p-1.5 text-muted hover:bg-card hover:text-champagne-text"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
            <a
              href={CONTACT_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.connect.linkedinLabel}
              className="rounded-lg p-1.5 text-muted hover:bg-card hover:text-champagne-text"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={CONTACT_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.connect.instagramLabel}
              className="rounded-lg p-1.5 text-muted hover:bg-card hover:text-champagne-text"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={CONTACT_PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.connect.whatsappCta}
              className="rounded-lg p-1.5 text-muted hover:bg-card hover:text-champagne-text"
            >
              <MessageCircle className="h-3.5 w-3.5" />
            </a>

            <span aria-hidden="true" className="h-3.5 w-px bg-border-subtle" />

            <a
              href="#home"
              className="inline-flex items-center gap-1 font-medium text-champagne-text hover:underline"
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
