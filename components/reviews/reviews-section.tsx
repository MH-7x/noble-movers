import { Info, Star } from "lucide-react";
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
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          <div className="flex items-center gap-2">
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
          <div className="group relative inline-flex">
            <button
              type="button"
              aria-describedby="trustindex-tooltip"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] bg-[#146c43] px-2.5 py-1 text-[13px] leading-none font-bold text-white shadow-xs transition-colors hover:bg-[#115c39] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#146c43]"
            >
              <span>Verified by Trustindex</span>
              <Info aria-hidden="true" size={15} strokeWidth={2.25} className="shrink-0" />
            </button>

            <div
              id="trustindex-tooltip"
              role="tooltip"
              className="pointer-events-none invisible absolute bottom-full left-1/2 z-30 w-72 max-w-[calc(100vw-2rem)] -translate-x-1/2 translate-y-1.5 pb-2.5 opacity-0 transition-all duration-200 ease-in group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none sm:right-0 sm:left-auto sm:w-80 sm:translate-x-0"
            >
              <div className="relative rounded-lg border border-secondary/80 bg-white p-3.5 text-left text-[13.5px] leading-snug text-secondary shadow-lg">
                <p>
                  Trustindex verified that these reviews were published on{" "}
                  <span className="underline underline-offset-2">
                    Noble Movers and Packers
                  </span>
                  &apos;s Google Business Profile.
                </p>
                <a
                  href="https://www.trustindex.io/"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="mt-1 inline-block underline underline-offset-2 transition-colors hover:text-primary-hover"
                >
                  Learn more
                </a>
                <svg
                  aria-hidden="true"
                  width="18"
                  height="11"
                  viewBox="0 0 18 11"
                  fill="none"
                  className="pointer-events-none absolute -bottom-[10px] left-1/2 -translate-x-1/2 sm:right-3 sm:left-auto sm:translate-x-0"
                >
                  <path d="M1 0L16 10V0H1Z" fill="white" />
                  <path
                    d="M1 0.5L16 10V0"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className="text-secondary/80"
                  />
                </svg>
              </div>
            </div>
          </div>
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
