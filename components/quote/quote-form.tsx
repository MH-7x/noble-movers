"use client";

import { useActionState, useEffect, useId, useRef } from "react";

import { Button, type ButtonVariant } from "@/components/ui/button";
import { submitQuote } from "@/lib/quote-action";
import { initialQuoteState, type QuoteField } from "@/lib/quote-types";
import { siteConfig, toWhatsAppHref } from "@/lib/site";

// Fields stay at 16px+ so iOS does not zoom, and every control is 48px tall.
const base =
  "w-full min-h-12 rounded-2xl border border-secondary/30 bg-white px-4 py-3 text-base text-secondary placeholder:text-[#6b6b6b] focus-visible:border-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

const labelClass =
  "mb-1.5 block font-heading text-sm font-bold text-secondary";

/** Today in Asia/Dubai (UTC+4, no DST). */
function todayInDubai(): string {
  return new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/**
 * Puts today's Dubai date on the date input as `min`, after hydration.
 *
 * Reading the clock during render would bake the build date into the
 * prerendered HTML and freeze `min` forever, which `cacheComponents` rejects
 * outright, so the attribute is written to the input from an effect. The
 * server action re-checks the date regardless.
 */
function useEarliestMovingDate() {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    ref.current?.setAttribute("min", todayInDubai());
  }, []);

  return ref;
}

/** Validation message for one field, linked to it by id. */
function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-bold text-[#b00020]">
      {message}
    </p>
  );
}

/** Visual required marker. The native `required` attribute carries the semantics. */
function RequiredMark() {
  return (
    <span className="text-[#b00020]" aria-hidden="true">
      {" *"}
    </span>
  );
}

/**
 * The quote form (fields from noble/00-root.md section 9): Company, Name,
 * Phone No, Moving Type, Moving Date, Moving Details.
 *
 * A Client Component (allowed here) so that `useActionState` can show
 * validation errors and a delivery failure inline. Submission is the
 * `submitQuote` server action in lib/quote-action.ts, which redirects to
 * /thank-you once the enquiry is sent.
 */
export function QuoteForm({
  className,
  buttonVariant = "primary",
  buttonLabel = "Get A Quote",
}: {
  className?: string;
  buttonVariant?: ButtonVariant;
  buttonLabel?: string;
}) {
  const id = useId();
  const [state, formAction, pending] = useActionState(
    submitQuote,
    initialQuoteState,
  );
  const dateRef = useEarliestMovingDate();

  const { errors, values } = state;

  /** Wires a field to its error message for assistive tech. */
  const field = (name: QuoteField) =>
    errors[name]
      ? {
          "aria-invalid": true as const,
          "aria-describedby": `${id}-${name}-error`,
        }
      : {};

  return (
    <form action={formAction} className={className} noValidate>
      {/* Honeypot. Hidden from sight and from assistive tech; bots fill it. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor={`${id}-company`} className={labelClass}>
          Company
        </label>
        <input
          id={`${id}-company`}
          name="company"
          type="text"
          autoComplete="organization"
          defaultValue={values.company ?? ""}
          className={base}
          {...field("company")}
        />
        <FieldError id={`${id}-company-error`} message={errors.company} />
      </div>

      <div>
        <label htmlFor={`${id}-name`} className={labelClass}>
          Name
          <RequiredMark />
        </label>
        <input
          id={`${id}-name`}
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          required
          defaultValue={values.name ?? ""}
          className={base}
          {...field("name")}
        />
        <FieldError id={`${id}-name-error`} message={errors.name} />
      </div>

      <div>
        <label htmlFor={`${id}-phone`} className={labelClass}>
          Phone No
          <RequiredMark />
        </label>
        <input
          id={`${id}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="05X XXX XXXX"
          required
          defaultValue={values.phone ?? ""}
          className={base}
          {...field("phone")}
        />
        <FieldError id={`${id}-phone-error`} message={errors.phone} />
      </div>

      <div>
        <label htmlFor={`${id}-type`} className={labelClass}>
          Moving Type
          <RequiredMark />
        </label>
        <select
          id={`${id}-type`}
          name="movingType"
          required
          defaultValue={values.movingType ?? ""}
          className={`${base} invalid:text-[#6b6b6b]`}
          {...field("movingType")}
        >
          <option value="" disabled>
            Select moving type
          </option>
          <option value="local">Local</option>
          <option value="house">House</option>
          <option value="apartment">Apartment</option>
          <option value="villa">Villa</option>
          <option value="office">Office</option>
          <option value="furniture">Furniture</option>
          <option value="inter-emirate">Inter-emirate</option>
        </select>
        <FieldError id={`${id}-movingType-error`} message={errors.movingType} />
      </div>

      <div>
        <label htmlFor={`${id}-date`} className={labelClass}>
          Moving Date
        </label>
        <input
          id={`${id}-date`}
          ref={dateRef}
          name="date"
          type="date"
          defaultValue={values.date ?? ""}
          className={base}
          {...field("date")}
        />
        <FieldError id={`${id}-date-error`} message={errors.date} />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor={`${id}-details`} className={labelClass}>
          Moving Details
        </label>
        <textarea
          id={`${id}-details`}
          name="details"
          rows={3}
          placeholder="Moving from, moving to and what needs to be moved"
          defaultValue={values.details ?? ""}
          className={`${base} resize-y`}
          {...field("details")}
        />
        <FieldError id={`${id}-details-error`} message={errors.details} />
      </div>

      <Button
        type="submit"
        variant={buttonVariant}
        size="md"
        disabled={pending}
        className="sm:col-span-2"
      >
        {pending ? "Sending…" : buttonLabel}
      </Button>

      {/* Announced to screen readers as soon as the action returns. */}
      <p
        role="status"
        aria-live="polite"
        className={
          state.status === "error"
            ? "text-center font-bold text-[#b00020] sm:col-span-2"
            : "sr-only"
        }
      >
        {state.message}
      </p>

      <p className="text-center sm:col-span-2">
        For quick quotes, contact us{" "}
        <a
          className="link"
          href={toWhatsAppHref(siteConfig.whatsapp, siteConfig.whatsappMessage)}
        >
          directly on WhatsApp
        </a>
        .
      </p>
    </form>
  );
}
