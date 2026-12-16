import { BadgeCheck } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

/** First letters of up to the first two words of a name, e.g. "Myles Pereira" -> "MP". */
function initials(name: string): string {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
  return letters || "?";
}

/** One Google review: initials avatar, name, date, stars, "Verified Google review". */
export function ReviewCard({
  name,
  date,
  stars,
  children,
}: {
  name: string;
  /** Already formatted for display, e.g. "31 May 2025". */
  date: string;
  stars: 1 | 2 | 3 | 4 | 5;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/3">
    <figure className="relative h-full max-w-96 rounded-3xl bg-white p-6 shadow-sm">
      <div className="mb-3 flex items-start justify-between">
        <div className="flex gap-3">
          {/* A plain initials avatar, not a stock photo of a real, named reviewer. */}
          <div
            aria-hidden="true"
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-heading text-sm font-bold text-secondary"
          >
            {initials(name)}
          </div>

          <div className="flex flex-col justify-center">
            <p className="font-heading text-base leading-tight font-bold text-secondary">
              {name}
            </p>
            <span className="mt-0.5 text-sm text-body">{date}</span>
          </div>
        </div>

        <div className="relative size-5 shrink-0">
          <Image
            src="/google-icon.svg"
            alt=""
            fill
            sizes="20px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mb-3 flex items-center gap-1.5">
        <div className="flex space-x-px text-[#fbbc04]">
          <span className="sr-only">Rated {stars} out of 5</span>
          {Array.from({ length: stars }).map((_, i) => (
            <svg
              key={i}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="size-[18px]"
            >
              <path
                fillRule="evenodd"
                d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                clipRule="evenodd"
              />
            </svg>
          ))}
        </div>
        <BadgeCheck
          aria-hidden="true"
          fill="#1a73e8"
          className="text-white"
          size={20}
        />
        <span className="text-sm text-body">Verified Google review</span>
      </div>

      <blockquote className="text-[0.9375rem] text-secondary">
        {children}
      </blockquote>
    </figure>
    </div>
  );
}
