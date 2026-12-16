import {
  BadgeCheck,
  Headset,
  ReceiptText,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";

import { cn } from "@/lib/utils";

const itemClass =
  "flex items-center gap-12 text-sm whitespace-nowrap text-white sm:text-[0.9375rem]";
const iconClass = "text-white [&>svg]:size-[1.125rem]";
const dot = <span aria-hidden className="size-1 rounded-full bg-white/60" />;

/** The six trust points (noble/00-root.md section 9, "Trust stats bar"). */
function TrustItems({ hidden }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-12 pr-12"
    >
      <li className={itemClass}>
        <span className="flex items-center gap-2.5">
          <span aria-hidden className={iconClass}>
            <Truck />
          </span>
          <span>
            <strong>2,500+</strong> Successful Moves Completed
          </span>
        </span>
        {dot}
      </li>
      <li className={itemClass}>
        <span className="flex items-center gap-2.5">
          <span aria-hidden className={iconClass}>
            <Star className="fill-current" />
          </span>
          <span>
            <strong>4.9★</strong> Rated / 700+ Reviews
          </span>
        </span>
        {dot}
      </li>
      <li className={itemClass}>
        <span className="flex items-center gap-2.5">
          <span aria-hidden className={iconClass}>
            <BadgeCheck />
          </span>
          <span>
            <strong>Fully</strong> Licensed by Dubai Municipality
          </span>
        </span>
        {dot}
      </li>
      <li className={itemClass}>
        <span className="flex items-center gap-2.5">
          <span aria-hidden className={iconClass}>
            <ShieldCheck />
          </span>
          <span>
            <strong>Cargo &amp; Transit</strong> Insured
          </span>
        </span>
        {dot}
      </li>
      <li className={itemClass}>
        <span className="flex items-center gap-2.5">
          <span aria-hidden className={iconClass}>
            <ReceiptText />
          </span>
          <span>
            <strong>Fixed</strong> Moving Quotes
          </span>
        </span>
        {dot}
      </li>
      <li className={itemClass}>
        <span className="flex items-center gap-2.5">
          <span aria-hidden className={iconClass}>
            <Headset />
          </span>
          <span>
            <strong>24/7</strong> Customer Support
          </span>
        </span>
        {dot}
      </li>
    </ul>
  );
}

/* Trust ticker: slim pink strip, endless slow scroll, soft faded edges.
   The second copy is hidden from assistive tech; motion stops on hover and
   for reduced-motion users (who get a scrollable row instead). */
export function TrustBarMarquee({ className }: { className?: string }) {
  return (
    <section
      aria-label="Why customers trust Noble Movers and Packers"
      className={cn("bg-primary-hover py-3.5 sm:py-4", className)}
    >
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
        <div className="flex w-max animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none">
          <TrustItems />
          <TrustItems hidden />
        </div>
      </div>
    </section>
  );
}
