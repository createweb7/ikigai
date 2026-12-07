"use client";

import Script from "next/script";
import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { sendEnquiry } from "@/app/actions/enquiry";
import { ENQUIRY_ID, useEnquiry } from "@/components/enquiry/EnquiryContext";
import { enquiryCopy, locationOptions, programmeOptions } from "@/content/enquiry";
import { site } from "@/content/site";
import type { EnquiryField, EnquiryState, FieldErrors } from "@/lib/enquiry-schema";

declare global {
  interface Window {
    turnstile?: { reset: (widget?: string) => void };
  }
}

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Values = Record<EnquiryField, string>;
const EMPTY: Values = { name: "", email: "", phone: "", organisation: "", programme: "", location: "", people: "", message: "" };
const ORDER: EnquiryField[] = ["name", "email", "phone", "organisation", "programme", "location", "people", "message"];

const fieldBox =
  "relative border-b-2 bg-ember-field px-4 pb-2 pt-3 focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-white";
const control =
  "mt-1 block w-full bg-transparent font-sans text-[1.0625rem] text-white placeholder:text-white/70 focus-visible:outline-none";

function Field({
  id,
  label,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <div className={`${fieldBox} ${error ? "border-butter" : "border-white/80"}`}>
        <label htmlFor={id} className="block font-sans text-label text-white">
          {label}
        </label>
        {children}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-2 font-sans text-small font-semibold text-white">
          <span aria-hidden className="mr-1.5 inline-block rounded-pill bg-butter px-1.5 text-label leading-5 text-ink">
            !
          </span>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Enquiry() {
  const { prefill, version } = useEnquiry();
  const [state, formAction, pending] = useActionState<EnquiryState, FormData>(sendEnquiry, { status: "idle" });
  const [values, setValues] = useState<Values>(EMPTY);
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const [dismissedSuccess, setDismissedSuccess] = useState<EnquiryState | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  // Turnstile and the Zod validator load only when the form comes near, not on
  // every page view. If someone submits before Zod arrives, the server validates.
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
  const successRef = useRef<HTMLHeadingElement>(null);

  // Apply the programme/location chosen by an Enquire button. Adjusted while
  // rendering (not in an effect) so the form never shows a stale selection.
  const [seenVersion, setSeenVersion] = useState(version);
  if (version !== seenVersion) {
    setSeenVersion(version);
    setValues((v) => ({
      ...v,
      programme: prefill.programme ?? v.programme,
      location: prefill.location ?? v.location,
      message:
        prefill.eventTitle && !v.message.includes(prefill.eventTitle)
          ? `About: ${prefill.eventTitle}\n${v.message}`.trimEnd()
          : v.message,
    }));
    setClientErrors({});
    setDismissedSuccess(state); // a new enquiry starts, hide any old success message
  }

  // A successful send clears the form.
  const [seenState, setSeenState] = useState(state);
  if (state !== seenState) {
    setSeenState(state);
    if (state.status === "success") setValues(EMPTY);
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
    // Dispatch the action ourselves: with `action={formAction}` alone, React resets
    // the form after every submit, which blanks the selects when the server returns
    // an error. `action` stays on the form so it still posts before hydration.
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
    <section ref={sectionRef} id={ENQUIRY_ID} aria-labelledby="enquiry-heading" className="bg-ember py-section text-white" data-band="ember">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 id="enquiry-heading" className="max-w-[9em] font-display text-display-l">
            {enquiryCopy.heading}
          </h2>
          <p className="mt-8 max-w-[19rem] text-lead">{enquiryCopy.lead}</p>
          <div className="mt-14 font-sans">
            <p className="text-small">{enquiryCopy.writeToUs}</p>
            <p className="mt-2 text-title-s font-semibold">
              <a href={`mailto:${site.email}`} className="underline-offset-4 hover:underline">
                {site.email}
              </a>
            </p>
            <p className="mt-2 text-small">
              Phone{" "}
              <a href={site.phoneHref} className="font-medium underline-offset-4 hover:underline">
                {site.phoneDisplay}
              </a>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          {showSuccess && state.status === "success" ? (
            <div className="bg-forest px-7 py-10 sm:px-10" data-band="forest">
              <h3 ref={successRef} tabIndex={-1} className="font-display text-title-l focus:outline-none">
                Thank you{state.name ? `, ${state.name.split(/\s+/)[0]}` : ""}. Your enquiry is on its way.
              </h3>
              <p className="mt-4 max-w-[32rem] text-body text-white/90">
                We&apos;ll reply by email{state.email ? ` to ${state.email}` : ""} with a programme idea, dates and a quote.
                Nothing has been booked or paid.
              </p>
              <button
                type="button"
                onClick={() => setDismissedSuccess(state)}
                className="mt-8 rounded-pill bg-white px-6 py-3 font-sans text-small font-semibold text-ink hover:bg-butter"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form ref={formRef} action={formAction} onSubmit={onSubmit} noValidate aria-describedby="enquiry-disclaimer">
              {state.status === "error" ? (
                <p role="alert" className="mb-6 bg-forest px-5 py-4 font-sans text-small font-semibold">
                  {state.message}
                </p>
              ) : null}

              <div className="grid gap-x-[1.125rem] gap-y-5 sm:grid-cols-2">
                <Field id="enquiry-name" label="Your name" error={errors.name}>
                  <input {...a11y("name")} type="text" autoComplete="name" required value={values.name} onChange={(e) => set("name", e.target.value)} className={control} />
                </Field>
                <Field id="enquiry-email" label="Email" error={errors.email}>
                  <input {...a11y("email")} type="email" autoComplete="email" required value={values.email} onChange={(e) => set("email", e.target.value)} className={control} />
                </Field>
                <Field id="enquiry-phone" label="Phone" error={errors.phone}>
                  <input {...a11y("phone")} type="tel" autoComplete="tel" required value={values.phone} onChange={(e) => set("phone", e.target.value)} className={control} />
                </Field>
                <Field id="enquiry-organisation" label="Organisation or school (optional)" error={errors.organisation}>
                  <input {...a11y("organisation")} type="text" autoComplete="organization" value={values.organisation} onChange={(e) => set("organisation", e.target.value)} className={control} />
                </Field>
                <Field id="enquiry-programme" label="Programme" error={errors.programme} className="sm:col-span-2">
                  <select {...a11y("programme")} required value={values.programme} onChange={(e) => set("programme", e.target.value)} className={`${control} cursor-pointer appearance-none pr-6 [&>option]:text-ink`}>
                    <option value="" disabled>
                      Choose a programme
                    </option>
                    {programmeOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <Chevron />
                </Field>
                <Field id="enquiry-location" label="Location" error={errors.location}>
                  <select {...a11y("location")} required value={values.location} onChange={(e) => set("location", e.target.value)} className={`${control} cursor-pointer appearance-none pr-6 [&>option]:text-ink`}>
                    <option value="" disabled>
                      Choose a location
                    </option>
                    {locationOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <Chevron />
                </Field>
                <Field id="enquiry-people" label="Number of people" error={errors.people}>
                  <input {...a11y("people")} type="number" inputMode="numeric" min={1} max={5000} required value={values.people} onChange={(e) => set("people", e.target.value)} className={`${control} [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none`} />
                </Field>
                <Field id="enquiry-message" label="Preferred dates and anything we should know" error={errors.message} className="sm:col-span-2">
                  <textarea {...a11y("message")} rows={3} value={values.message} onChange={(e) => set("message", e.target.value)} className={`${control} resize-y`} />
                </Field>
              </div>

              {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
              <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="enquiry-website">Website</label>
                <input id="enquiry-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
              </div>

              {TURNSTILE_SITE_KEY ? (
                <>
                  {loadTurnstile ? (
                    <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
                  ) : null}
                  <div className="cf-turnstile mt-6" data-sitekey={TURNSTILE_SITE_KEY} data-theme="light" data-size="flexible" />
                </>
              ) : null}

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <button
                  type="submit"
                  disabled={pending}
                  aria-busy={pending}
                  className="rounded-pill bg-forest px-7 py-4 font-sans text-[1.0625rem] font-semibold text-white transition-colors hover:bg-ink/85 disabled:opacity-70"
                >
                  {pending ? "Sending…" : enquiryCopy.submit}
                </button>
              </div>
              <p id="enquiry-disclaimer" className="mt-5 font-sans text-small text-white">
                {enquiryCopy.disclaimer}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Chevron() {
  return (
    <svg aria-hidden className="pointer-events-none absolute bottom-4 right-4" width="10" height="7" viewBox="0 0 10 7" fill="currentColor">
      <path d="M0 0h10L5 7z" />
    </svg>
  );
}
