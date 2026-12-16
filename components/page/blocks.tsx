/* Layout pieces shared by every content page. They hold no copy: each page
   writes its own text and passes it in as children. */
import { Check, Info, type LucideIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

import {
  MoveTicket,
  PhotoBadge,
  RoadDashes,
  RoadStrip,
  TapeCorners,
} from "@/components/brand/road";
import { Button } from "@/components/ui/button";
import { siteConfig, toTelHref } from "@/lib/site";
import heroBackground from "@/public/movers-and-packers-background.svg";
import { cn } from "@/lib/utils";

export const h2Styles = "text-2xl sm:text-3xl lg:text-4xl";
export const h3Styles = "text-lg sm:text-xl";

const tones = {
  white: "",
  neutral: "bg-neutral",
  dark: "hazard-top bg-secondary text-white/80 [&_strong]:text-white [&_a.link]:text-white",
};
type Tone = keyof typeof tones;

/** Typography for running copy: paragraph spacing, lists, tables in a scroll box. */
export const proseStyles =
  "space-y-4 leading-relaxed " +
  "[&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 " +
  "[&_li]:pl-1 [&_li]:marker:text-primary";

/* ------------------------------------------------------------------------
   Hero
   --------------------------------------------------------------------- */

/** Hero: H1, copy and buttons on one side, the photo on the other. */
export function Hero({
  title,
  media,
  media2,
  actions,
  banner = false,
  aside,
  children,
}: {
  /** The H1 content (put the pink key phrase in a <span className="text-primary">). */
  title: ReactNode;
  /** A <SiteImage>. Without it the hero is text only. */
  media?: ReactNode;
  /** A second, smaller <SiteImage> that overlaps the corner of the first. */
  media2?: ReactNode;
  actions?: ReactNode;
  /** Wide banner image below the copy instead of beside it (8:3 images). */
  banner?: boolean;
  /** Something other than a photo for the right column (the quote form). */
  aside?: ReactNode;
  children: ReactNode;
}) {
  const sideBySide = (!!media && !banner) || !!aside;
  return (
    <section aria-labelledby="hero-heading">
      <div className="px-4 py-12 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-7xl md:px-10">
        <div
          className={cn(
            "grid grid-cols-1 items-center gap-10 lg:gap-16",
            sideBySide && "lg:grid-cols-2",
          )}
        >
          <div className={cn(!sideBySide && "max-w-4xl")}>
            <h1
              id="hero-heading"
              className="mb-8 text-3xl sm:text-4xl lg:text-5xl"
            >
              {title}
            </h1>
            <div className="space-y-4 text-base leading-relaxed sm:text-lg">
              {children}
            </div>
            {actions && (
              <div className="mt-8 flex flex-wrap gap-3">
                {actions}
              </div>
            )}
          </div>

          {aside && <div className="min-w-0">{aside}</div>}
          {sideBySide && !aside && (
            <div className={cn("relative px-3 py-6", !!media2 && "pb-14")}>
              <TapeCorners bottom={!media2}>
                <div className="relative">
                  {media}
                  <PhotoBadge top={!!media2} />
                  {media2 && (
                    <div className="absolute -right-2 -bottom-10 w-[46%] overflow-hidden rounded-2xl border-4 border-white shadow-xl">
                      {media2}
                    </div>
                  )}
                </div>
              </TapeCorners>
            </div>
          )}
        </div>
        {banner && media && <div className="mt-10">{media}</div>}
      </div>
      </div>
      <RoadStrip />
    </section>
  );
}

/** Home hero: copy and buttons on the left, the "move ticket" on the right. */
export function HeroCentered({
  title,
  actions,
  children,
}: {
  title: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <Image
        src={heroBackground}
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover opacity-15"
      />
      <div className="px-4 py-12 sm:px-6 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <h1 id="hero-heading" className="text-3xl sm:text-5xl">
              {title}
            </h1>
            <div className="mt-6 max-w-2xl space-y-4 text-base sm:text-lg">
              {children}
            </div>
            {actions && (
              <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
            )}
          </div>
          <MoveTicket />
        </div>
      </div>
      <RoadStrip />
    </section>
  );
}

/** The quote form card in a hero: a shipping-ticket style panel. */
export function HeroForm({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div id="quote" className="relative mx-auto w-full max-w-xl scroll-mt-28 lg:mx-0 lg:ml-auto">
      <span
        aria-hidden="true"
        className="absolute -top-3 right-10 h-7 w-24 rotate-3 bg-primary-hover/85 shadow-sm"
      />
      <div className="overflow-hidden rounded-2xl border-2 border-secondary bg-white shadow-[8px_8px_0_0_var(--color-primary-hover)]">
        <p className="bg-secondary px-5 py-3 font-heading text-lg font-bold text-white sm:px-8">
          {title}
        </p>
        <div className="p-5 sm:p-8">{children}</div>
      </div>
    </div>
  );
}

/** The short list of facts under a hero's copy (two columns on wider screens). */
export function HeroFacts({ children }: { children: ReactNode }) {
  return (
    <ul role="list" className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
      {children}
    </ul>
  );
}

export function HeroFact({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-center gap-3 rounded-xl bg-neutral px-4 py-3 text-base leading-snug text-secondary">
      <Check
        aria-hidden="true"
        className="size-6 shrink-0 rounded-full bg-primary-hover p-1 text-white"
      />
      <span>{children}</span>
    </li>
  );
}

/** The two hero buttons: the WhatsApp quote button and the call button. */
export function HeroButtons({
  quoteLabel,
  callLabel,
}: {
  quoteLabel: string;
  callLabel: string;
}) {
  return (
    <>
      <Button action="whatsapp" size="md">
        {quoteLabel}
      </Button>
      <Button
        action="call"
        size="md"
        variant="dark"
      >
        {callLabel}
      </Button>
    </>
  );
}

/* ------------------------------------------------------------------------
   Sections
   --------------------------------------------------------------------- */

type SectionProps = {
  id: string;
  heading: ReactNode;
  /** Copy under the heading. */
  intro?: ReactNode;
  tone?: Tone;
  children?: ReactNode;
};

/** Full-width section: heading and intro on top, content underneath. */
export function Band({
  id,
  heading,
  intro,
  tone = "white",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("px-4 py-14 sm:px-6 lg:py-24", tones[tone])}
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <header className="max-w-3xl">
          <RoadDashes />
          <h2
            id={`${id}-heading`}
            className={cn(h2Styles, tone === "dark" && "text-white")}
          >
            {heading}
          </h2>
          {intro && (
            <div
              className={cn(
                "mt-5 text-base sm:text-lg",
                proseStyles,
                tone === "dark" && "[&_a]:text-white",
              )}
            >
              {intro}
            </div>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}

/** Two columns: the heading column stays pinned left, details scroll right. */
export function SplitRow({
  id,
  heading,
  intro,
  aside,
  tone = "white",
  children,
}: SectionProps & {
  /** Image or button shown under the intro. */
  aside?: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("px-4 py-14 sm:px-6 lg:py-24", tones[tone])}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:px-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <header className="lg:sticky lg:top-28 lg:self-start">
          <RoadDashes />
          <h2
            id={`${id}-heading`}
            className={cn(h2Styles, tone === "dark" && "text-white")}
          >
            {heading}
          </h2>
          {intro && (
            <div className={cn("mt-5 text-base", proseStyles)}>{intro}</div>
          )}
          {aside && <div className="mt-8">{aside}</div>}
        </header>
        <div className="space-y-8">{children}</div>
      </div>
    </section>
  );
}

/** Running copy in a column: paragraphs, lists, tables. */
export function Prose({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn(proseStyles, className)}>{children}</div>;
}

/* ------------------------------------------------------------------------
   Cards and lists
   --------------------------------------------------------------------- */

/** A grid of cards. `cols` is the number of columns from the large breakpoint. */
export function CardGrid({
  cols = 3,
  children,
}: {
  cols?: 2 | 3;
  children: ReactNode;
}) {
  return (
    <ul
      role="list"
      className={cn(
        "mt-10 grid grid-cols-1 gap-4 lg:gap-6",
        cols === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3",
      )}
    >
      {children}
    </ul>
  );
}

/** Round pink chip with an icon,. */
export function IconChip({
  icon: Icon,
  className,
}: {
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full bg-primary-hover text-white",
        className,
      )}
    >
      <Icon className="size-5" />
    </span>
  );
}

type CardTone = "white" | "neutral" | "dark";
const cardTones: Record<CardTone, string> = {
  white: "bg-white",
  neutral: "bg-neutral",
  dark: "border border-white/10 bg-white/5 text-white/75 [&_strong]:text-white [&_a.link]:text-white",
};

/** A card with an optional image or icon above its heading. */
export function Card({
  heading,
  media,
  icon,
  tone = "white",
  children,
}: {
  heading: ReactNode;
  media?: ReactNode;
  icon?: LucideIcon;
  /** The card's own background: "white" on a neutral section, "neutral" on white. */
  tone?: CardTone;
  children: ReactNode;
}) {
  return (
    <li
      className={cn(
        "rounded-card p-6",
        cardTones[tone],
        icon && !media && tone !== "dark" && "carton",
      )}
    >
      {media && <div className="mb-6">{media}</div>}
      {icon && <IconChip icon={icon} className="mb-5" />}
      <h3 className={cn(h3Styles, tone === "dark" && "text-white")}>
        {heading}
      </h3>
      <div className={cn("mt-2 text-[0.9375rem] sm:text-base", proseStyles)}>
        {children}
      </div>
    </li>
  );
}

/** A card with the icon beside the text (used for stacks of details). */
export function IconRow({
  heading,
  icon,
  tone = "neutral",
  children,
}: {
  heading?: ReactNode;
  icon?: LucideIcon;
  tone?: CardTone | "outline";
  children: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <li
      className={cn(
        "flex gap-4 rounded-card p-5 sm:gap-5 sm:p-6",
        tone === "outline"
          ? "border border-secondary/15 bg-white"
          : cardTones[tone],
      )}
    >
      {icon && <IconChip icon={icon} />}
      <div className="min-w-0">
        {heading && (
          <h3 className={cn(h3Styles, dark && "text-white")}>{heading}</h3>
        )}
        <div className={cn(!!heading && "mt-2", proseStyles)}>{children}</div>
      </div>
    </li>
  );
}

/** A numbered list whose items are <NumberedItem>s. */
export function NumberedList({ children }: { children: ReactNode }) {
  return (
    <ol role="list" className="divide-y divide-secondary/15">
      {children}
    </ol>
  );
}

export function NumberedItem({
  number,
  heading,
  children,
}: {
  number: number;
  heading: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="flex gap-4 py-6 first:pt-0 last:pb-0 sm:gap-6">
      <span
        aria-hidden="true"
        className="grid size-11 shrink-0 place-items-center rounded-full bg-primary-hover font-heading text-lg font-bold text-white"
      >
        {number}
      </span>
      <div>
        <h3 className={h3Styles}>{heading}</h3>
        <div className={cn("mt-2", proseStyles)}>{children}</div>
      </div>
    </li>
  );
}

/** A sub-section as a plain card. `dark` is for dark sections. */
export function AccentBlock({
  heading,
  dark = false,
  children,
}: {
  heading: ReactNode;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-card p-6",
        dark ? "border border-white/10 bg-white/5" : "bg-neutral",
      )}
    >
      <h3 className={cn(h3Styles, dark && "text-white")}>{heading}</h3>
      <div className={cn("mt-2", proseStyles)}>{children}</div>
    </div>
  );
}

/** One line of a checklist: a bold label and its text. */
export function CheckItem({
  label,
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <li className="flex gap-3 leading-relaxed">
      <Check
        aria-hidden="true"
        className="mt-0.5 size-6 shrink-0 rounded-full bg-primary p-1 text-white"
      />
      <span>
        {label && <strong className="text-secondary">{label} </strong>}
        {children}
      </span>
    </li>
  );
}

/** The `Note:` callout. */
export function Callout({ children }: { children: ReactNode }) {
  return (
    <aside className="flex gap-4 rounded-card bg-neutral p-5 leading-relaxed text-secondary sm:p-6 [&_a]:link"><IconChip icon={Info} className="mt-0.5 size-9 [&>svg]:size-4" /><div className="min-w-0 space-y-3">
      {children}
    </div></aside>
  );
}

/** Pink call-to-action bar with an optional button. */
export function CtaBar({
  action,
  children,
}: {
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <aside className="flex flex-col gap-4 rounded-card bg-primary-hover p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <p className="font-heading text-xl font-bold [&_a]:text-white [&_a]:underline [&_a]:decoration-white [&_a]:decoration-2 [&_a]:underline-offset-4">
        {children}
      </p>
      {action}
    </aside>
  );
}

export function PhoneLink({ className }: { className?: string }) {
  return (
    <a
      href={toTelHref(siteConfig.phone)}
      className={cn(
        "font-heading font-bold whitespace-nowrap underline decoration-2 underline-offset-4",
        className,
      )}
    >
      {siteConfig.phoneDisplay}
    </a>
  );
}

/* ------------------------------------------------------------------------
   Tables
   --------------------------------------------------------------------- */

/**
 * Wraps a <table> in its own horizontal scroll box, so a wide table never
 * widens the page. The box is focusable so keyboard users can scroll it.
 */
export function TableBox({
  label,
  dark = false,
  wide = false,
  price = false,
  children,
}: {
  /** Accessible name of the scroll region (the table's heading). */
  label: string;
  dark?: boolean;
  /** A two-column price list: plain rows, large pink prices. */
  price?: boolean;
  /** Three or more columns: the table keeps a minimum width and scrolls. */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className={cn(
        "overflow-x-auto",
        price
          ? "slip-edge bg-white px-5 pt-6 pb-8 text-body shadow-[8px_8px_0_0_var(--color-primary-hover)] sm:px-8 [&_td:last-child]:text-lg [&_td:last-child]:font-bold [&_td:last-child]:text-primary-hover sm:[&_td:last-child]:text-xl [&_th]:text-base [&_tbody_th]:sm:whitespace-nowrap [&_thead_th]:text-sm [&_thead_th]:tracking-wide [&_thead_th]:text-body [&_thead_th]:uppercase [&_tbody_th]:py-5 [&_tbody_td]:py-5"
          : cn(
              "rounded-card px-4 py-3 sm:px-8 sm:py-5",
              dark ? "bg-white/5 text-white/80" : "bg-white text-body ring-1 ring-secondary/10",
            ),
        "[&_table]:w-full [&_table]:text-left [&_table]:text-[0.9375rem] sm:[&_table]:text-base",
        wide ? "[&_table]:min-w-[34rem]" : !price && "[&_tr>:first-child]:min-w-[10.5rem]",
        "[&_th]:py-3 [&_th]:pr-4 [&_th]:align-top [&_td]:py-3 [&_td]:pr-4 [&_td]:align-top [&_td]:leading-relaxed",
        "[&_tbody_tr]:border-t",
        dark && !price
          ? "[&_tbody_tr]:border-white/15 [&_th]:text-white"
          : "[&_tbody_tr]:border-secondary/20 [&_th]:text-secondary",
        price && "[&_tbody_tr]:border-dashed [&_tbody_tr]:border-t-2",
        "[&_th]:font-heading [&_th]:font-bold [&_th]:text-[0.9375rem]",
      )}
    >
      {children}
    </div>
  );
}

/** The closing "quick quote" panel (the sidebar text from each page file). */
export function SidePanel({
  action,
  children,
}: {
  action?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section aria-label="Quick quote" className="px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-card bg-neutral p-6 sm:p-8 md:px-10 lg:flex-row lg:items-center lg:justify-between">
        {children && (
          <div className={cn("max-w-2xl", proseStyles)}>{children}</div>
        )}
        {action && (
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-wrap">
            {action}
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------
   Price band, about-page blocks, centred hero
   --------------------------------------------------------------------- */

/**
 * Dark price section: heading and first paragraph on top, the price list on
 * the left and the other details as stacked cards on the right.
 */
export function PriceBand({
  id,
  heading,
  intro,
  table,
  side,
  cta,
}: {
  id: string;
  heading: ReactNode;
  intro?: ReactNode;
  table?: ReactNode;
  side?: ReactNode;
  cta?: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="hazard-top bg-secondary px-4 py-14 text-white/75 sm:px-6 lg:py-24 [&_strong]:text-white [&_a.link]:text-white"
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <header className="max-w-3xl">
          <RoadDashes />
          <h2 id={`${id}-heading`} className={cn(h2Styles, "text-white")}>
            {heading}
          </h2>
          {intro && (
            <div className={cn("mt-5 text-base sm:text-lg", proseStyles, "[&_a]:text-white")}>
              {intro}
            </div>
          )}
        </header>
        <div
          className={cn(
            "mt-10 grid grid-cols-1 gap-8 lg:gap-12",
            !!table && !!side && "lg:grid-cols-2",
          )}
        >
          {table && <div className="min-w-0">{table}</div>}
          {side && (
            <ul role="list" className="grid min-w-0 grid-cols-1 gap-4 self-start">
              {side}
            </ul>
          )}
        </div>
        {cta && <div className="mt-10">{cta}</div>}
      </div>
    </section>
  );
}

/** Pink band of big-number cards ("Our Experience in Numbers"). */
export function StatBand({
  id,
  heading,
  children,
}: {
  id: string;
  heading: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="bg-primary-hover px-4 py-14 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <h2 id={`${id}-heading`} className={cn(h2Styles, "text-white")}>
          {heading}
        </h2>
        <ul
          role="list"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {children}
        </ul>
      </div>
    </section>
  );
}

/** A stat on a number-plate style card. */
export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <li className="relative rounded-2xl border-4 border-secondary bg-white p-6 shadow-[6px_6px_0_0_var(--color-secondary)] sm:p-8">
      <span
        aria-hidden="true"
        className="absolute top-3 right-3 size-2.5 rounded-full bg-secondary/25"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-3 right-3 size-2.5 rounded-full bg-secondary/25"
      />
      <p className="font-heading text-4xl leading-none font-bold text-secondary sm:text-5xl">
        {value}
      </p>
      <p className="mt-4 leading-snug text-body">{label}</p>
    </li>
  );
}

/** Mission (dark card), vision (white card) and the core values rows. */
export function MissionBand({
  id,
  heading,
  mission,
  vision,
  valuesHeading,
  children,
}: {
  id: string;
  heading: ReactNode;
  mission: { heading: string; text: ReactNode };
  vision: { heading: string; text: ReactNode };
  valuesHeading?: string;
  children?: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="bg-neutral px-4 py-14 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <RoadDashes />
        <h2 id={`${id}-heading`} className={cn(h2Styles, "max-w-3xl")}>
          {heading}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
          <article className="rounded-card bg-secondary p-6 text-white/80 sm:p-10">
            <h3 className={cn(h3Styles, "text-white")}>{mission.heading}</h3>
            <div className="mt-3 space-y-4 text-lg sm:text-xl">{mission.text}</div>
          </article>
          <article className="rounded-card border border-secondary/15 bg-white p-6 sm:p-10">
            <h3 className={h3Styles}>{vision.heading}</h3>
            <div className="mt-3 space-y-4 text-lg sm:text-xl">{vision.text}</div>
          </article>
        </div>
        {valuesHeading && (
          <>
            <h3 className={cn(h3Styles, "mt-12 mb-5 lg:mt-16")}>{valuesHeading}</h3>
            <dl className="grid grid-cols-1 gap-3">{children}</dl>
          </>
        )}
      </div>
    </section>
  );
}

export function ValueRow({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 rounded-card border border-secondary/15 bg-white p-5 sm:grid-cols-[13rem_1fr] sm:gap-6 sm:px-8">
      <dt className="font-heading text-lg font-bold text-secondary">{name}</dt>
      <dd className="leading-relaxed">{children}</dd>
    </div>
  );
}

/** Dark section of rows: a heading on the left, its text on the right. */
export function DarkRows({
  id,
  heading,
  intro,
  children,
}: {
  id: string;
  heading: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="bg-secondary px-4 py-14 text-white/75 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl md:px-10">
        <header className="max-w-3xl">
          <RoadDashes />
          <h2 id={`${id}-heading`} className={cn(h2Styles, "text-white")}>
            {heading}
          </h2>
          {intro && <div className={cn("mt-5 text-base sm:text-lg", proseStyles)}>{intro}</div>}
        </header>
        <ul role="list" className="mt-10 grid grid-cols-1 gap-3">
          {children}
        </ul>
      </div>
    </section>
  );
}

export function DarkRow({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  return (
    <li className="grid gap-2 rounded-card border border-white/15 bg-white/5 p-6 sm:p-8 md:grid-cols-[1fr_2fr] md:gap-10">
      <h3 className={cn(h3Styles, "text-white")}>{heading}</h3>
      <div className={cn(proseStyles, "[&_a]:font-heading [&_a]:font-bold [&_a]:text-white [&_a]:underline [&_a]:decoration-primary [&_a]:decoration-2 [&_a]:underline-offset-4")}>
        {children}
      </div>
    </li>
  );
}

/** Centred hero on a neutral band (blog page). */
export function HeroBanner({
  title,
  actions,
  children,
}: {
  title: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-neutral px-4 py-14 text-center sm:px-6 lg:py-20"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <h1 id="hero-heading" className="text-3xl sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <div className="mt-6 space-y-4 text-base leading-relaxed sm:text-lg">{children}</div>
        {actions && <div className="mt-8 flex flex-wrap justify-center gap-3">{actions}</div>}
      </div>
    </section>
  );
}
