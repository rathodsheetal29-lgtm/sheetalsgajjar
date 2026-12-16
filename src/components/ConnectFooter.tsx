"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { InstagramIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { useLanguage } from "@/components/providers/LanguageProvider";
import {
  buildContactMailtoUrl,
  CONTACT_PROFILE,
  INQUIRY_TYPE_OPTIONS,
  validateContactPayload,
  type ContactFormErrors,
  type ContactFormPayload,
} from "@/data/contactData";

interface SubmissionFeedback {
  status: "idle" | "delivered" | "mailto_fallback" | "error";
  message: string;
  mailtoUrl?: string;
}

export function ConnectFooter() {
  const { t } = useLanguage();
  const ct = t.connect;
  const [formState, setFormState] = useState<ContactFormPayload>({
    fullName: "",
    email: "",
    subject: "",
    inquiryType: INQUIRY_TYPE_OPTIONS[0],
    message: "",
  });
  const [fieldErrors, setFieldErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmissionFeedback>({
    status: "idle",
    message: "",
  });
  const [copiedSummary, setCopiedSummary] = useState(false);

  const handleFieldChange = (field: keyof ContactFormPayload, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (feedback.status !== "idle") {
      setFeedback({ status: "idle", message: "" });
    }
  };

  const localizeFieldErrors = (errors: ContactFormErrors): ContactFormErrors => {
    const localized: ContactFormErrors = {};
    if (errors.fullName) localized.fullName = ct.validationErrors.fullName;
    if (errors.email) localized.email = ct.validationErrors.email;
    if (errors.subject) localized.subject = ct.validationErrors.subject;
    if (errors.inquiryType) localized.inquiryType = ct.validationErrors.inquiryType;
    if (errors.message) localized.message = ct.validationErrors.message;
    return localized;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { isValid, fieldErrors: errors, cleaned } = validateContactPayload(formState);
    if (!isValid) {
      setFieldErrors(localizeFieldErrors(errors));
      setFeedback({
        status: "error",
        message: ct.validationSummaryError,
      });
      return;
    }

    setIsSubmitting(true);
    setFieldErrors({});
    setFeedback({ status: "idle", message: "" });

    const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim();
    const mailtoUrl = buildContactMailtoUrl(cleaned);

    if (!formspreeEndpoint) {
      setFeedback({
        status: "mailto_fallback",
        message: ct.mailtoFallbackMessage,
        mailtoUrl,
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: cleaned.fullName,
          email: cleaned.email,
          subject: `[${cleaned.inquiryType}] ${cleaned.subject}`,
          inquiryType: cleaned.inquiryType,
          message: cleaned.message,
        }),
      });

      if (response.ok) {
        setFeedback({
          status: "delivered",
          message:
            `${ct.deliveredSuccessPrefix} ${cleaned.fullName}${ct.deliveredSuccessMiddle} ${CONTACT_PROFILE.name}.`,
        });
        setFormState({
          fullName: "",
          email: "",
          subject: "",
          inquiryType: INQUIRY_TYPE_OPTIONS[0],
          message: "",
        });
      } else {
        setFeedback({
          status: "error",
          message: ct.submitErrorMessage,
          mailtoUrl,
        });
      }
    } catch {
      setFeedback({
        status: "error",
        message: ct.networkErrorMessage,
        mailtoUrl,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyDraft = async () => {
    const summaryText = `To: ${CONTACT_PROFILE.email}\nSubject: [${formState.inquiryType}] ${formState.subject}\nFrom: ${formState.fullName} (${formState.email})\n\n${formState.message}`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Clipboard API unavailable in some embedded contexts
    }
  };

  return (
    <footer
      id="contact"
      className="relative scroll-mt-24 overflow-x-clip border-t border-slate-900/10 dark:border-white/10 pt-20 pb-12"
    >
      {/* Subtle Ambient Navy, Cyan & Purple Backdrop Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float-slow absolute -left-24 top-24 h-80 w-80 rounded-full bg-blue-600/15 blur-3xl dark:bg-blue-600/22" />
        <div className="animate-float-reverse absolute -right-24 bottom-24 h-80 w-80 rounded-full bg-purple-600/15 blur-3xl dark:bg-purple-600/22" />
        <div className="absolute left-1/2 top-1/3 h-64 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/15" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.2em] text-blue-700 dark:border-cyan-400/25 dark:bg-cyan-500/10 dark:text-cyan-300">
            <Sparkles className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
            {t.connect.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {ct.headingPrefix}{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              {ct.headingHighlight}
            </span>
          </h2>
          <p className="mt-3 text-lg font-medium text-slate-600 dark:text-slate-300">
            {ct.subheading}
          </p>
        </motion.div>

        {/* Main Contact Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Left Column: Direct Details, Action Buttons & Availability */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            {/* Dark Navy Direct Contact & Quick Options Card */}
            <div className="relative overflow-hidden rounded-[2rem] border border-blue-400/25 bg-gradient-to-br from-[#07122e] via-[#0c1c49] to-[#23154e] p-6 sm:p-8 text-white shadow-2xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-cyan-400/20 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-12 -bottom-12 h-44 w-44 rounded-full bg-purple-500/25 blur-2xl"
              />

              <div className="relative z-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
                  {ct.directDetailsLabel}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  {CONTACT_PROFILE.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-blue-200/85">
                  {ct.roleSummary}
                </p>

                {/* Contact Info Rows */}
                <div className="mt-6 space-y-3.5 border-y border-white/15 py-5 text-sm">
                  <a
                    href={`mailto:${CONTACT_PROFILE.email}`}
                    className="group flex items-center gap-3 text-blue-50 transition hover:text-cyan-300"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cyan-300 group-hover:bg-cyan-400/20">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="truncate font-mono text-xs sm:text-sm">
                      {CONTACT_PROFILE.email}
                    </span>
                  </a>

                  <a
                    href={CONTACT_PROFILE.phoneHref}
                    className="group flex items-center gap-3 text-blue-50 transition hover:text-cyan-300"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cyan-300 group-hover:bg-cyan-400/20">
                      <Phone className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-xs sm:text-sm">
                      {CONTACT_PROFILE.phoneDisplay}
                    </span>
                  </a>

                  <div className="flex items-center gap-3 text-blue-50">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-purple-300">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <span className="text-xs sm:text-sm">{ct.locationDisplay}</span>
                  </div>
                </div>

                {/* 4 Direct Action Buttons: Email Me, WhatsApp Me, LinkedIn, Instagram */}
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <a
                    href={`mailto:${CONTACT_PROFILE.email}?subject=${encodeURIComponent(
                      "Portfolio Inquiry — Sheetal Gajjar"
                    )}`}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-3.5 py-3 text-xs font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    <span>{ct.emailCta}</span>
                  </a>

                  <a
                    href={CONTACT_PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-3.5 py-3 text-xs font-semibold text-white shadow-lg shadow-emerald-950/30 transition hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>{ct.whatsappCta}</span>
                  </a>

                  <a
                    href={CONTACT_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-cyan-300/60 hover:bg-white/15"
                  >
                    <LinkedInIcon className="h-4 w-4 shrink-0 text-sky-300" />
                    <span>{ct.linkedinLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
                  </a>

                  <a
                    href={CONTACT_PROFILE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-purple-300/60 hover:bg-white/15"
                  >
                    <InstagramIcon className="h-4 w-4 shrink-0 text-fuchsia-300" />
                    <span>{ct.instagramLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
                  </a>
                </div>
              </div>
            </div>

            {/* Availability Status Card */}
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-900/10 dark:border-white/15 bg-white/88 dark:bg-[#08122f]/90 p-6 sm:p-7 shadow-xl backdrop-blur-xl">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-500"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  {ct.availabilityHeadline}
                </span>
                <BriefcaseBusiness className="h-4 w-4 text-blue-600 dark:text-cyan-300" />
              </div>

              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {ct.availabilityItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-900/8 dark:border-white/10 bg-slate-50/90 dark:bg-[#060d23]/80 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="relative h-full overflow-hidden rounded-[2rem] border border-slate-900/10 dark:border-white/15 bg-white/90 dark:bg-[#08122f]/92 p-6 sm:p-9 shadow-2xl backdrop-blur-xl">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-600 dark:text-cyan-300">
                    {ct.formEyebrow}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                    {ct.formHeading}
                  </h3>
                </div>
                <span className="rounded-full border border-slate-900/10 dark:border-white/15 bg-slate-100/80 dark:bg-white/5 px-3 py-1 font-mono text-[10px] text-slate-600 dark:text-slate-300">
                  {ct.responseNote}
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
                    >
                      {ct.fullNameLabel} <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formState.fullName}
                      onChange={(e) => handleFieldChange("fullName", e.target.value)}
                      placeholder={ct.fullNamePlaceholder}
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      aria-describedby={fieldErrors.fullName ? "error-fullName" : undefined}
                      className={`mt-1.5 w-full rounded-xl border bg-slate-50/90 dark:bg-[#050b1f]/90 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition ${
                        fieldErrors.fullName
                          ? "border-rose-500 focus:ring-rose-500/30"
                          : "border-slate-900/15 dark:border-white/15 focus:border-cyan-400 focus:ring-cyan-400/25"
                      }`}
                    />
                    {fieldErrors.fullName && (
                      <p id="error-fullName" role="alert" className="mt-1.5 text-xs text-rose-500">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
                    >
                      {ct.emailLabel} <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      placeholder={ct.emailPlaceholder}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? "error-email" : undefined}
                      className={`mt-1.5 w-full rounded-xl border bg-slate-50/90 dark:bg-[#050b1f]/90 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition ${
                        fieldErrors.email
                          ? "border-rose-500 focus:ring-rose-500/30"
                          : "border-slate-900/15 dark:border-white/15 focus:border-cyan-400 focus:ring-cyan-400/25"
                      }`}
                    />
                    {fieldErrors.email && (
                      <p id="error-email" role="alert" className="mt-1.5 text-xs text-rose-500">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
                    >
                      {ct.subjectLabel} <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      value={formState.subject}
                      onChange={(e) => handleFieldChange("subject", e.target.value)}
                      placeholder={ct.subjectPlaceholder}
                      aria-invalid={Boolean(fieldErrors.subject)}
                      aria-describedby={fieldErrors.subject ? "error-subject" : undefined}
                      className={`mt-1.5 w-full rounded-xl border bg-slate-50/90 dark:bg-[#050b1f]/90 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition ${
                        fieldErrors.subject
                          ? "border-rose-500 focus:ring-rose-500/30"
                          : "border-slate-900/15 dark:border-white/15 focus:border-cyan-400 focus:ring-cyan-400/25"
                      }`}
                    />
                    {fieldErrors.subject && (
                      <p id="error-subject" role="alert" className="mt-1.5 text-xs text-rose-500">
                        {fieldErrors.subject}
                      </p>
                    )}
                  </div>

                  {/* Inquiry Type */}
                  <div>
                    <label
                      htmlFor="contact-inquiryType"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
                    >
                      {ct.inquiryTypeLabel} <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="contact-inquiryType"
                      name="inquiryType"
                      value={formState.inquiryType}
                      onChange={(e) => handleFieldChange("inquiryType", e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-900/15 dark:border-white/15 bg-slate-50/90 dark:bg-[#050b1f] px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/25 transition"
                    >
                      {INQUIRY_TYPE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {ct.inquiryTypeLabels[option] ?? option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
                  >
                    {ct.messageLabel} <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formState.message}
                    onChange={(e) => handleFieldChange("message", e.target.value)}
                    placeholder={ct.messagePlaceholder}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? "error-message" : undefined}
                    className={`mt-1.5 w-full resize-y rounded-xl border bg-slate-50/90 dark:bg-[#050b1f]/90 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition ${
                      fieldErrors.message
                        ? "border-rose-500 focus:ring-rose-500/30"
                        : "border-slate-900/15 dark:border-white/15 focus:border-cyan-400 focus:ring-cyan-400/25"
                    }`}
                  />
                  {fieldErrors.message && (
                    <p id="error-message" role="alert" className="mt-1.5 text-xs text-rose-500">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {/* Status / Error / Honest Mailto Fallback Feedback */}
                <AnimatePresence mode="wait">
                  {feedback.status === "delivered" && (
                    <motion.div
                      key="status-delivered"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="status"
                      className="flex items-start gap-3 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs sm:text-sm text-emerald-800 dark:text-emerald-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                      <p>{feedback.message}</p>
                    </motion.div>
                  )}

                  {feedback.status === "mailto_fallback" && (
                    <motion.div
                      key="status-mailto"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="status"
                      className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs sm:text-sm text-amber-900 dark:text-amber-100"
                    >
                      <div className="flex items-start gap-3">
                        <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-500 dark:text-amber-300" />
                        <div className="space-y-2.5">
                          <p className="font-semibold">
                            {ct.mailtoFallbackTitle}
                          </p>
                          <p className="text-xs leading-relaxed opacity-90">
                            {feedback.message}
                          </p>
                          <div className="flex flex-wrap gap-2.5 pt-1">
                            {feedback.mailtoUrl && (
                              <a
                                href={feedback.mailtoUrl}
                                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-md transition hover:brightness-110"
                              >
                                <Mail className="h-3.5 w-3.5" />
                                <span>{ct.openEmailDraftPrefix} ({CONTACT_PROFILE.email})</span>
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={handleCopyDraft}
                              className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/15 dark:border-white/20 bg-white/80 dark:bg-white/10 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-white transition hover:border-cyan-400"
                            >
                              {copiedSummary ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                                  <span>{ct.copiedLabel}</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  <span>{ct.copyDraftLabel}</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {feedback.status === "error" && (
                    <motion.div
                      key="status-error"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="alert"
                      className="flex flex-col gap-2 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs sm:text-sm text-rose-800 dark:text-rose-200"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                        <p>{feedback.message}</p>
                      </div>
                      {feedback.mailtoUrl && (
                        <a
                          href={feedback.mailtoUrl}
                          className="ml-8 inline-flex w-fit items-center gap-1.5 font-mono text-xs font-semibold underline"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          {ct.directSendErrorPrefix} {CONTACT_PROFILE.email}
                        </a>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0e225c] via-blue-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition duration-300 hover:shadow-xl hover:shadow-purple-600/30 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{ct.sendingLabel}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>{ct.sendLabel}</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Bottom Footer Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-900/10 dark:border-white/10 pt-6 text-xs text-slate-600 dark:text-slate-400 sm:flex-row">
          <p>{t.connect.copyright}</p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {t.nav.items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="transition hover:text-blue-600 dark:hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#home"
              className="inline-flex items-center gap-1 font-medium text-blue-600 dark:text-cyan-300 hover:underline"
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
