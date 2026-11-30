// Central place for verified company details.
// Fill these in with the company's real information before launch.
export const siteConfig = {
  name: "Acticos Infotech LLP",
  tagline: "Technology that connects, creates and accelerates growth.",
  email: "",
  phone: "",
  address: "",
  linkedin: "",
  instagram: "",
  x: "",
  youtube: ""
};

export const contactDetails = {
  email: siteConfig.email || "[Add verified business email]",
  phone: siteConfig.phone || "[Add verified phone number]",
  address: siteConfig.address || "[Add registered business address]"
};

export const hasEmail = Boolean(siteConfig.email);

export function mailtoLink(subject, body) {
  if (!siteConfig.email) return "";
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const formSetupMessage =
  "Form submissions are not connected yet. Add the company's verified business email in src/siteConfig.js to enable email delivery.";
