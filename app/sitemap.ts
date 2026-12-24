import { existsSync } from "node:fs";
import path from "node:path";

import type { MetadataRoute } from "next";

import { abs } from "@/lib/schema";

type Entry = MetadataRoute.Sitemap[number];

/**
 * One row per page, each with its OWN `lastMod` and main `image`.
 *
 * `lastMod` is a plain hardcoded date (YYYY-MM-DD) per page: update the one
 * line for the page you changed when you change it. /thank-you is left out on
 * purpose (it is noindex).
 *
 * An image is listed only if its file exists in public/images, so the sitemap
 * never points Google at a missing picture.
 */
const PAGES: {
  path: string;
  image: string;
  lastMod: string;
  changeFrequency: Entry["changeFrequency"];
  priority: number;
}[] = [
  {
    path: "/",
    image: "/images/noble-movers-and-packers-in-dubai-truck.webp",
    lastMod: "2026-12-24",
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    path: "/about-us",
    image: "/images/about-noble-movers-and-packers-team.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/local-movers-in-dubai",
    image: "/images/local-movers-in-dubai-noble-movers-and-packers.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/house-movers-in-dubai",
    image: "/images/house-movers-in-dubai-noble-movers-and-packers.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/villa-movers-in-dubai",
    image: "/images/villa-movers-in-dubai-noble-movers-and-packers.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/apartment-movers-in-dubai",
    image: "/images/apartment-movers-in-dubai-noble-movers-and-packers.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/furniture-movers-in-dubai",
    image: "/images/furniture-movers-in-dubai-noble-movers-and-packers.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/office-movers-in-dubai",
    image: "/images/office-movers-in-dubai-noble-movers-and-packers.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/affordable-movers-in-dubai",
    image:
      "/images/early-morning-apartment-loading-noble-movers-and-packers.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/movers-in-sharjah",
    image: "/images/movers-in-sharjah-noble-movers-and-packers.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/movers-in-ajman",
    image: "/images/movers-in-ajman-noble-movers-and-packers.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/movers-and-packers-in-abu-dhabi",
    image:
      "/images/movers-and-packers-in-abu-dhabi-noble-movers-and-packers.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/movers-in-ras-al-khaimah",
    image: "/images/movers-in-ras-al-khaimah-noble-movers-and-packers.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/movers-in-al-ain",
    image: "/images/movers-in-al-ain-noble-movers-and-packers.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/movers-in-fujairah",
    image: "/images/movers-in-fujairah-noble-movers-and-packers.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/movers-in-umm-al-quwain",
    image:
      "/images/noble-crew-with-covered-truck-noble-movers-and-packers.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/blog",
    image: "/images/movers-in-dubai-noble-movers-and-packers.webp",
    lastMod: "2026-12-18",
    changeFrequency: "weekly",
    priority: 0.6,
  },
  {
    path: "/blog/dubai-moving-checklist",
    image: "/images/movers-in-dubai-noble-movers-and-packers.webp",
    lastMod: "2026-12-18",
    changeFrequency: "yearly",
    priority: 0.5,
  },
  {
    path: "/blog/building-noc-and-moving-permit-guide",
    image: "/images/noble-movers-and-packers-in-dubai-truck.webp",
    lastMod: "2026-12-08",
    changeFrequency: "yearly",
    priority: 0.5,
  },
  {
    path: "/blog/how-to-prepare-for-an-apartment-move",
    image: "/images/apartment-movers-in-dubai-noble-movers-and-packers.webp",
    lastMod: "2026-12-08",
    changeFrequency: "yearly",
    priority: 0.5,
  },
  {
    path: "/faqs",
    image: "/images/noble-movers-and-packers-in-dubai-truck.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/contact-us",
    image: "/images/noble-movers-and-packers-in-dubai-truck.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/privacy-policy",
    image: "/images/noble-movers-and-packers-in-dubai-truck.webp",
    lastMod: "2026-12-18",
    changeFrequency: "yearly",
    priority: 0.2,
  },
  {
    path: "/terms-and-conditions",
    image: "/images/noble-movers-and-packers-in-dubai-truck.webp",
    lastMod: "2026-12-18",
    changeFrequency: "yearly",
    priority: 0.2,
  },
  {
    path: "/areas-we-serve",
    image: "/images/areas-we-serve-dubai-noble-movers-and-packers.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/movers-and-packers-in-dubai-marina",
    image: "/images/movers-and-packers-in-dubai-marina-tower-move.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-business-bay",
    image: "/images/professional-movers-in-business-bay.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-jvc",
    image: "/images/why-jvc-is-dubais-moving-hub.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-mirdif",
    image: "/images/mirdif-villa-move-explained.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-dubai-hills-estate",
    image: "/images/dubai-hills-service-coverage-and-moving-crew.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-downtown-dubai",
    image: "/images/downtown-dubai-moving-made-different.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-arabian-ranches",
    image: "/images/moving-day-in-arabian-ranches.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-al-barsha",
    image: "/images/al-barsha-movers-under-dubai-skies.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-jumeirah",
    image: "/images/dubai-villa-move-with-burj-al-arab-backdrop.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-deira",
    image: "/images/deira-moving-city-creek-and-clock.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-al-quoz",
    image: "/images/movers-and-packers-in-al-quoz-warehouse-move.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-damac-hills-2",
    image: "/images/movers-and-packers-in-damac-hills-2-townhouse-move.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-villanova",
    image: "/images/movers-in-villanova-dubailand-townhouse.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-tilal-al-ghaf",
    image: "/images/movers-and-packers-in-tilal-al-ghaf-new-villa.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-arjan",
    image: "/images/movers-in-arjan-dubailand-apartment-tower.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-al-furjan",
    image: "/images/movers-in-al-furjan-villa-move.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-majan",
    image: "/images/movers-and-packers-in-majan-dubailand.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-dubai-production-city",
    image: "/images/movers-in-dubai-production-city-impz.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-dubailand",
    image: "/images/movers-and-packers-in-dubailand-communities.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-dubai-silicon-oasis",
    image: "/images/movers-in-dubai-silicon-oasis-dso.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/villa-movers-in-jumeirah-1-2-3",
    image: "/images/villa-movers-in-jumeirah-1-2-3.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-la-mer",
    image: "/images/movers-in-la-mer-j1-beach.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-al-sufouh",
    image: "/images/movers-and-packers-in-al-sufouh.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-al-barari",
    image: "/images/movers-and-packers-in-al-barari.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-palm-jumeirah",
    image: "/images/movers-and-packers-in-palm-jumeirah.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-nad-al-sheba",
    image: "/images/movers-in-nad-al-sheba-family-villa.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-nad-al-hamar",
    image: "/images/movers-in-nad-al-hamar-villa.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-al-warqa",
    image: "/images/movers-in-al-warqa-house-shifting.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-jumeirah-park",
    image: "/images/movers-in-jumeirah-park-villa.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-jumeirah-golf-estates",
    image: "/images/movers-in-jumeirah-golf-estates-villa.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-dubai-sports-city",
    image: "/images/movers-in-dubai-sports-city-tower.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-motor-city",
    image: "/images/movers-in-motor-city-uptown.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-remraam",
    image: "/images/movers-in-remraam-apartment.webp",
    lastMod: "2026-12-18",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-jlt",
    image: "/images/movers-and-packers-in-jlt-tower-move.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/movers-and-packers-in-al-nahda",
    image: "/images/movers-and-packers-in-al-nahda-dubai.webp",
    lastMod: "2026-12-24",
    changeFrequency: "monthly",
    priority: 0.7,
  },
];

const imageExists = (file: string) =>
  existsSync(path.join(process.cwd(), "public", file));

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(
    ({ path: pagePath, image, lastMod, changeFrequency, priority }) => ({
      url: abs(pagePath === "/" ? "/" : pagePath),
      lastModified: lastMod,
      changeFrequency,
      priority,
      ...(imageExists(image) ? { images: [abs(image)] } : {}),
    }),
  );
}
