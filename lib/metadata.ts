import type { Metadata } from "next";

import { siteConfig } from "./site";

type Args = {
  /** Full <title>. Written out on each page, exactly as in its markdown file. */
  title: string;
  description: string;
  /** Canonical URL (absolute), also used as og:url. */
  canonical: string;
  /** Absolute URL of the og:image. */
  image: string;
  imageAlt: string;
  /** "website" on the home page, "article" everywhere else (noble/00-root.md section 3). */
  type?: "website" | "article";
};

/**
 * The shared shape of every page's metadata. A page's `openGraph` replaces the
 * layout's (it is not merged), so everything is written out here once.
 * Robots, theme colour, icons and twitter:site come from app/layout.tsx.
 */
export function buildMetadata({
  title,
  description,
  canonical,
  image,
  imageAlt,
  type = "article",
}: Args): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      locale: "en_AE",
      type,
      siteName: siteConfig.name,
      title,
      description,
      url: canonical,
      images: [{ url: image, alt: imageAlt, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@noble_movers",
      title,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
  };
}
