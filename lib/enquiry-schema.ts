import { z } from "zod";
import { audienceOptions, locationOptions, programmeOptions } from "@/content/enquiry";
import type { AudienceId, LocationId, ProgrammeId } from "@/content/types";

const programmeValues = programmeOptions.map((o) => o.value) as [ProgrammeId, ...ProgrammeId[]];
const audienceValues = audienceOptions.map((o) => o.value) as [AudienceId, ...AudienceId[]];
const locationValues = locationOptions.map((o) => o.value) as [LocationId, ...LocationId[]];

/** Shared by the browser (instant feedback) and the Server Action (the real check). */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Please keep your name under 100 characters."),
  email: z.string().trim().pipe(z.email("Please enter a valid email address, like name@example.com.")),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, "Please enter a phone number we can call, like +91 95000 16622."),
  organisation: z.string().trim().max(150, "Please keep this under 150 characters.").optional().default(""),
  audience: z.enum(audienceValues, "Please tell us who the programme is for."),
  programme: z.enum(programmeValues, "Please choose a programme, or “Not sure yet”."),
  location: z.enum(locationValues, "Please choose a location, or “Not sure”."),
  people: z.preprocess(
    (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
    z.coerce
      .number("Please enter how many people, as a number.")
      .int("Please enter a whole number of people.")
      .min(1, "Please enter at least 1 person.")
      .max(5000, "For groups over 5,000, tell us in the message."),
  ),
  preferredDate: z.string().trim().max(100, "Please keep this under 100 characters.").optional().default(""),
  message: z.string().trim().max(2000, "Please keep the message under 2,000 characters.").optional().default(""),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;
export type EnquiryField = keyof EnquiryInput;
export type FieldErrors = Partial<Record<EnquiryField, string>>;

/** First error message per field. */
export function fieldErrorsFrom(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as EnquiryField | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

export type EnquiryState =
  | { status: "idle" }
  | { status: "success"; name: string; email: string }
  | { status: "error"; message: string; fieldErrors?: FieldErrors };
