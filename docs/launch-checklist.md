# Launch checklist

The site only states facts IKIGAI has confirmed. Everything below is still open.
Each item says where to change it once the answer is known.

## 1. Design approval (brief Part 2 §13)

- [ ] **Homepage, one programme page and the Aare Base Camp page** approved before the
      remaining pages are built: Gallery (with filters), Programme Calendar (calendar and
      list views, event pages), and separate FAQ and Contact pages.

## 2. Facts to confirm with IKIGAI

| Question | Now on the site | Where to change it |
|---|---|---|
| **WhatsApp number.** The brief asks for "the verified official number". | +91 95000 16622 (the number the client gave, also on IKIGAI's videos) | `content/site.ts` → `whatsapp` |
| **Which phone number?** The founder profile also lists +91 98844 41688. | +91 95000 16622 | `content/site.ts` |
| Aare Base Camp: is ₹1,800 **per person**? What does it include (food, tent, transport)? | "₹1,800", noted "Basis and inclusions to be confirmed" | `content/camps.ts` → `aare.facts`, `aare.faqs` |
| Aare: meeting point, tents and bedding, washrooms, safety and first aid, menu, weather and refund policy | Listed as "Confirmed with you when you enquire" | `content/camps.ts` → `aare.toConfirm` |
| Aare: are **kayaking and archery** part of the camp? They appear in IKIGAI's Aare video but not in the itinerary. | Shown in photos only, not promised in the text | `content/camps.ts` |
| **Aari Falls:** a separate place from Aare Base Camp, or the same? | Not mentioned | `content/camps.ts` → `campLocations` |
| Kodaikanal and Bengaluru: venues, activities, facilities | "Proposed", venue confirmed per programme | `content/camps.ts` |
| Programme durations, group sizes and venues marked "confirmed for each booking" | Stated as such | `content/programmes.ts` → `facts`, `faqs` |
| How fast IKIGAI replies to enquiries (brief §9) | "We reply by email." No time is promised. | `content/faq.ts`, `content/enquiry.ts` |
| Certificates, cancellation and refund policy | Not mentioned | `content/faq.ts` |
| Real programme dates | None. Upcoming says "No public dates are announced right now." | Sanity Studio at `/studio` (or `content/upcoming.ts`) |
| Official email. The site uses the founder's Gmail. **The Theatre and Cash Flow page documents (18 Dec 2026) give ikigaisuresh@gmail.com instead: which one?** | suresh260377@gmail.com (no email on the two programme pages) | `content/site.ts`, and `ENQUIRY_TO_EMAIL` |
| Postal address. The Theatre and Cash Flow documents give the training space: 37A, Old No. 31/1, Puliyur 2nd Main Road, Kodambakkam. May it also go in the footer and structured data? | On the Theatre and Cash Flow pages only ("Where it happens") | `content/site.ts` → `trainingSpace`, `components/JsonLd.tsx` |
| LinkedIn: the founder's personal profile is linked. Is there a company page? | Founder's profile | `content/site.ts` |

## 3. Approvals

- [ ] **Client names.** "Where we've trained" lists 10 organisations from the founder
      profile. Permission to show them. `content/home.ts` → `clients`
- [ ] **Founder tagline** ("Creating learning experiences that bring out the best in people.")
      as a pull quote. `content/founder.ts`
- [ ] **Photo consent** for photos that show identifiable students and children.
- [ ] **New look:** deep teal, off-white and sand (from the logo flower), Fraunces for
      headings and Hanken Grotesk for text. The logo red is kept for the logo only, as the
      brief asks to "avoid excessive red".

## 4. Missing material

See `docs/photo-inventory.md` → "Still missing" (Playback Theatre, Negotiation Game,
corporate outbound, business groups, camp locations, a larger logo).

- [ ] **Privacy policy** and **terms**. The form collects names, emails and phone numbers,
      so a privacy policy is needed before launch. Links go in the footer
      (`components/layout/SiteFooter.tsx`, marked with a TODO).

## 5. Technical setup (see README)

- [ ] Domain bought and added in Vercel. `NEXT_PUBLIC_SITE_URL` set to it.
- [ ] Resend: domain verified; `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL` and `ENQUIRY_FROM_EMAIL` set.
- [ ] Turnstile: a real widget for the domain. The two test keys replaced.
- [ ] Sanity: project created, CORS origins added, editors invited, webhook set up,
      `SANITY_REVALIDATE_SECRET` the same in both places.
- [ ] `NEXT_PUBLIC_SHOW_SAMPLE_EVENTS` is **not** set in production.
- [ ] Vercel Analytics enabled.
- [ ] After going live:
  - [ ] Send one real enquiry from a programme page: check both emails arrive, the programme
        and audience are right, and Reply-To is the visitor.
  - [ ] Tap the WhatsApp button on a phone and check the chat opens with the right number.
  - [ ] Add one test programme in Studio and check that it appears; delete it again.
  - [ ] Run Lighthouse on the live URL.
  - [ ] Submit `/sitemap.xml` in Google Search Console.
  - [ ] Test a programme page with Google's Rich Results Test.
