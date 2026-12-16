import { Plus } from "lucide-react";
import type { ReactNode } from "react";

/** Centered header and white accordion cards on a neutral band. Native <details>, so no JavaScript. */
export function FaqAccordion({
  heading,
  description,
  children,
  footer,
}: {
  /** Section title, rendered as an <h2>. */
  heading: ReactNode;
  /** Intro under the heading. */
  description?: ReactNode;
  /** The <FaqItem> entries. */
  children: ReactNode;
  /** Extra content under the questions, inside the same section. */
  footer?: ReactNode;
}) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-neutral px-4 py-14 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl lg:text-4xl lg:leading-tight"
          >
            {heading}
          </h2>
          {description && (
            <div className="mt-4 space-y-3 text-base leading-relaxed sm:text-lg">
              {description}
            </div>
          )}
        </div>

        <div className="mt-8 space-y-3 lg:mt-12">{children}</div>
        {footer && <div className="mt-10">{footer}</div>}
      </div>
    </section>
  );
}

/** One question and its answer. The question is an <h3>. */
export function FaqItem({
  question,
  open = false,
  children,
}: {
  question: string;
  /** Start expanded (the first item on each page). */
  open?: boolean;
  children: ReactNode;
}) {
  return (
    <details
      name="faq"
      open={open}
      className="faq-item group rounded-card bg-white"
    >
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-card p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:px-6 [&::-webkit-details-marker]:hidden">
        <h3 className="text-base leading-snug sm:text-lg">{question}</h3>
        <span
          aria-hidden="true"
          className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-white group-hover:bg-primary-hover"
        >
          <Plus className="size-4 transition-transform duration-300 group-open:rotate-45" />
        </span>
      </summary>
      <div className="space-y-3 px-5 pb-6 leading-relaxed sm:px-6">
        {children}
      </div>
    </details>
  );
}
