import type { ReactNode } from "react";

import { ContactIllustration } from "@/components/contact/contact-illustration";
import { proseStyles } from "@/components/page/blocks";
import { Button } from "@/components/ui/button";
import { siteConfig, toTelHref } from "@/lib/site";

/** Closing call to action: copy, phone line and quote button on the left, a moving illustration on the right. */
export function ContactSection({
  id = "contact-cta",
  heading,
  phoneLabel = "Call or WhatsApp",
  buttonLabel,
  children,
}: {
  id?: string;
  heading: ReactNode;
  /** Text before the phone number. */
  phoneLabel?: string;
  /** Label of the WhatsApp quote button. */
  buttonLabel: string;
  /** Intro copy. */
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="bg-secondary px-4 py-14 text-white/80 sm:px-6 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 md:px-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <div>
          <h2
            id={`${id}-heading`}
            className="text-2xl text-white sm:text-3xl lg:text-4xl"
          >
            {heading}
          </h2>
          <div className={`mt-5 text-base ${proseStyles}`}>{children}</div>

          <p className="mt-8 font-heading text-lg font-bold text-white">
            {phoneLabel}{" "}
            <a
              href={toTelHref(siteConfig.phone)}
              className="whitespace-nowrap text-primary underline decoration-2 underline-offset-4 focus-visible:outline-white"
            >
              {siteConfig.phoneDisplay}
            </a>
          </p>
          <Button
            action="whatsapp"
            size="md"
            className="mt-4 max-sm:h-auto max-sm:py-2 max-sm:whitespace-normal"
          >
            {buttonLabel}
          </Button>
        </div>

        <ContactIllustration className="mx-auto w-full max-w-sm text-white lg:max-w-none" />
      </div>
    </section>
  );
}
