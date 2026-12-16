import { Phone } from "lucide-react";
import type { ReactNode } from "react";

import { QuoteForm } from "@/components/quote/quote-form";
import { siteConfig, toTelHref } from "@/lib/site";

type QuoteV2Props = {
  /** Section title, rendered as an <h2>. Any React content. */
  heading: ReactNode;
  /** Copy shown under the phone number. Any React content. */
  description: ReactNode;
  /** Id of the section, so "#quote" links can scroll to it. */
  id?: string;
  /** Label of the submit button (Title Case). */
  buttonLabel?: string;
  /** Extra buttons under the description (e.g. WhatsApp). */
  actions?: ReactNode;
};

/** Split band: charcoal panel with headline and phone, the form on white. */
export function QuoteV2({
  heading,
  description,
  id = "quote",
  buttonLabel,
  actions,
}: QuoteV2Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="grid grid-cols-1 lg:grid-cols-2"
    >
      <div className="flex flex-col justify-center bg-secondary px-4 py-14 text-center sm:px-10 md:text-start lg:px-16 lg:py-24">
        <h2
          id={`${id}-heading`}
          className="text-3xl text-white sm:text-4xl lg:text-5xl"
        >
          {heading}
        </h2>
        <p className="mt-4 text-white">Prefer to talk? Call us any time.</p>
        <a
          href={toTelHref(siteConfig.phone)}
          className="mt-3 inline-flex items-center justify-center gap-2 rounded-sm py-2 font-heading text-xl font-bold text-primary focus-visible:outline-white md:justify-start"
        >
          <Phone aria-hidden="true" className="size-5" />
          {siteConfig.phoneDisplay}
        </a>

        <p className="mt-6 text-white [&_a]:text-white [&_a]:underline [&_a]:decoration-primary [&_a]:decoration-2 [&_a]:underline-offset-4">
          {description}
        </p>
        {actions && (
          <div className="mt-6 flex justify-center md:justify-start">
            {actions}
          </div>
        )}
      </div>

      <div className="flex flex-col justify-center bg-white px-4 py-14 sm:px-10 lg:px-16">
        <QuoteForm
          buttonLabel={buttonLabel}
          className="grid w-full max-w-xl grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2" />
      </div>
    </section>
  );
}
