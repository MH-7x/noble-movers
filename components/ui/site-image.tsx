import { existsSync } from "node:fs";
import path from "node:path";

import Image from "next/image";

import { cn } from "@/lib/utils";

/* Full class names so Tailwind can see them. */
const ratios = {
  "16/9": "aspect-video",
  "4/3": "aspect-4/3",
  "3/2": "aspect-3/2",
  "8/3": "aspect-8/3",
  "1/1": "aspect-square",
} as const;

/**
 * Pixel size of the files for each ratio (from noble/images-needed.md).
 * They are passed to next/image as width and height, so the browser knows the
 * shape before the file arrives; `sizes` then picks the right srcset entry.
 */
const intrinsic = {
  "16/9": { width: 1600, height: 900 },
  "4/3": { width: 1200, height: 900 },
  "3/2": { width: 1500, height: 1000 },
  "8/3": { width: 1600, height: 600 },
  "1/1": { width: 1080, height: 1080 },
} as const;

export type SiteImageRatio = keyof typeof ratios;

type SiteImageProps = {
  /** File name inside public/images, e.g. "local-movers-in-dubai-noble-movers-and-packers.webp". */
  file: string;
  /** Alt text from images-needed.md. */
  alt: string;
  /** Aspect ratio of the box. The placeholder and the real picture use the same one. */
  ratio: SiteImageRatio;
  /** Which width the picture is shown at, for next/image. */
  sizes: string;
  /** Above-the-fold picture (the hero): preloaded so it is fetched first. */
  eager?: boolean;
  className?: string;
};

/**
 * The one image component. If public/images/{file} exists it renders the
 * picture; if not, a placeholder box with the SAME aspect ratio that shows the
 * file name and the ratio, so layout never moves when the real file arrives.
 *
 * The check runs on the server while the page is built, so a file added to
 * public/images appears after the next build.
 */
export function SiteImage({
  file,
  alt,
  ratio,
  sizes,
  eager = false,
  className,
}: SiteImageProps) {
  const box = cn(
    "relative w-full overflow-hidden rounded-2xl",
    ratios[ratio],
    className,
  );
  const found = existsSync(path.join(process.cwd(), "public", "images", file));

  if (found) {
    return (
      <div className={box}>
        <Image
          src={`/images/${file}`}
          alt={alt}
          width={intrinsic[ratio].width}
          height={intrinsic[ratio].height}
          sizes={sizes}
          // preload puts the hero picture in the <head> and fetches it at high
          // priority. It cannot be combined with loading or fetchPriority.
          {...(eager ? { preload: true } : { loading: "lazy" as const })}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      data-image-placeholder={file}
      className={cn(
        box,
        "border-2 border-dashed border-secondary/30 bg-neutral text-secondary/70",
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 grid place-content-center gap-1 p-4 text-center"
      >
        <span className="font-heading text-sm font-bold break-all">{file}</span>
        <span className="text-sm">{ratio.replace("/", ":")}</span>
      </div>
    </div>
  );
}
