# Launch checklist

The site only states facts that IKIGAI has confirmed. Everything below is still open.
Each item says where to change it once the answer is known.

## 1. Facts to confirm with IKIGAI

| Question | Now on the site | Where to change it |
|---|---|---|
| Aare Base Camp: is ₹1,800 **per person**? What does it include (food, tent, transport)? | "₹1,800", with a red note: "Inclusions to be confirmed" | `content/aare.ts` → `facts` |
| Aare: meeting point or map pin, tents and bedding, washrooms, safety arrangements, rain policy | Not mentioned | `content/aare.ts`, `content/faq.ts` |
| Cancellation, transfer and refund policy | Not mentioned | `content/faq.ts` (add a topic or an item) |
| Certificates: are they given, and for which programmes? | Not mentioned | `content/faq.ts` |
| How fast IKIGAI replies to enquiries | "We reply by email." No time is promised. | `content/enquiry.ts`, `content/home.ts` → `upcomingCopy` |
| Real programme dates | None. Upcoming says "No public dates are announced right now." | Sanity Studio at `/studio` (or `content/upcoming.ts`) |
| **Which phone number?** The client gave +91 95000 16622, but the founder profile lists +91 98844 41688. | +91 95000 16622 | `content/site.ts` |
| WhatsApp number. The brief asks for a WhatsApp enquiry link "once the number is provided". | No WhatsApp link | `content/site.ts` and `components/sections/Footer.tsx` |
| Official email. The site uses the founder's Gmail. | suresh260377@gmail.com | `content/site.ts`, and `ENQUIRY_TO_EMAIL` |
| Postal address. Only "Chennai" is used. | Chennai | `content/site.ts`, `components/JsonLd.tsx` |
| LinkedIn: the founder's personal profile is linked in the footer. Is there a company page? | Founder's profile | `content/site.ts` |

## 2. Approvals

- [ ] **Founder quote.** The quote in the About section is adapted from Suresh's purpose
      statement in his profile. The design deck asks for his OK. `content/home.ts` → `founder.quote`
- [ ] **Client names.** "Where we've trained" lists 11 organisations from the founder
      profile. The deck asks for permission to show them. `content/home.ts` → `clients`
- [ ] **Body font.** Newsreader is named in the design deck. Ask the designer to confirm
      it on the live site.
- [ ] **Changes from the PDF** (see section 5) are acceptable.

## 3. Missing material

- [ ] **Cash Flow Game:** the original phone photo of the session. The site uses the photo cut
      out of the Cash Flow banner, which is slightly soft on phones.
- [ ] Photo of a **Playback Theatre / psychodrama** session.
- [ ] A **landscape corporate** photo for the hero. The current one is portrait.
- [ ] The **logo as SVG**, or a PNG at least 1500 px wide.
- [ ] **Privacy policy** and **terms**. The form collects names, emails and phone
      numbers, so a privacy policy is needed before launch. Its link goes in the footer
      (`components/sections/Footer.tsx`, marked with a comment).

See `docs/photo-inventory.md` for the photos already in use.

## 4. Technical setup (see README)

- [ ] Domain bought and added in Vercel. `NEXT_PUBLIC_SITE_URL` set to it.
- [ ] Resend: domain verified; `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL` and `ENQUIRY_FROM_EMAIL` set.
- [ ] Turnstile: a real widget for the domain. The two test keys replaced.
- [ ] Sanity: project created, CORS origins added, editors invited, webhook set up,
      `SANITY_REVALIDATE_SECRET` the same in both places.
- [ ] `NEXT_PUBLIC_SHOW_SAMPLE_EVENTS` is **not** set in production.
- [ ] Vercel Analytics enabled.
- [ ] After going live:
  - [ ] Send one real enquiry: check both emails arrive and that Reply-To is the visitor.
  - [ ] Add one test programme in Studio and check that it appears; delete it and check
        that it disappears.
  - [ ] Run Lighthouse on the live URL.
  - [ ] Submit `/sitemap.xml` in Google Search Console.
  - [ ] Test the page with Google's Rich Results Test.

## 5. Where the site differs from the design PDF (for the designer)

- **Hero order:** Outbound, Camping, Corporate, Theatre, Cash Flow. This is the brief's
  order, rotated so the design's opening slide (Outbound) comes first.
- **FAQ:** grouped into topics with pills, because the brief has page-wise FAQs and the
  site is one page. The sub-line under the heading changed to match.
- **Cash Flow tile:** shows a real photo of a Cash Flow Game session instead of the
  PDF's plain butter tile (client's request, 7 Dec 2026).
- **Enquiry form fields:** a slightly darker red than the band (#BF321D). The PDF's
  colour did not reach AA contrast for the field text.
- **Small red text on light backgrounds:** uses #C0341F instead of #D43923, for the
  same reason.
- **Menu button over the hero (mobile):** has a dark translucent backing so it stays
  readable over light parts of the photo.
- **Hero height:** 92% of the screen rather than full height, so a little of the next
  section shows and the page loads faster.
