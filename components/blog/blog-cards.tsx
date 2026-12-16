import { ArrowRight, CalendarDays, UserRound } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

/** White post cards on a white band: photo with a category tag, date and author, title, excerpt, link. */
export function BlogSection({
  id,
  heading,
  intro,
  action,
  children,
}: {
  id: string;
  heading: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="px-4 py-14 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <header className="flex flex-col gap-6 border-b-2 border-neutral pb-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:pb-10">
          <div className="max-w-3xl">
            <h2 id={`${id}-heading`} className="text-2xl sm:text-3xl lg:text-4xl">
              {heading}
            </h2>
            {intro && (
              <div className="mt-4 space-y-3 text-base leading-relaxed sm:text-lg">{intro}</div>
            )}
          </div>
          {action}
        </header>
        <ul
          role="list"
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:gap-6 xl:grid-cols-3"
        >
          {children}
        </ul>
      </div>
    </section>
  );
}

export function BlogCard({
  image,
  category,
  date,
  dateTime,
  author,
  title,
  href,
  linkLabel,
  children,
}: {
  image: ReactNode;
  category: string;
  date: string;
  /** ISO date, e.g. 2026-11-14. */
  dateTime: string;
  author: string;
  title: string;
  href: string;
  linkLabel: string;
  /** The excerpt. */
  children: ReactNode;
}) {
  return (
    <li className="relative flex flex-col rounded-card bg-white p-3 shadow-[0_10px_30px_-20px_rgb(0_0_0/0.35)] ring-1 ring-secondary/5">
      <div className="relative overflow-hidden rounded-xl">
        {image}
        <span className="absolute top-3 left-3 rounded-full bg-primary-hover px-3 py-1 text-sm font-semibold text-white">
          {category}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
        <ul role="list" className="mb-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-body">
          <li className="flex items-center gap-2">
            <CalendarDays aria-hidden="true" className="size-4 text-primary-hover" />
            <span className="sr-only">Published on </span>
            <time dateTime={dateTime}>{date}</time>
          </li>
          <li className="flex items-center gap-2">
            <UserRound aria-hidden="true" className="size-4 text-primary-hover" />
            <span className="sr-only">Published by </span>
            {author}
          </li>
        </ul>
        <h3 className="text-lg leading-snug sm:text-xl">{title}</h3>
        <div className="mt-3 text-[0.9375rem] leading-relaxed">{children}</div>
        <div className="mt-auto border-t border-neutral pt-4">
          <Link
            href={href}
            className="link inline-flex items-center gap-2 after:absolute after:inset-0"
          >
            {linkLabel}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </li>
  );
}
