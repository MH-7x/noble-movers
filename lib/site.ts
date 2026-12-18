/**
 * Company details, from noble/00-root.md sections 1 and 2.
 * The ONE place the phone number, email and social URLs are written.
 */
export const siteConfig = {
  name: "Noble Movers and Packers",
  shortName: "Noble Movers",
  /** The single display format for the number (header, buttons, footer, forms). */
  phoneDisplay: "052 4848007",
  phone: "+971524848007",
  whatsapp: "+971524848007",
  whatsappMessage: "Hi Noble Movers, I need a moving quote.",
  email: "noblemoversandpackers@gmail.com",
  serviceArea: "Serving Dubai and all of the UAE",
  hours: "Open 24 hours, 7 days a week",
  copyrightYear: 2026,
  gtmId: "GTM-MP9DVM3W",
  /**
   * Public site URL, no trailing slash. Set SITE_URL in .env / the host.
   * Only metadataBase and the sitemap read it; the page JSON-LD and canonical
   * URLs are written out in full on each page.
   */
  url: process.env.SITE_URL,
  social: {
    facebook: "https://www.facebook.com/noblemoversandpackers",
    instagram: "https://www.instagram.com/noblemoversandpackers/",
    twitter: "https://x.com/noble_movers",
  },
} as const;

export function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function toWhatsAppHref(phone: string, message?: string): string {
  const digits = phone.replace(/\D/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}
