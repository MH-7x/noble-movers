import { Star } from "lucide-react";
import type { ReactNode } from "react";

import { ReviewCards } from "@/components/reviews/review-cards";

/**
 * "Customer Reviews and Track Record". The intro sentence differs a little on
 * each page, so it is passed in as children.
 */
export function ReviewsSection({
  heading,
  rating = "4.9/5 based on 700+ reviews",
  children,
}: {
  /** The page's own heading. Default: "Customer Reviews and Track Record". */
  heading?: string;
  rating?: string;
  children?: ReactNode;
}) {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="mx-auto mt-16 w-full max-w-7xl overflow-x-clip px-4 pb-24 md:px-0"
    >
      <div className="flex flex-col items-center justify-center text-center">
        <h2
          id="reviews-heading"
          className="text-3xl wrap-break-word whitespace-normal md:text-4xl"
        >
          {heading ?? (
            <>
              Customer Reviews and <span className="text-primary">Track Record</span>
            </>
          )}
        </h2>
        {children && <div className="mx-auto mt-5 max-w-3xl">{children}</div>}
        <div className="mt-4 flex items-center justify-center gap-2">
          <div className="flex gap-x-1">
            <Star aria-hidden="true" size={18} className="fill-[#fbbc04] text-[#fbbc04]" />
            <Star aria-hidden="true" size={18} className="fill-[#fbbc04] text-[#fbbc04]" />
            <Star aria-hidden="true" size={18} className="fill-[#fbbc04] text-[#fbbc04]" />
            <Star aria-hidden="true" size={18} className="fill-[#fbbc04] text-[#fbbc04]" />
            <Star aria-hidden="true" size={18} className="fill-[#fbbc04] text-[#fbbc04]" />
          </div>
          <span className="font-heading font-bold text-secondary">
            {rating}
          </span>
        </div>
      </div>

      {/* Pure-CSS autoplay slider: styles live in app/globals.css (.reviews-*).
          The cards are rendered twice so the loop is seamless; the second copy
          is hidden from assistive tech. Pauses on hover/focus. */}
      <div
        className="reviews-viewport mx-auto mt-10 w-full max-w-5xl overflow-hidden select-none"
        role="region"
        aria-roledescription="carousel"
        aria-label="Customer reviews"
      >
        <div className="reviews-track -ml-4 flex">
          <ReviewTrack />
          <ReviewTrack hidden />
        </div>
      </div>
    </section>
  );
}

/** `contents` keeps all 22 cards as direct flex items of the track (see globals.css). */
function ReviewTrack({ hidden }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="contents">
      <ReviewCards />
    </div>
  );
}
