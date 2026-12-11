"use server";

import { z } from "zod";
import { restaurant } from "@/content/restaurant";
import { inquiryFields, type InquiryField, type InquiryState } from "./inquiry";

const { maxGuests, eventTypes } = restaurant.events;

/** Builds the schema with today's date, so "in the future" is checked per request. */
function inquirySchema(today: string) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(2, "Please tell us your name.")
      .max(100, "Please use a shorter name."),
    email: z.email("Please enter an email address like name@example.com."),
    phone: z
      .string()
      .trim()
      .max(30, "That phone number looks too long.")
      .refine((value) => value === "" || /^[+()\d\s.-]{7,}$/.test(value), {
        error:
          "Please enter a phone number with digits only, or leave it blank.",
      }),
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date for your event.")
      .refine((value) => value > today, {
        error: "Please choose a date after today.",
      }),
    guests: z.coerce
      .number("Please enter how many guests you expect.")
      .int("Please enter a whole number of guests.")
      .min(1, "Please enter at least 1 guest.")
      .max(
        maxGuests,
        `We can host up to ${maxGuests} guests. Call us about larger events.`,
      ),
    eventType: z.enum(
      eventTypes as [string, ...string[]],
      "Please choose a type of event.",
    ),
    message: z
      .string()
      .trim()
      .min(
        10,
        "Please tell us a little about your event (at least 10 characters).",
      )
      .max(2000, "Please keep your message under 2,000 characters."),
  });
}

/**
 * Validates an event inquiry. In the demo site nothing is stored or sent
 * (docs/adr/0002-no-reservations-ordering-or-form-delivery.md).
 *
 * To deliver inquiries for a real restaurant, send the validated `data`
 * by email (e.g. with Resend) where marked below. Then add rate limiting,
 * since this action is a public endpoint.
 */
export async function submitInquiry(
  _previous: InquiryState,
  formData: FormData,
): Promise<InquiryState> {
  // Honeypot: real guests never see or fill this field; bots often do.
  // Pretend it worked so bots get no signal.
  if (formData.get("company")) {
    return { status: "success", fieldErrors: {}, values: {} };
  }

  const values: Partial<Record<InquiryField, string>> = {};
  for (const field of inquiryFields) {
    const value = formData.get(field);
    values[field] = typeof value === "string" ? value : "";
  }

  const today = new Date().toISOString().slice(0, 10);
  const result = inquirySchema(today).safeParse(values);

  if (!result.success) {
    const fieldErrors: InquiryState["fieldErrors"] = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0] as InquiryField;
      fieldErrors[field] ??= issue.message;
    }
    return { status: "error", fieldErrors, values };
  }

  const data = result.data;

  // Demo only: a short pause so the "Sending…" state is visible.
  await new Promise((resolve) => setTimeout(resolve, 700));
  // Real delivery goes here, e.g. await sendInquiryEmail(data).

  return {
    status: "success",
    fieldErrors: {},
    values: {},
    submittedName: data.name.split(" ")[0],
  };
}
