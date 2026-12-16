"use client";

import { useEffect, useRef, useState, type ComponentType, type SVGProps } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Cpu,
  FolderKanban,
  Globe,
  Home,
  Mail,
  Moon,
  Palette,
  Route,
  Sun,
  UserRound,
} from "lucide-react";
import { LOCALE_OPTIONS } from "@/data/translations";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useTheme } from "@/components/providers/ThemeProvider";

const NAV_ITEM_ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  home: Home,
  about: UserRound,
  career: Route,
  skills: Cpu,
  projects: FolderKanban,
  "creative-lab": Palette,
  contact: Mail,
};

export function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const langDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 120) {
        setActiveId("home");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = t.nav.items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [t.nav.items]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const currentLocaleOption = LOCALE_OPTIONS.find((opt) => opt.code === locale) ?? LOCALE_OPTIONS[0];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#21594B]/35 bg-[var(--nav-bg)] shadow-[0_8px_28px_-14px_rgba(7,26,21,0.45)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-6 xl:gap-2.5 2xl:gap-3 2xl:px-8"
      >
        {/* Brand Identity */}
        <a
          href="#home"
          onClick={() => {
            setActiveId("home");
            setMobileOpen(false);
          }}
          className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#2C7462]/70 bg-[#0B241E] font-display text-base font-bold tracking-wider text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
            SG
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-full bg-teal-400 ring-2 ring-[#0B241E]"
            />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-[15px] font-bold tracking-tight text-foreground">
              Sheetal Gajjar
            </span>
            <span className="mt-1 hidden sm:block font-mono text-[9.5px] uppercase tracking-[0.18em] text-champagne-text">
              {t.nav.brandSubtitle}
            </span>
          </div>
        </a>

        {/* Primary Deep Emerald Desktop Navigation Surface */}
        <ul className="hidden xl:flex items-center gap-0.5 2xl:gap-1 rounded-2xl border border-[#215A4B]/75 bg-[#0B241E] px-1.5 py-1 shadow-[0_10px_28px_-14px_rgba(6,24,19,0.75)] ring-1 ring-inset ring-teal-300/10">
          {t.nav.items.map((item) => {
            const isActive = activeId === item.id;
            const Icon = NAV_ITEM_ICONS[item.id] ?? Home;

            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setActiveId(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2 2xl:px-2.5 py-1.5 text-xs tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-1 focus-visible:ring-offset-[#0B241E] ${
                    isActive
                      ? "bg-gradient-to-r from-[#13745B] via-[#108669] to-[#0D9488] font-semibold text-white shadow-[0_0_18px_-3px_rgba(20,184,166,0.65)] ring-1 ring-teal-300/45"
                      : "font-medium text-white/88 hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  <Icon
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 shrink-0 transition-colors duration-200 ${
                      isActive
                        ? "text-teal-100"
                        : "text-teal-300/85 group-hover:text-teal-200"
                    }`}
                  />
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Right Controls (Deep Emerald Surfaces for Consistent Contrast) */}
        <div className="hidden lg:flex shrink-0 items-center gap-2">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="flex items-center gap-0.5 rounded-xl border border-[#215A4B]/75 bg-[#0B241E] p-1 shadow-sm"
          >
            {LOCALE_OPTIONS.map((option) => {
              const isSelected = locale === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => setLocale(option.code)}
                  aria-pressed={isSelected}
                  title={option.fullName}
                  className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 ${
                    isSelected
                      ? "bg-gradient-to-r from-[#13745B] to-[#0D9488] text-white shadow-[0_0_12px_-3px_rgba(20,184,166,0.55)]"
                      : "text-white/80 hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.nav.themeToLight : t.nav.themeToDark}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#215A4B]/75 bg-[#0B241E] text-white transition-all duration-200 hover:border-teal-300/50 hover:bg-[#11352C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-teal-200" />
            ) : (
              <Moon className="h-4 w-4 text-teal-300" />
            )}
          </button>

          {/* Primary Let's Connect CTA */}
          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-teal-300/35 bg-gradient-to-r from-[#13745B] via-[#108669] to-[#0D9488] px-3 2xl:px-3.5 py-2 text-xs font-semibold text-white shadow-[0_6px_18px_-6px_rgba(13,148,136,0.65)] transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            <span>{t.nav.connectCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-teal-100 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Tablet & Mobile Controls */}
        <div className="flex xl:hidden items-center gap-2">
          {/* Compact Language Dropdown for < lg */}
          <div ref={langDropdownRef} className="relative flex lg:hidden">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-label={`${t.nav.languageLabel} (${currentLocaleOption.label})`}
              aria-expanded={langOpen}
              className="flex items-center gap-1.5 rounded-xl border border-[#215A4B]/75 bg-[#0B241E] px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:border-teal-300/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
            >
              <Globe className="h-3.5 w-3.5 text-teal-300" />
              <span>{currentLocaleOption.label}</span>
              <ChevronDown
                className={`h-3 w-3 text-teal-200 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
              />
            </button>

            {langOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-2 w-36 overflow-hidden rounded-xl border border-[#215A4B] bg-[#0B241E] p-1.5 shadow-xl"
              >
                {LOCALE_OPTIONS.map((option) => (
                  <button
                    key={option.code}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setLocale(option.code);
                      setLangOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                      locale === option.code
                        ? "bg-gradient-to-r from-[#13745B] to-[#0D9488] text-white"
                        : "text-white/85 hover:bg-white/[0.08] hover:text-white"
                    }`}
                  >
                    <span>{option.label}</span>
                    <span className="font-mono text-[10px] text-teal-200/80">
                      {option.shortLabel}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.nav.themeToLight : t.nav.themeToDark}
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-xl border border-[#215A4B]/75 bg-[#0B241E] text-white transition-colors hover:border-teal-300/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-teal-200" />
            ) : (
              <Moon className="h-4 w-4 text-teal-300" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={mobileOpen}
            className="relative flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-xl border border-[#215A4B]/75 bg-[#0B241E] transition-colors hover:border-teal-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            <span
              className={`h-0.5 w-4.5 rounded-full bg-white transition-all duration-300 ${
                mobileOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-4.5 rounded-full bg-teal-300 transition-all duration-300 ${
                mobileOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-4.5 rounded-full bg-white transition-all duration-300 ${
                mobileOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Responsive Deep Emerald Mobile / Tablet Drawer */}
      <div
        className={`xl:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-[calc(100vh-4rem)] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="border-t border-[#215A4B]/75 bg-[#0B241E] px-5 py-6 text-white shadow-2xl">
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {t.nav.items.map((item, idx) => {
              const isActive = activeId === item.id;
              const Icon = NAV_ITEM_ICONS[item.id] ?? Home;

              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id);
                      setMobileOpen(false);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-[#13745B] via-[#108669] to-[#0D9488] font-semibold text-white shadow-[0_0_16px_-4px_rgba(20,184,166,0.6)] ring-1 ring-teal-300/40"
                        : "bg-white/[0.05] font-medium text-white/90 hover:bg-white/[0.1] hover:text-white"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon
                        aria-hidden="true"
                        className={`h-4 w-4 ${isActive ? "text-teal-100" : "text-teal-300"}`}
                      />
                      <span>{item.label}</span>
                    </span>
                    <span className="font-mono text-[10px] text-teal-200/75">0{idx + 1}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <div className="flex items-center gap-1.5">
              {LOCALE_OPTIONS.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => setLocale(option.code)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    locale === option.code
                      ? "bg-gradient-to-r from-[#13745B] to-[#0D9488] text-white"
                      : "border border-white/15 text-white/80 hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <a
              href="#contact"
              onClick={() => {
                setActiveId("contact");
                setMobileOpen(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-teal-300/35 bg-gradient-to-r from-[#13745B] to-[#0D9488] px-5 py-2.5 text-xs font-semibold text-white shadow-md"
            >
              <span>{t.nav.connectCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-teal-100" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
