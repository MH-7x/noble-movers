import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { FloatingActions } from "@/components/layout/floating-actions";
import { JsonLd } from "@/components/ui/json-ld";
import { SITE_URL } from "@/lib/constants";
import { rootSchema } from "@/lib/root-schema";
import { siteConfig } from "@/lib/site";
import "./globals.css";

/**
 * Brand fonts, served from this site (no external font requests).
 * One "Mont" family: Mont Bold is 700 (H3 to H6, buttons, bold text) and
 * Mont Heavy is 900 (H1 and H2). Myanmar Text is the 400 body face.
 *
 * The overrides below fix how each font sits in its line box. Myanmar Text
 * has a very tall ascent and descent, which pushes its letters about 0.15em
 * above the centre of the line; the override pulls them back to the centre.
 * Mont Heavy ships with a 0.378em line gap, which is dropped.
 */
const mont = localFont({
  src: [
    { path: "./fonts/Mont-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/MontDemo-Heavy.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-mont",
  display: "swap",
  adjustFontFallback: "Arial",
  declarations: [{ prop: "line-gap-override", value: "0%" }],
});

const myanmar = localFont({
  src: [{ path: "./fonts/MyanmarText.woff2", weight: "400", style: "normal" }],
  variable: "--font-myanmar",
  display: "swap",
  adjustFontFallback: "Arial",
  declarations: [
    { prop: "ascent-override", value: "85%" },
    { prop: "descent-override", value: "35%" },
    { prop: "line-gap-override", value: "0%" },
  ],
});

/**
 * Icons: app/favicon.ico is picked up by Next on its own. The PNG sizes live in
 * public/icons (favicon-32x32, apple-touch-icon, android-chrome-*; the last two
 * are listed in app/manifest.ts).
 */
const icons: NonNullable<Metadata["icons"]> = {
  icon: [
    { url: "/favicon.ico", sizes: "any" },
    { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
  ],
  apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#EE3972",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Pages write their own absolute titles, so no template is applied here.
  title: { default: siteConfig.name, template: "%s" },
  applicationName: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  icons,
  twitter: { card: "summary_large_image", site: "@noble_movers" },
  other: { "article:publisher": siteConfig.social.facebook },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-AE"
      dir="ltr"
      className={`${mont.variable} ${myanmar.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <JsonLd id="root-schema" data={rootSchema} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-full focus:bg-secondary focus:px-5 focus:py-3 focus:font-heading focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>

        {children}
        <FloatingActions />
      </body>
    </html>
  );
}
