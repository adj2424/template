"use client";

import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr/WarningCircle";
import {
  useActionState,
  useEffect,
  useId,
  useRef,
  type ReactNode,
} from "react";
import { submitInquiry } from "@/app/private-events/actions";
import {
  inquiryFields,
  initialInquiryState,
  type InquiryField,
} from "@/app/private-events/inquiry";

const inputClasses =
  "block min-h-12 w-full rounded-xl border border-border bg-card px-4 py-3 text-base text-foreground transition-colors duration-200 placeholder:text-muted-foreground/80 hover:border-muted-foreground aria-[invalid=true]:border-accent aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-accent";

/**
 * The event inquiry form. Validation happens in the server action; this
 * component shows each error under its field and moves focus to the first
 * one after a failed submit.
 */
export function EventInquiryForm({
  eventTypes,
  maxGuests,
}: {
  eventTypes: string[];
  maxGuests: number;
}) {
  const [state, formAction, pending] = useActionState(
    submitInquiry,
    initialInquiryState,
  );
  const baseId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const fieldId = (field: InquiryField) => `${baseId}-${field}`;

  useEffect(() => {
    if (state.status === "success") {
      successRef.current?.focus();
      return;
    }
    if (state.status !== "error") return;
    const firstInvalid = inquiryFields.find(
      (field) => state.fieldErrors[field],
    );
    const field = firstInvalid
      ? formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
      : null;
    if (field) {
      // Center it so the sticky header can't cover the focused field.
      field.focus({ preventScroll: true });
      field.scrollIntoView({ block: "center" });
    }
  }, [state]);

  // The status region stays mounted so screen readers announce the confirmation.
  const confirmation = (
    <div role="status">
      {state.status === "success" ? (
        <div className="rounded-2xl border border-border bg-card p-8">
          <CheckCircleIcon
            aria-hidden="true"
            size={40}
            weight="fill"
            className="text-primary"
          />
          <h3
            ref={successRef}
            tabIndex={-1}
            className="mt-4 font-display text-2xl focus:outline-none"
          >
            Thank you{state.submittedName ? `, ${state.submittedName}` : ""}!
          </h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We&apos;ve received your inquiry and will get back to you within one
            business day with availability and menu ideas.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            (This is a demo site, so your inquiry wasn&apos;t actually sent
            anywhere.)
          </p>
        </div>
      ) : null}
    </div>
  );

  const errorCount = Object.keys(state.fieldErrors).length;
  const error = (field: InquiryField) => state.fieldErrors[field];
  const describedBy = (field: InquiryField, hint?: boolean) =>
    [
      hint ? `${fieldId(field)}-hint` : null,
      error(field) ? `${fieldId(field)}-error` : null,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  // One wrapper, so the status region and the form share a single cell of the
  // page's grid. As siblings, the empty status region takes the wide column.
  return (
    <div>
      {confirmation}
      {state.status === "success" ? null : (
        <form
          ref={formRef}
          action={formAction}
          noValidate
          className="rounded-2xl border border-border bg-card p-6 sm:p-8"
        >
          <div aria-live="polite">
            {errorCount > 0 ? (
              <p
                role="alert"
                className="mb-6 flex gap-2 rounded-xl border border-accent bg-background p-4 font-semibold text-accent"
              >
                <WarningCircleIcon
                  aria-hidden="true"
                  size={22}
                  className="shrink-0"
                />
                {errorCount === 1
                  ? "Please fix 1 field below."
                  : `Please fix ${errorCount} fields below.`}
              </p>
            ) : null}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              id={fieldId("name")}
              label="Your name"
              required
              error={error("name")}
            >
              <input
                id={fieldId("name")}
                name="name"
                type="text"
                autoComplete="name"
                required
                defaultValue={state.values.name}
                aria-invalid={Boolean(error("name"))}
                aria-describedby={describedBy("name")}
                className={inputClasses}
              />
            </Field>

            <Field
              id={fieldId("email")}
              label="Email"
              required
              error={error("email")}
            >
              <input
                id={fieldId("email")}
                name="email"
                type="email"
                autoComplete="email"
                required
                defaultValue={state.values.email}
                aria-invalid={Boolean(error("email"))}
                aria-describedby={describedBy("email")}
                className={inputClasses}
              />
            </Field>

            <Field
              id={fieldId("phone")}
              label="Phone"
              hint="Optional, if you'd prefer a call back."
              error={error("phone")}
            >
              <input
                id={fieldId("phone")}
                name="phone"
                type="tel"
                autoComplete="tel"
                defaultValue={state.values.phone}
                aria-invalid={Boolean(error("phone"))}
                aria-describedby={describedBy("phone", true)}
                className={inputClasses}
              />
            </Field>

            <Field
              id={fieldId("eventType")}
              label="Type of event"
              required
              error={error("eventType")}
            >
              <select
                // Remount with the submitted value: React only applies a select's
                // defaultValue on mount, and the form resets after each submit.
                key={state.values.eventType ?? ""}
                id={fieldId("eventType")}
                name="eventType"
                required
                defaultValue={state.values.eventType ?? ""}
                aria-invalid={Boolean(error("eventType"))}
                aria-describedby={describedBy("eventType")}
                className={`${inputClasses} cursor-pointer`}
              >
                <option value="" disabled>
                  Choose one
                </option>
                {eventTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </Field>

            <Field
              id={fieldId("date")}
              label="Event date"
              required
              error={error("date")}
            >
              <input
                id={fieldId("date")}
                name="date"
                type="date"
                required
                defaultValue={state.values.date}
                aria-invalid={Boolean(error("date"))}
                aria-describedby={describedBy("date")}
                className={inputClasses}
              />
            </Field>

            <Field
              id={fieldId("guests")}
              label="Number of guests"
              hint={`Between 1 and ${maxGuests}.`}
              required
              error={error("guests")}
            >
              <input
                id={fieldId("guests")}
                name="guests"
                type="number"
                inputMode="numeric"
                min={1}
                max={maxGuests}
                required
                defaultValue={state.values.guests}
                aria-invalid={Boolean(error("guests"))}
                aria-describedby={describedBy("guests", true)}
                className={inputClasses}
              />
            </Field>

            <div className="sm:col-span-2">
              <Field
                id={fieldId("message")}
                label="Tell us about your event"
                hint="Timing, budget, dietary needs, anything we should know."
                required
                error={error("message")}
              >
                <textarea
                  id={fieldId("message")}
                  name="message"
                  rows={5}
                  required
                  defaultValue={state.values.message}
                  aria-invalid={Boolean(error("message"))}
                  aria-describedby={describedBy("message", true)}
                  className={`${inputClasses} resize-y`}
                />
              </Field>
            </div>
          </div>

          {/* Honeypot for bots: hidden from people and assistive technology. */}
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] h-px w-px overflow-hidden"
          >
            <label htmlFor={`${baseId}-company`}>Company</label>
            <input
              id={`${baseId}-company`}
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={pending}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-semibold text-on-accent transition-colors duration-200 hover:bg-accent/90 disabled:cursor-wait disabled:opacity-60"
            >
              {pending ? (
                <>
                  <span
                    aria-hidden="true"
                    className="size-4 rounded-full border-2 border-on-accent/40 border-t-on-accent motion-safe:animate-spin"
                  />
                  Sending…
                </>
              ) : (
                "Send inquiry"
              )}
            </button>
            <p className="text-sm text-muted-foreground">
              <span aria-hidden="true">*</span> Required
            </p>
          </div>
        </form>
      )}
    </div>
  );
}

function Field({
  id,
  label,
  hint,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-semibold">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-accent">
            {" "}
            *
          </span>
        ) : null}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={`${id}-error`}
          className="flex items-start gap-1.5 text-sm font-semibold text-accent"
        >
          <WarningCircleIcon
            aria-hidden="true"
            size={18}
            className="mt-px shrink-0"
          />
          {error}
        </p>
      ) : null}
    </div>
  );
}
