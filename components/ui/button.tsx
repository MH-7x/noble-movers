import Link from "next/link";
import type { ComponentPropsWithRef, ReactNode } from "react";

import { cn } from "@/lib/utils";
import { siteConfig, toTelHref, toWhatsAppHref } from "@/lib/site";

/**
 * Pill buttons (9999px radius), Title Case labels, Mont Bold.
 *
 * Each variant carries its OWN border colour. Do not move a border-* class into
 * baseStyles: cn() is a plain join with no Tailwind conflict resolution, so two
 * competing border-colour utilities are resolved by stylesheet order, not by
 * class order, and the variant silently loses.
 *
 * Contrast: white on the brand pink (#EE3972) is only 3.84:1, so the solid pink
 * button uses the next shade down (--color-primary-hover, 4.85:1), which passes
 * at 16px. To use the exact brand pink, change `bg-primary-hover` below, but
 * then the text must be 18.67px bold or bigger.
 */
export const buttonVariants = {
  /** Primary Solid: pink with white text. */
  primary:
    "border-transparent bg-primary-hover text-white hover:bg-primary-strong",
  /** Secondary: white with a pink border (was charcoal; the brand now avoids dark buttons). */
  secondary:
    "border-primary bg-white text-secondary hover:bg-primary-hover hover:text-white",
  /** Primary Outline: white with a pink border and charcoal text. */
  outline:
    "border-primary bg-white text-secondary hover:bg-primary-hover hover:text-white",
  /** Neutral Soft: light grey with charcoal text. */
  neutral:
    "border-transparent bg-neutral text-secondary hover:bg-neutral-hover",
  /** Same look as secondary/outline; kept as a name so call buttons need no edits. */
  dark: "border-primary bg-white text-secondary hover:bg-primary-hover hover:text-white",
  /** WhatsApp green with white text. */
  whatsapp: "border-transparent bg-whatsapp text-white hover:bg-whatsapp-hover",
} as const;

export const buttonSizes = {
  /** 44px tall (the minimum touch target), 16px text. */
  xs: "min-h-11 gap-2 px-4 text-base",
  sm: "min-h-11 gap-2 px-5 text-base",
  /** The default: 44px tall, 16px text. */
  md: "min-h-11 gap-2 px-6 text-base",
  /** 48px tall, 17px text: for the one main button in a band. */
  lg: "min-h-12 gap-2 px-7 text-[1.0625rem]",
} as const;

export type ButtonVariant = keyof typeof buttonVariants;
export type ButtonSize = keyof typeof buttonSizes;

const baseStyles =
  "relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center " +
  "rounded-full border-2 text-center font-heading font-bold leading-tight py-2 max-w-full [overflow-wrap:anywhere] " +
  "transition-[background-color,transform] duration-150 " +
  "motion-safe:active:scale-[0.98] " +
  "disabled:pointer-events-none disabled:opacity-50";

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
} = {}) {
  return cn(
    baseStyles,
    buttonVariants[variant],
    buttonSizes[size],
    fullWidth && "w-full",
    className,
  );
}

/* -------------------------------------------------------------------------
   Props
   ---------------------------------------------------------------------- */

type StyleProps = {
  /** Visual style. Default: "primary". */
  variant?: ButtonVariant;
  /** Button size. Default: "md". */
  size?: ButtonSize;
  /** Stretch to the full width of the parent. */
  fullWidth?: boolean;
  /** An icon element, e.g. <Phone />. It is hidden from screen readers. */
  icon?: ReactNode;
  /** Which side of the label the icon sits on. Default: "left". */
  iconPosition?: "left" | "right";
  className?: string;
};

/** Either visible text, or an icon with an accessible name. */
type ContentProps =
  | { children: ReactNode }
  | { children?: undefined; icon: ReactNode; "aria-label": string };

type NativeButton = Omit<
  ComponentPropsWithRef<"button">,
  keyof StyleProps | "children" | "aria-label"
>;
type NativeAnchor = Omit<
  ComponentPropsWithRef<"a">,
  keyof StyleProps | "children" | "href" | "aria-label"
>;

type PlainButtonProps = StyleProps &
  NativeButton & {
    action?: undefined;

    type?: "button" | "submit" | "reset";
  } & ContentProps & { "aria-label"?: string };

type LinkButtonProps = StyleProps &
  NativeAnchor & {
    action: "link";
    href: string;

    newTab?: boolean;
  } & ContentProps & { "aria-label"?: string };

type CallButtonProps = StyleProps &
  NativeAnchor & {
    action: "call";
    phone?: string;
  } & ContentProps & { "aria-label"?: string };

/** action="whatsapp": a wa.me link. Uses siteConfig.whatsapp unless `phone` is given. */
type WhatsAppButtonProps = StyleProps &
  NativeAnchor & {
    action: "whatsapp";
    phone?: string;
    /** Pre-filled chat message. */
    message?: string;
  } & ContentProps & { "aria-label"?: string };

export type ButtonProps =
  | PlainButtonProps
  | LinkButtonProps
  | CallButtonProps
  | WhatsAppButtonProps;

/** Keep the phone number on one line when a long label wraps. */
function keepNumberTogether(label: string): ReactNode {
  const number = siteConfig.phoneDisplay;
  const at = label.indexOf(number);
  if (at === -1) return label;
  return (
    <>
      {label.slice(0, at)}
      <span className="whitespace-nowrap">{number}</span>
      {label.slice(at + number.length)}
    </>
  );
}

const NEW_TAB_HINT = "(opens in a new tab)";

export function Button(props: ButtonProps) {
  const {
    variant,
    size,
    fullWidth,
    icon,
    iconPosition = "left",
    className,
    children,
    ...rest
  } = props;

  const classes = buttonClasses({ variant, size, fullWidth, className });

  const iconNode = icon ? (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center [&>svg]:size-[1.25em]"
    >
      {icon}
    </span>
  ) : null;

  const renderContent = (extra?: ReactNode) => (
    <>
      {iconPosition === "left" && iconNode}
      {typeof children === "string" ? (
        <span>{keepNumberTogether(children)}</span>
      ) : (
        children
      )}
      {iconPosition === "right" && iconNode}
      {extra}
    </>
  );

  /* ---- Plain <button> ---- */
  if (rest.action === undefined) {
    const { action, type = "button", ...native } = rest;
    void action;
    return (
      <button type={type} className={classes} {...native}>
        {renderContent()}
      </button>
    );
  }

  /* ---- Anchor-based actions ---- */
  let href: string;
  let newTab = false;
  let internal = false;
  let native: NativeAnchor;

  if (rest.action === "call") {
    const { action, phone = siteConfig.phone, ...others } = rest;
    void action;
    href = toTelHref(phone);
    native = others;
    // The number is normally the visible label; callers add an aria-label
    // like "Call +971 52 484 8007" so screen readers announce the action.
  } else if (rest.action === "whatsapp") {
    const {
      action,
      phone = siteConfig.whatsapp,
      message = siteConfig.whatsappMessage,
      ...others
    } = rest;
    void action;
    href = toWhatsAppHref(phone, message);
    newTab = true;
    native = others;
  } else {
    const { action, href: linkHref, newTab: forceNewTab, ...others } = rest;
    void action;
    href = linkHref;
    newTab = forceNewTab ?? /^https?:\/\//i.test(linkHref);
    internal = /^[/#]/.test(linkHref) && !newTab;
    native = others;
  }

  const content = renderContent(
    newTab && <span className="sr-only"> {NEW_TAB_HINT}</span>,
  );

  if (internal) {
    return (
      <Link href={href} className={classes} {...native}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
      {...native}
    >
      {content}
    </a>
  );
}
