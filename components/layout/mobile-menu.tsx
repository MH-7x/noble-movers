import { ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { MobileMenuCloser } from "@/components/layout/mobile-menu-closer";
import { Logo } from "@/components/layout/logo";
import {
  DubaiAreaLinks,
  EmirateLinks,
  ServiceLinks,
} from "@/components/layout/nav-links";
import { SocialLinks } from "@/components/layout/social-links";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const MENU_ID = "mobile-menu";

// `--i` drives the staggered fade-in defined in globals.css (.mobile-menu).
const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

const topLinkClass =
  "block py-4 font-heading text-2xl font-bold text-secondary";
const subLinkClass = "block py-2.5 text-lg text-body";

/** A group that expands with native <details>; opening one closes the others. */
function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details name="mobile-nav" className="group">
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-heading text-2xl font-bold text-secondary [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown
          aria-hidden="true"
          className="size-6 transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <ul className="mb-3 ml-1 flex flex-col border-l-2 border-primary pl-4">
        {children}
      </ul>
    </details>
  );
}

/**
 * Full-screen slide-in mobile menu. A pure server component: no JavaScript.
 *
 * - Open / close: native Popover API (`popovertarget`). The browser handles
 *   top-layer stacking, Esc, light-dismiss and returning focus to the button.
 * - `autoFocus` on the close button makes the browser move focus into the
 *   menu when it opens.
 * - Services / Locations / Dubai Areas expand with native <details>.
 * - It hides itself on the desktop layout via CSS (globals.css).
 * - The menu closes on navigation because the header lives in app/template.tsx,
 *   which React remounts on every route change.
 */
export function MobileMenu() {
  return (
    <>
      <button
        type="button"
        popoverTarget={MENU_ID}
        popoverTargetAction="show"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-controls={MENU_ID}
        className="flex size-12 cursor-pointer items-center justify-center rounded-full text-secondary transition-colors hover:bg-neutral lg:hidden"
      >
        <Menu className="size-7" strokeWidth={2} aria-hidden="true" />
      </button>

      <div
        id={MENU_ID}
        popover="auto"
        role="dialog"
        aria-label="Main menu"
        className="mobile-menu"
      >
        <MobileMenuCloser menuId={MENU_ID} />
        <div className="flex min-h-full flex-col px-6 pb-8 sm:px-8">
          <div className="flex h-[72px] items-center justify-between">
            <div className="w-36">
              <Logo />
            </div>
            <button
              type="button"
              autoFocus
              popoverTarget={MENU_ID}
              popoverTargetAction="hide"
              aria-label="Close menu"
              className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-neutral-hover text-secondary transition-colors hover:bg-neutral"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>

          <hr className="border-neutral-hover" />

          <nav aria-label="Mobile" className="mt-4">
            <ul className="flex flex-col">
              <li
                data-menu-item
                style={stagger(0)}
                className="border-b border-neutral-hover"
              >
                <Link href="/about-us" className={topLinkClass}>
                  About Us
                </Link>
              </li>
              <li
                data-menu-item
                style={stagger(1)}
                className="border-b border-neutral-hover"
              >
                <Group label="Services">
                  <ServiceLinks linkClassName={subLinkClass} />
                </Group>
              </li>
              <li
                data-menu-item
                style={stagger(2)}
                className="border-b border-neutral-hover"
              >
                <Group label="Locations">
                  <EmirateLinks linkClassName={subLinkClass} />
                </Group>
              </li>
              <li
                data-menu-item
                style={stagger(3)}
                className="border-b border-neutral-hover"
              >
                <Group label="Dubai Areas">
                  <DubaiAreaLinks linkClassName={subLinkClass} />
                </Group>
              </li>
              <li
                data-menu-item
                style={stagger(4)}
                className="border-b border-neutral-hover"
              >
                <Link href="/blog" className={topLinkClass}>
                  Blogs
                </Link>
              </li>
              <li
                data-menu-item
                style={stagger(5)}
                className="border-b border-neutral-hover"
              >
                <Link href="/contact-us" className={topLinkClass}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>

          <div
            data-menu-item
            style={stagger(6)}
            className="mt-8 flex flex-col gap-3"
          >
            <p className="font-heading text-lg font-bold text-secondary">
              Contact Us Quickly
            </p>
            <Button
              action="call"
              variant="dark"
              fullWidth
              icon={<Phone />}
              aria-label={`Call ${siteConfig.phoneDisplay}`}
            >
              {siteConfig.phoneDisplay}
            </Button>
            <Button
              action="whatsapp"
              variant="whatsapp"
              fullWidth
              icon={<MessageCircle />}
              aria-label="Chat with us on WhatsApp (opens in a new tab)"
            >
              WhatsApp
            </Button>
          </div>

          <div
            data-menu-item
            style={stagger(7)}
            className="mt-auto pt-10"
          >
            <p className="mb-3 font-heading text-lg font-bold text-secondary">
              Connect On Social
            </p>
            <SocialLinks />
            <p className="mt-4 text-body">Open 24 hours</p>
          </div>
        </div>
      </div>
    </>
  );
}
