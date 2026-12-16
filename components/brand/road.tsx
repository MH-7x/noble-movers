/* Small graphics that tie the site to the moving trade: the road with a
   moving truck, the dashed road marking used above headings, packing tape on
   photo corners and the shipping-label "move ticket". They hold no copy that
   is not already on the site. */
import { Clock, FileCheck2, Route, ShieldCheck, Truck } from "lucide-react";
import type { ReactNode } from "react";

import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Side view of the Noble truck: pink cargo box, charcoal cab. */
export function TruckGraphic({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 124 56"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect x="2" y="4" width="78" height="38" rx="5" fill="#d42b65" />
      <rect x="2" y="30" width="78" height="4" fill="#fff" opacity=".35" />
      <path d="M12 14h22M12 21h14" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".85" />
      <path d="M82 14h19l17 15v13H82z" fill="#2b2a2f" />
      <path d="M88 19h10l9 10H88z" fill="#fff" opacity=".9" />
      <circle cx="26" cy="44" r="9" fill="#2b2a2f" stroke="#fff" strokeWidth="3" />
      <circle cx="26" cy="44" r="2.5" fill="#fff" />
      <circle cx="98" cy="44" r="9" fill="#2b2a2f" stroke="#fff" strokeWidth="3" />
      <circle cx="98" cy="44" r="2.5" fill="#fff" />
    </svg>
  );
}

/**
 * A strip of road with a dashed lane marking and a truck driving across it.
 * Decorative only; sits at the bottom of every hero.
 */
export function RoadStrip({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative h-16 overflow-hidden bg-secondary", className)}
    >
      <TruckGraphic className="road-truck absolute bottom-[1.1rem] left-0 h-11 w-auto" />
      <div
        className="road-lane absolute inset-x-0 bottom-[0.55rem] h-[3px] opacity-70"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #fff 0 1.5rem, transparent 1.5rem 3rem)",
        }}
      />
    </div>
  );
}

/** Three road-marking dashes that sit above section headings. */
export function RoadDashes({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("mb-4 flex items-center gap-1.5", className)}
    >
      <i className="h-1 w-9 rounded-full bg-primary-hover" />
      <i className="h-1 w-5 rounded-full bg-primary-hover" />
      <i className="h-1 w-2 rounded-full bg-primary-hover" />
    </span>
  );
}

/** Two strips of packing tape across opposite corners of a photo. */
export function TapeCorners({
  children,
  bottom = true,
}: {
  children: ReactNode;
  /** Show the second strip (hide it when another photo overlaps that corner). */
  bottom?: boolean;
}) {
  return (
    <div className="relative">
      {children}
      <span
        aria-hidden="true"
        className="absolute -top-2 -left-3 h-7 w-20 -rotate-45 bg-primary-hover/85 shadow-sm"
      />
      {bottom && (
        <span
          aria-hidden="true"
          className="absolute -right-3 -bottom-2 h-7 w-20 -rotate-45 bg-primary-hover/85 shadow-sm"
        />
      )}
    </div>
  );
}

/** Availability badge that sits over the corner of a hero photo. */
export function PhotoBadge({ top = false }: { top?: boolean }) {
  return (
    <div className={cn("absolute left-4 z-10 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-lg", top ? "top-4" : "bottom-4")}>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-hover text-white">
        <Clock className="size-5" aria-hidden="true" />
      </span>
      <span className="font-heading text-sm leading-tight font-bold text-secondary">
        Open 24 hours, 7 days
        <span className="mt-0.5 block font-sans text-[0.8125rem] font-normal text-body">
          Call or WhatsApp any time
        </span>
      </span>
    </div>
  );
}

const ticketRows: { icon: typeof Truck; label: string; value: string }[] = [
  { icon: Route, label: "Where", value: "Dubai and all of the UAE" },
  { icon: FileCheck2, label: "Quote", value: "Fixed, all-inclusive, in writing" },
  { icon: Truck, label: "Survey", value: "Free, in person or by video" },
  { icon: ShieldCheck, label: "Cover", value: "Cargo and transit insured" },
  { icon: Clock, label: "Open", value: "24 hours, 7 days a week" },
];

/**
 * The "move ticket": a shipping label that lists the facts a customer wants
 * before booking. Every line repeats something the page already says.
 */
export function MoveTicket() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:ml-auto">
      <span
        aria-hidden="true"
        className="absolute -top-2 left-8 h-7 w-24 -rotate-3 bg-primary-hover/85 shadow-sm"
      />
      <div className="relative overflow-hidden rounded-2xl border-2 border-secondary bg-white shadow-[8px_8px_0_0_var(--color-primary-hover)]">
        <div className="flex items-center justify-between bg-secondary px-5 py-3 text-white">
          <span className="font-heading text-base font-bold">Move Ticket</span>
          <span className="rounded-md bg-primary-hover px-2 py-0.5 font-heading text-xs font-bold">
            From AED 550
          </span>
        </div>
        <dl className="divide-y-2 divide-dashed divide-secondary/20 px-5">
          {ticketRows.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3 py-3.5">
              <Icon
                className="size-5 shrink-0 text-primary-hover"
                aria-hidden="true"
              />
              <dt className="w-16 shrink-0 font-heading text-sm font-bold text-secondary">
                {label}
              </dt>
              <dd className="text-[0.9375rem] leading-snug text-body">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="border-t-2 border-dashed border-secondary/20 px-5 py-4">
          <div aria-hidden="true" className="barcode h-9 w-full" />
          <p className="mt-2 text-center font-heading text-sm font-bold tracking-widest text-secondary">
            {siteConfig.phoneDisplay}
          </p>
        </div>
      </div>
    </div>
  );
}
