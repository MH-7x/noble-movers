import { siteConfig } from "./site";

export const SITE_URL = (
  siteConfig.url || "https://noblemoversandpackersdubai.ae"
).replace(/\/+$/, "");

export const BUSINESS = {
  name: siteConfig.name,
  telephone: siteConfig.phone,
  phoneDisplay: siteConfig.phoneDisplay,
  email: siteConfig.email,
  phoneHref: `tel:${siteConfig.phone}`,
  emailHref: `mailto:${siteConfig.email}`,
} as const;
