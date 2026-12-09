export const CONTACT_PROFILE = {
  name: "Sheetal Gajjar",
  role: "Mobile Project Manager · Technical & Creative Leadership",
  email: "rathodsheetal29@gmail.com",
  phoneDisplay: "+91 9909789956",
  phoneHref: "tel:+919909789956",
  whatsappNumber: "919909789956",
  whatsappUrl:
    "https://wa.me/919909789956?text=Hi%20Sheetal%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.",
  location: "Ahmedabad, India",
  linkedinUrl: "https://www.linkedin.com/in/sheetal-rathod-4181a76a/",
  instagramUrl: "https://www.instagram.com/sheetal1229",
} as const;

export const AVAILABILITY_STATUS = {
  headline: "Open to All Opportunities",
  items: [
    "Full-time opportunities",
    "Project collaborations",
    "Mobile technology consulting",
    "Creative partnerships",
  ],
} as const;

export const INQUIRY_TYPE_OPTIONS = [
  "Job Opportunity",
  "Mobile App Development",
  "Project Collaboration",
  "Business Inquiry",
  "Creative Collaboration",
  "Other",
] as const;

export type InquiryTypeOption = (typeof INQUIRY_TYPE_OPTIONS)[number];

export interface ContactFormPayload {
  fullName: string;
  email: string;
  subject: string;
  inquiryType: InquiryTypeOption | string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormPayload, string>>;

const CONTACT_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactPayload(body: Partial<ContactFormPayload>) {
  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const inquiryType = typeof body.inquiryType === "string" ? body.inquiryType.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors: ContactFormErrors = {};
  if (fullName.length < 2) {
    fieldErrors.fullName = "Please enter your full name (at least 2 characters).";
  }
  if (!CONTACT_EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Please enter a valid email address (e.g. name@company.com).";
  }
  if (subject.length < 3) {
    fieldErrors.subject = "Please enter a brief subject (at least 3 characters).";
  }
  if (!inquiryType) {
    fieldErrors.inquiryType = "Please choose an inquiry type.";
  }
  if (message.length < 10) {
    fieldErrors.message = "Please include at least 10 characters describing your inquiry.";
  }

  return {
    isValid: Object.keys(fieldErrors).length === 0,
    fieldErrors,
    cleaned: { fullName, email, subject, inquiryType, message },
  };
}

export function buildContactMailtoUrl(payload: ContactFormPayload): string {
  const formattedSubject = `[${payload.inquiryType}] ${payload.subject}`;
  const formattedBody = [
    `Hello ${CONTACT_PROFILE.name},`,
    "",
    payload.message.trim(),
    "",
    "---",
    `Name: ${payload.fullName.trim()}`,
    `Email: ${payload.email.trim()}`,
    `Inquiry Type: ${payload.inquiryType}`,
  ].join("\n");

  return `mailto:${CONTACT_PROFILE.email}?subject=${encodeURIComponent(
    formattedSubject
  )}&body=${encodeURIComponent(formattedBody)}`;
}
