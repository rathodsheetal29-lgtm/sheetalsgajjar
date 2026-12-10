"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Globe, Moon, Sun, ChevronDown } from "lucide-react";
import { LOCALE_OPTIONS } from "@/data/translations";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useTheme } from "@/components/providers/ThemeProvider";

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
          ? "bg-white/80 dark:bg-[#040816]/80 backdrop-blur-xl border-b border-slate-900/10 dark:border-blue-400/15 shadow-lg shadow-navy-950/5 dark:shadow-blue-950/30"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0c1b4d] via-blue-600 to-purple-600 text-sm font-bold tracking-wider text-white shadow-md shadow-blue-600/25 transition-transform duration-300 group-hover:scale-105">
            SG
            <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/25" />
          </span>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white transition-colors">
              Sheetal Gajjar
            </span>
            <span className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
              {t.nav.brandSubtitle}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden xl:flex items-center gap-1 rounded-full border border-slate-900/10 dark:border-white/10 bg-white/60 dark:bg-[#0a132c]/60 px-2 py-1.5 backdrop-blur-md">
          {t.nav.items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm shadow-blue-600/30"
                      : "text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="hidden lg:flex items-center gap-2">
          {/* Segmented Language Switcher (EN · हिन्दी · ગુજરાતી) */}
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="flex items-center gap-0.5 rounded-full border border-slate-900/10 dark:border-white/15 bg-white/80 dark:bg-[#0b1533]/85 p-1 backdrop-blur-md"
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
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all duration-200 ${
                    isSelected
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm shadow-blue-600/30"
                      : "text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-white"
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
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-900/10 dark:border-white/15 bg-white/75 dark:bg-[#0b1533]/80 text-slate-800 dark:text-slate-200 backdrop-blur-md transition hover:border-purple-500/50 hover:text-blue-600 dark:hover:text-blue-400"
          >
            {theme === "dark" ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-indigo-700" />}
          </button>

          {/* Let's Connect CTA */}
          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#0f235c] via-blue-600 to-purple-600 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-blue-600/25 transition-all duration-300 hover:shadow-lg hover:shadow-purple-600/30 hover:brightness-110"
          >
            <span>{t.nav.connectCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Tablet/Mobile Quick Controls + Animated Hamburger */}
        <div className="flex xl:hidden items-center gap-2">
          {/* Compact Language Dropdown for < lg */}
          <div ref={langDropdownRef} className="relative flex lg:hidden">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-label={`${t.nav.languageLabel} (${currentLocaleOption.label})`}
              aria-expanded={langOpen}
              className="flex items-center gap-1 rounded-full border border-slate-900/10 dark:border-white/15 bg-white/80 dark:bg-[#0b1533]/85 px-2.5 py-1.5 text-[11px] font-semibold text-slate-800 dark:text-slate-200 backdrop-blur-md"
            >
              <Globe className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              <span>{currentLocaleOption.label}</span>
              <ChevronDown
                className={`h-3 w-3 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
              />
            </button>

            {langOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-2 w-36 overflow-hidden rounded-2xl border border-slate-900/10 dark:border-white/15 bg-white/95 dark:bg-[#081026]/95 p-1.5 shadow-xl backdrop-blur-xl"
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
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition ${
                      locale === option.code
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                    }`}
                  >
                    <span>{option.label}</span>
                    <span className="font-mono text-[10px] opacity-75">{option.shortLabel}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.nav.themeToLight : t.nav.themeToDark}
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 dark:border-white/15 bg-white/75 dark:bg-[#0b1533]/80 text-slate-800 dark:text-slate-200"
          >
            {theme === "dark" ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-indigo-700" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={mobileOpen}
            className="relative flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-slate-900/10 dark:border-white/15 bg-white/75 dark:bg-[#0b1533]/80 backdrop-blur-md transition hover:border-blue-500/40"
          >
            <span
              className={`h-0.5 w-5 rounded-full bg-slate-900 dark:bg-white transition-all duration-300 ${
                mobileOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-slate-900 dark:bg-white transition-all duration-300 ${
                mobileOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-slate-900 dark:bg-white transition-all duration-300 ${
                mobileOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Animated Mobile Drawer */}
      <div
        className={`xl:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen ? "max-h-[calc(100vh-4.5rem)] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="border-t border-slate-900/10 dark:border-white/10 bg-white dark:bg-[#050a1c] px-5 py-6 shadow-2xl">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {t.nav.items.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <li
                  key={item.id}
                  style={{ transitionDelay: mobileOpen ? `${idx * 35}ms` : "0ms" }}
                  className={`transition-all duration-300 ${
                    mobileOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                  }`}
                >
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md shadow-blue-600/20"
                        : "bg-slate-100/80 dark:bg-white/5 text-slate-800 dark:text-slate-200 hover:bg-blue-500/10"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[10px] opacity-60">0{idx + 1}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 dark:border-white/10 pt-5">
            <div className="flex items-center gap-1.5">
              {LOCALE_OPTIONS.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => setLocale(option.code)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    locale === option.code
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                      : "border border-slate-900/10 dark:border-white/15 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-600/25"
            >
              <span>{t.nav.connectCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
