import type { ReactNode } from "react";

import { FacebookIcon, InstagramIcon, TwitterIcon } from "@/components/icons/social";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

function SocialLink({
  label,
  href,
    children,
}: {
  label: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        aria-label={`${label} (opens in a new tab)`}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "flex size-11 items-center justify-center rounded-full text-white transition-colors",
          "bg-primary-hover hover:bg-primary-strong",
        )}
      >
        {children}
      </a>
    </li>
  );
}

/**
 * Round pink social icons (header, footer, mobile menu).
 */
export function SocialLinks({
  className,
}: {
  className?: string;
}) {
  return (
    <ul role="list" className={cn("flex items-center gap-2", className)}>
      <SocialLink label="Facebook" href={siteConfig.social.facebook}>
        <FacebookIcon className="size-5" />
      </SocialLink>
      <SocialLink label="Instagram" href={siteConfig.social.instagram}>
        <InstagramIcon className="size-5" />
      </SocialLink>
      <SocialLink label="X" href={siteConfig.social.twitter}>
        <TwitterIcon className="size-5" />
      </SocialLink>
    </ul>
  );
}
