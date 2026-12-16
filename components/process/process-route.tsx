import type { ReactNode } from "react";

import { RoadDashes } from "@/components/brand/road";
import { proseStyles } from "@/components/page/blocks";

/** Process section: numbered steps (each a <ProcessStep>), three per row on desktop. */
export function ProcessRoute({
  id = "process",
  heading,
  intro,
  cta,
  children,
}: {
  id?: string;
  heading: ReactNode;
  intro?: ReactNode;
  /** Closing call to action under the steps. */
  cta?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="px-4 py-14 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <header className="max-w-3xl">
          <RoadDashes />
          <h2
            id={`${id}-heading`}
            className="text-2xl sm:text-3xl lg:text-4xl"
          >
            {heading}
          </h2>
          {intro && (
            <div className={`mt-4 text-base sm:text-lg ${proseStyles}`}>
              {intro}
            </div>
          )}
        </header>

        <ol
          role="list"
          className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-14"
        >
          {children}
        </ol>

        {cta && (
          <div className="mt-12 rounded-card bg-neutral p-6 text-center text-lg sm:p-8 lg:mt-16">
            {cta}
          </div>
        )}
      </div>
    </section>
  );
}

export function ProcessStep({
  number,
  title,
  icon,
  children,
}: {
  number: number;
  /** Rendered as an <h3>. */
  title: ReactNode;
  /** A two-tone SVG from components/process/process-icons.tsx. */
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="route-step relative">
      <span
        aria-hidden="true"
        className="relative block size-[4.5rem] rounded-2xl bg-primary/15 p-3.5 text-secondary"
      >
        {icon}
        <b className="absolute -top-2 -right-2 grid size-7 place-items-center rounded-full bg-primary-hover font-heading text-sm font-bold text-white">
          {number}
        </b>
      </span>
      <h3 className="mt-5 text-lg sm:text-xl">{title}</h3>
      <div className={`mt-2 ${proseStyles}`}>{children}</div>
    </li>
  );
}
