"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { audienceOptions, locationOptions, programmeOptions } from "@/content/enquiry";
import { site } from "@/content/site";
import { enquirySchema, fieldErrorsFrom, type Enquiry, type EnquiryState } from "@/lib/enquiry-schema";
import { verifyTurnstile } from "@/lib/turnstile";

const HONEYPOT = "website";

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function labelOf<T extends string>(options: { value: T; label: string }[], value: T) {
  return options.find((o) => o.value === value)?.label ?? value;
}

function enquiryRows(e: Enquiry): [string, string][] {
  return [
    ["Name", e.name],
    ["Email", e.email],
    ["Phone", e.phone],
    ["Organisation", e.organisation || "—"],
    ["For", labelOf(audienceOptions, e.audience)],
    ["Programme", labelOf(programmeOptions, e.programme)],
    ["Location", labelOf(locationOptions, e.location)],
    ["Number of people", String(e.people)],
    ["Preferred dates", e.preferredDate || "—"],
    ["Requirements", e.message || "—"],
  ];
}

export async function sendEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // 1. Honeypot: people never see this field; bots fill it. Pretend it worked.
  if (String(formData.get(HONEYPOT) ?? "").trim() !== "") {
    return { status: "success", name: "", email: "" };
  }

  // 2. Validate (the browser already did; this is the check that counts).
  const parsed = enquirySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: fieldErrorsFrom(parsed.error),
    };
  }
  const enquiry = parsed.data;

  // 3. Turnstile
  const h = await headers();
  const ip = h.get("cf-connecting-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  const human = await verifyTurnstile(formData.get("cf-turnstile-response") as string | null, ip);
  if (!human) {
    return {
      status: "error",
      message: "We couldn't confirm you're not a robot. Please wait for the check to finish and send again.",
    };
  }

  // 4. Send with Resend
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[enquiry] Email is not configured; enquiry received:", enquiry);
      return { status: "success", name: enquiry.name, email: enquiry.email };
    }
    console.error("Enquiry email is not configured (RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL)");
    return { status: "error", message: `Sorry, the form isn't working right now. Please email us at ${site.email}.` };
  }

  const rows = enquiryRows(enquiry);
  const programme = labelOf(programmeOptions, enquiry.programme);
  const resend = new Resend(apiKey);

  const notify = await resend.emails.send({
    from,
    to: to.split(",").map((s) => s.trim()),
    replyTo: enquiry.email,
    subject: `New enquiry: ${programme} (${enquiry.people} ${enquiry.people === 1 ? "person" : "people"})`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: `<h2 style="font-family:sans-serif">New website enquiry</h2><table style="font-family:sans-serif;border-collapse:collapse">${rows
      .map(
        ([k, v]) =>
          `<tr><th align="left" style="padding:6px 16px 6px 0;vertical-align:top">${k}</th><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
      )
      .join("")}</table><p style="font-family:sans-serif;color:#555">Reply to this email to answer ${escapeHtml(enquiry.name)} directly.</p>`,
  });
  if (notify.error) {
    console.error("Resend failed (notification)", notify.error);
    return { status: "error", message: `Sorry, your enquiry didn't go through. Please try again, or email us at ${site.email}.` };
  }

  // Short auto-reply. Failure here shouldn't fail the enquiry, which has already arrived.
  const firstName = enquiry.name.split(/\s+/)[0];
  const reply = await resend.emails.send({
    from,
    to: enquiry.email,
    replyTo: to.split(",")[0].trim(),
    subject: "We've received your enquiry – IKIGAI Training Academy",
    text: [
      `Hello ${firstName},`,
      "",
      `Thank you for your enquiry about ${programme}. We'll reply by email with a programme idea, dates and a quote.`,
      "",
      "Nothing has been booked or paid. If you need to add anything, just reply to this email.",
      "",
      "IKIGAI Training Academy",
      `${site.phoneDisplay} · ${site.email}`,
    ].join("\n"),
  });
  if (reply.error) console.error("Resend failed (auto-reply)", reply.error);

  return { status: "success", name: enquiry.name, email: enquiry.email };
}
