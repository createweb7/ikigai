"use client";

import Script from "next/script";
import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { sendEnquiry } from "@/app/actions/enquiry";
import { ENQUIRY_ID, useEnquiry } from "@/components/enquiry/EnquiryContext";
import { WhatsAppIcon } from "@/components/layout/WhatsAppButton";
import { CircleMotif } from "@/components/ui/primitives";
import { audienceOptions, enquiryCopy, locationOptions, programmeGroups } from "@/content/enquiry";
import { site, whatsappHref } from "@/content/site";
import type { EnquiryPrefill } from "@/content/types";
import type { EnquiryField, EnquiryState, FieldErrors } from "@/lib/enquiry-schema";

declare global {
  interface Window {
    turnstile?: { reset: (widget?: string) => void };
  }
}

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Values = Record<EnquiryField, string>;
const BLANK: Values = {
  name: "",
  email: "",
  phone: "",
  organisation: "",
  audience: "",
  programme: "",
  location: "",
  people: "",
  preferredDate: "",
  message: "",
};
const ORDER: EnquiryField[] = ["name", "email", "phone", "organisation", "audience", "programme", "location", "people", "preferredDate", "message"];

const control =
  "mt-1.5 block w-full rounded-xl border border-rule bg-white px-4 py-3 font-sans text-body text-ink placeholder:text-muted/70 transition-colors hover:border-grey focus-visible:border-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-teal aria-[invalid=true]:border-error";

function Field({ id, label, hint, error, className = "", children }: { id: string; label: string; hint?: string; error?: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block font-sans text-small font-semibold text-ink">
        {label}
        {hint ? <span className="font-normal text-muted"> {hint}</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 font-sans text-small font-medium text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Select({ children, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select {...props} className={`${control} cursor-pointer appearance-none pr-10`}>
        {children}
      </select>
      <svg aria-hidden className="pointer-events-none absolute bottom-[1.15rem] right-4 text-muted" width="12" height="12" viewBox="0 0 12 12">
        <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function EnquirySection({
  heading = enquiryCopy.heading,
  lead = enquiryCopy.lead,
  defaults = {},
  whatsappMessage,
}: {
  heading?: string;
  lead?: string;
  /** Pre-selected on this page (e.g. the programme being viewed) */
  defaults?: EnquiryPrefill;
  whatsappMessage?: string;
}) {
  const initial: Values = {
    ...BLANK,
    programme: defaults.programme ?? "",
    location: defaults.location ?? "",
    audience: defaults.audience ?? "",
  };
  const { prefill, version } = useEnquiry();
  const [state, formAction, pending] = useActionState<EnquiryState, FormData>(sendEnquiry, { status: "idle" });
  const [values, setValues] = useState<Values>(initial);
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const [dismissedSuccess, setDismissedSuccess] = useState<EnquiryState | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  // Turnstile and the Zod validator load only when the form comes near, not on every page
  // view. If someone submits before Zod arrives, the server validates.
  const [loadTurnstile, setLoadTurnstile] = useState(false);
  const validate = useRef<((v: Values) => FieldErrors | null) | null>(null);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLoadTurnstile(true);
          import("@/lib/enquiry-schema").then(({ enquirySchema, fieldErrorsFrom }) => {
            validate.current = (v) => {
              const r = enquirySchema.safeParse(v);
              return r.success ? null : fieldErrorsFrom(r.error);
            };
          });
          io.disconnect();
        }
      },
      { rootMargin: "1200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Apply what an Enquire button asked for. Adjusted while rendering (not in an effect).
  const [seenVersion, setSeenVersion] = useState(version);
  if (version !== seenVersion) {
    setSeenVersion(version);
    setValues((v) => ({
      ...v,
      programme: prefill.programme ?? v.programme,
      location: prefill.location ?? v.location,
      audience: prefill.audience ?? v.audience,
      message:
        prefill.eventTitle && !v.message.includes(prefill.eventTitle) ? `About: ${prefill.eventTitle}\n${v.message}`.trimEnd() : v.message,
    }));
    setClientErrors({});
    setDismissedSuccess(state);
  }

  // A successful send resets the form to this page's defaults.
  const [seenState, setSeenState] = useState(state);
  if (state !== seenState) {
    setSeenState(state);
    if (state.status === "success") setValues(initial);
  }

  const showSuccess = state.status === "success" && dismissedSuccess !== state;

  useEffect(() => {
    if (state.status === "success") {
      window.turnstile?.reset();
      successRef.current?.focus();
    } else if (state.status === "error") {
      window.turnstile?.reset();
      const first = ORDER.find((f) => state.fieldErrors?.[f]);
      if (first) document.getElementById(`enquiry-${first}`)?.focus();
    }
  }, [state]);

  const serverErrors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const errors: FieldErrors = { ...serverErrors, ...clientErrors };

  function set(field: EnquiryField, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (clientErrors[field]) {
      setClientErrors((errs) => {
        const rest = { ...errs };
        delete rest[field];
        return rest;
      });
    }
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    // Dispatch the action ourselves: with `action={formAction}` alone, React resets the form
    // after every submit, which blanks the selects when the server returns an error.
    // `action` stays on the form so it still posts before hydration.
    e.preventDefault();
    const errs = validate.current?.(values);
    if (errs) {
      setClientErrors(errs);
      const first = ORDER.find((f) => errs[f]);
      if (first) document.getElementById(`enquiry-${first}`)?.focus();
      return;
    }
    setClientErrors({});
    const data = new FormData(e.currentTarget);
    startTransition(() => formAction(data));
  }

  const a11y = (f: EnquiryField) => ({
    id: `enquiry-${f}`,
    name: f,
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? `enquiry-${f}-error` : undefined,
  });

  return (
    <section ref={sectionRef} id={ENQUIRY_ID} aria-labelledby="enquiry-heading" className="bg-teal py-section text-white" data-band="teal">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <CircleMotif size={2.5} tone="dark" />
          <h2 id="enquiry-heading" className="mt-8 max-w-[11em] font-display text-display-m text-white">
            {heading}
          </h2>
          <p className="mt-6 max-w-[28rem] text-lead text-on-teal">{lead}</p>

          <div className="mt-10 border-t border-rule-dark pt-8 font-sans">
            <p className="text-small text-on-teal">{enquiryCopy.writeToUs}</p>
            <ul className="mt-4 space-y-3 text-body">
              <li>
                <a href={whatsappHref(whatsappMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 font-semibold text-white hover:underline">
                  <WhatsAppIcon className="text-sand" /> WhatsApp us<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <span className="text-on-teal">Phone </span>
                <a href={site.phoneHref} className="font-semibold text-white hover:underline">{site.phoneDisplay}</a>
              </li>
              <li>
                <span className="text-on-teal">Email </span>
                <a href={`mailto:${site.email}`} className="break-all font-semibold text-white hover:underline">{site.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-card bg-cream p-6 text-ink sm:p-9" data-band="light">
            {showSuccess && state.status === "success" ? (
              <div className="py-6">
                <CircleMotif />
                <h3 ref={successRef} tabIndex={-1} className="mt-6 font-display text-title-l text-teal focus:outline-none">
                  Thank you{state.name ? `, ${state.name.split(/\s+/)[0]}` : ""}. Your enquiry is on its way.
                </h3>
                <p className="mt-4 max-w-[32rem] text-body text-muted">
                  We&apos;ll reply by email{state.email ? ` to ${state.email}` : ""} with a programme idea, dates and a quote. Nothing has been booked or paid.
                </p>
                <button
                  type="button"
                  onClick={() => setDismissedSuccess(state)}
                  className="mt-8 rounded-pill bg-teal px-6 py-3 font-sans text-small font-semibold text-white hover:bg-teal-soft"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form action={formAction} onSubmit={onSubmit} noValidate aria-describedby="enquiry-disclaimer">
                {state.status === "error" ? (
                  <p role="alert" className="mb-6 rounded-xl bg-error-soft px-5 py-4 font-sans text-small font-semibold text-error-ink">
                    {state.message}
                  </p>
                ) : null}

                <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
                  <Field id="enquiry-name" label="Your name" error={errors.name}>
                    <input {...a11y("name")} type="text" autoComplete="name" required value={values.name} onChange={(e) => set("name", e.target.value)} className={control} />
                  </Field>
                  <Field id="enquiry-email" label="Email" error={errors.email}>
                    <input {...a11y("email")} type="email" autoComplete="email" required value={values.email} onChange={(e) => set("email", e.target.value)} className={control} />
                  </Field>
                  <Field id="enquiry-phone" label="Phone or WhatsApp" error={errors.phone}>
                    <input {...a11y("phone")} type="tel" autoComplete="tel" required value={values.phone} onChange={(e) => set("phone", e.target.value)} className={control} />
                  </Field>
                  <Field id="enquiry-organisation" label="Organisation or institution" hint="(optional)" error={errors.organisation}>
                    <input {...a11y("organisation")} type="text" autoComplete="organization" value={values.organisation} onChange={(e) => set("organisation", e.target.value)} className={control} />
                  </Field>
                  <Field id="enquiry-audience" label="Who is it for?" error={errors.audience}>
                    <Select {...a11y("audience")} required value={values.audience} onChange={(e) => set("audience", e.target.value)}>
                      <option value="" disabled>Choose one</option>
                      {audienceOptions.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </Select>
                  </Field>
                  <Field id="enquiry-programme" label="Programme" error={errors.programme}>
                    <Select {...a11y("programme")} required value={values.programme} onChange={(e) => set("programme", e.target.value)}>
                      <option value="" disabled>Choose a programme</option>
                      {programmeGroups.map((g) => (
                        <optgroup key={g.label} label={g.label}>
                          {g.options.map((o) => (
                            <option key={o.value} value={o.value}>{o.label}</option>
                          ))}
                        </optgroup>
                      ))}
                    </Select>
                  </Field>
                  <Field id="enquiry-location" label="Location" error={errors.location}>
                    <Select {...a11y("location")} required value={values.location} onChange={(e) => set("location", e.target.value)}>
                      <option value="" disabled>Choose a location</option>
                      {locationOptions.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </Select>
                  </Field>
                  <Field id="enquiry-people" label="Number of participants" error={errors.people}>
                    <input {...a11y("people")} type="number" inputMode="numeric" min={1} max={5000} required value={values.people} onChange={(e) => set("people", e.target.value)} className={`${control} [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none`} />
                  </Field>
                  <Field id="enquiry-preferredDate" label="Preferred dates" hint="(optional)" error={errors.preferredDate} className="sm:col-span-2">
                    <input {...a11y("preferredDate")} type="text" placeholder="For example: a weekend in March, or 10–12 April" value={values.preferredDate} onChange={(e) => set("preferredDate", e.target.value)} className={control} />
                  </Field>
                  <Field id="enquiry-message" label="Requirements and objectives" hint="(optional)" error={errors.message} className="sm:col-span-2">
                    <textarea {...a11y("message")} rows={4} value={values.message} onChange={(e) => set("message", e.target.value)} className={`${control} resize-y`} />
                  </Field>
                </div>

                {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
                <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="enquiry-website">Website</label>
                  <input id="enquiry-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
                </div>

                {TURNSTILE_SITE_KEY ? (
                  <>
                    {loadTurnstile ? <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" /> : null}
                    <div className="cf-turnstile mt-6" data-sitekey={TURNSTILE_SITE_KEY} data-theme="light" data-size="flexible" />
                  </>
                ) : null}

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={pending}
                    aria-busy={pending}
                    className="rounded-pill bg-teal px-8 py-4 font-sans text-body font-semibold text-white transition-colors hover:bg-teal-soft disabled:opacity-70"
                  >
                    {pending ? "Sending…" : enquiryCopy.submit}
                  </button>
                </div>
                <p id="enquiry-disclaimer" className="mt-4 font-sans text-small text-muted">
                  {enquiryCopy.disclaimer}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
