import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { FloatingActions } from "@/components/layout/floating-actions";
import { JsonLd } from "@/components/ui/json-ld";
import { SITE_URL } from "@/lib/constants";
import { rootSchema } from "@/lib/root-schema";
import { siteConfig } from "@/lib/site";
import "./globals.css";
import { GoogleTagManager } from "@next/third-parties/google";

const trackingEnabled = process.env.NODE_ENV === "production";

const mont = localFont({
  src: [
    { path: "./fonts/Montserrat-Bold.woff2", weight: "700", style: "normal" },
    {
      path: "./fonts/Montserrat-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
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
      {trackingEnabled && <GoogleTagManager gtmId={siteConfig.gtmId} />}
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
