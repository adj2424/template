/**
 * Shared by the server action and the form: field names and state shape.
 * Kept free of the restaurant config so the form stays light in the browser.
 */

export const inquiryFields = [
  "name",
  "email",
  "phone",
  "date",
  "guests",
  "eventType",
  "message",
] as const;

export type InquiryField = (typeof inquiryFields)[number];

export type InquiryState = {
  status: "idle" | "error" | "success";
  fieldErrors: Partial<Record<InquiryField, string>>;
  /** Echoed back on error so the guest doesn't lose what they typed. */
  values: Partial<Record<InquiryField, string>>;
  submittedName?: string;
};

export const initialInquiryState: InquiryState = {
  status: "idle",
  fieldErrors: {},
  values: {},
};
