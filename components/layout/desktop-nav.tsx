import { ChevronDown } from "lucide-react";
import Link from "next/link";

import {
  DubaiAreaLinks,
  EmirateLinks,
  ServiceLinks,
} from "@/components/layout/nav-links";

// Underline grows from the left on hover / keyboard focus.
const topLink =
  "rounded-sm bg-[linear-gradient(white,white)] bg-[length:0%_3px] bg-[position:0_100%] bg-no-repeat py-1 font-heading font-bold text-white transition-[background-size] duration-300 hover:bg-[length:100%_3px] focus-visible:bg-[length:100%_3px] focus-visible:outline-white";

const dropLink =
  "block px-5 py-2.5 text-base whitespace-nowrap text-body transition-colors hover:bg-primary/10 hover:text-secondary focus-visible:bg-primary/10 focus-visible:text-secondary focus-visible:outline-2 focus-visible:-outline-offset-2";

const dropdown =
  "invisible absolute top-full left-1/2 z-10 -translate-x-1/2 -translate-y-1 rounded-b-2xl border border-t-0 border-neutral-hover bg-white py-2 opacity-0 shadow-lg transition-[opacity,translate,visibility] duration-200 group-focus-within/nav:visible group-focus-within/nav:translate-y-0 group-focus-within/nav:opacity-100 group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100 motion-reduce:transition-none";

const chevron =
  "size-5 text-white transition-transform duration-200 group-focus-within/nav:rotate-180 group-hover/nav:rotate-180";

/**
 * Desktop navigation bar with Services / Locations / Dubai Areas dropdowns.
 * A pure server component: the dropdowns are CSS-only and open on hover or
 * when keyboard focus is anywhere inside the item (`:focus-within`), so
 * tabbing to "Services" reveals its links and the next Tab enters them.
 */
export function DesktopNav() {
  return (
    <nav aria-label="Main" className="hidden bg-primary-hover lg:block">
      <ul className="mx-auto flex h-[62px] max-w-7xl items-center justify-center gap-10 px-10 xl:gap-14">
        <li>
          <Link href="/about-us" className={topLink}>
            About Us
          </Link>
        </li>

        <li className="group/nav relative flex h-full items-center gap-1">
          <Link href="/local-movers-in-dubai" className={topLink}>
            Services
          </Link>
          <ChevronDown aria-hidden="true" className={chevron} />
          <ul className={`${dropdown} min-w-64`}>
            <ServiceLinks linkClassName={dropLink} />
          </ul>
        </li>

        <li className="group/nav relative flex h-full items-center gap-1">
          {/* No page of its own: a button that opens the list (CSS :focus-within). */}
          <button type="button" className={`${topLink} cursor-pointer`}>
            Locations
          </button>
          <ChevronDown aria-hidden="true" className={chevron} />
          <ul className={`${dropdown} min-w-72`}>
            <EmirateLinks linkClassName={dropLink} />
          </ul>
        </li>

        <li className="group/nav relative flex h-full items-center gap-1">
          <Link href="/areas-we-serve" className={topLink}>
            Dubai Areas
          </Link>
          <ChevronDown aria-hidden="true" className={chevron} />
          <ul className={`${dropdown} grid min-w-[30rem] grid-cols-2 gap-x-2`}>
            <DubaiAreaLinks linkClassName={dropLink} />
          </ul>
        </li>

        <li>
          <Link href="/blog" className={topLink}>
            Blogs
          </Link>
        </li>
        <li>
          <Link href="/contact-us" className={topLink}>
            Contact Us
          </Link>
        </li>
      </ul>
    </nav>
  );
}
