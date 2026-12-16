import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * Site logo, always links to "/". Use variant="white" on dark backgrounds.
 * The image's alt text is the link's accessible name (and what search engines
 * read), so it is descriptive rather than empty.
 */
export function Logo({
  variant = "default",
  className,
  eager = false,
}: {
  variant?: "default" | "white";
  className?: string;
  /**
   * Above-the-fold usage (the header, on every page): load it first.
   *
   * Next.js 16 deprecated `priority` on next/image in favour of
   * `loading="eager"` + `fetchPriority="high"`, which is what this toggles.
   */
  eager?: boolean;
}) {
  // Intrinsic sizes of the two SVG files (1680x436 and 1599x416).
  const white = variant === "white";
  return (
    <Link href="/" className={cn("inline-block rounded-sm", className)}>
      <Image
        src={
          white
            ? "/images/noble-movers-and-packers-logo-white.svg"
            : "/images/noble-movers-and-packers-logo.svg"
        }
        alt="Noble Movers and Packers – home"
        width={white ? 1599 : 1680}
        height={white ? 416 : 436}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        sizes="(min-width: 1024px) 186px, 144px"
        className="h-auto w-full"
      />
    </Link>
  );
}
