# IKIGAI Training Academy website

The website of IKIGAI Training Academy (Chennai), an experiential learning and life skills
academy. Pages:

- **Home** (`/`): hero slider, the four ways of learning, five featured highlights, who we
  work with, the nine programme areas, IKIGAI Camps, Upcoming, founder, FAQ, enquiry.
- **Programmes** (`/programmes`): the nine areas, with the 11 programme pages beneath them.
- **11 programme pages** (`/programmes/<slug>`): one template, content in `content/programmes.ts`.
- **IKIGAI Camps** (`/camps`) and **Aare Base Camp** (`/camps/aare-base-camp`).
- **About and the founder** (`/about`).

Gallery and the Programme Calendar come next, after the design is approved.

There is no booking and no payment. Every page ends with the same enquiry form; each
Enquire button scrolls to it and pre-selects the programme, place or audience. A floating
WhatsApp button opens a chat with IKIGAI.

- **Framework:** Next.js 16 (App Router, TypeScript), React 19, Tailwind CSS 4.
- **Enquiries:** a Server Action validates with Zod, checks Cloudflare Turnstile, then
  sends two emails through Resend: one to IKIGAI and an auto-reply to the visitor.
- **Upcoming programmes:** edited in Sanity Studio at `/studio`. If Sanity is not
  connected or not reachable, the site falls back to `content/upcoming.ts`.
- **Hosting:** Vercel, with Vercel Web Analytics.

## Run it locally

You need Node.js 20.9 or newer.

```sh
npm install
cp .env.example .env.local   # then fill in what you have (see below)
npm run dev                  # http://localhost:3000
```

Without any keys, the site still runs locally:

- Enquiries are printed in the terminal instead of being emailed.
- Turnstile uses Cloudflare's test keys, which always pass.
- Upcoming shows the dates in `content/upcoming.ts`. That list is empty until real dates
  are confirmed. To check the layout with the design's sample rows, set
  `NEXT_PUBLIC_SHOW_SAMPLE_EVENTS=1`.

Other commands: `npm run build` (production build), `npm start` (serve that build) and
`npm run lint`.

## Environment variables

Put real values in `.env.local` for local work. It is git-ignored. On Vercel, add the same keys under
**Project → Settings → Environment Variables**. `.env.example` lists every key.

| Key | Needed in production | What it is and where to get it |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | The public address with no trailing slash, e.g. `https://ikigai.example`. Used for the canonical URL, sitemap, Open Graph and structured data. If it is missing on Vercel, the Vercel production URL is used. |
| `RESEND_API_KEY` | Yes | [resend.com](https://resend.com) → API Keys → create a key with "Sending access". |
| `ENQUIRY_TO_EMAIL` | Yes | The inbox that receives enquiries. Comma-separate for more than one. |
| `ENQUIRY_FROM_EMAIL` | Yes | The sender, on a domain verified in Resend, e.g. `IKIGAI Website <enquiries@ikigai.example>`. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Yes | Cloudflare dashboard → Turnstile → add a widget for your domain → **Site key**. |
| `TURNSTILE_SECRET_KEY` | Yes | The same Turnstile widget → **Secret key**. |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | For the CMS | [sanity.io/manage](https://www.sanity.io/manage) → your project → Project ID. |
| `NEXT_PUBLIC_SANITY_DATASET` | For the CMS | Usually `production`. |
| `SANITY_REVALIDATE_SECRET` | For the CMS | Any long random string, e.g. from `openssl rand -hex 32`. Use the same value in the Sanity webhook. |
| `NEXT_PUBLIC_SHOW_SAMPLE_EVENTS` | **Never** | `1` shows the design's sample programmes for layout checks. Leave it empty in production. |

If the email keys or the Turnstile secret are missing in production, the form does not
pretend to work. It shows an error that gives the IKIGAI email address.

## Deploy on Vercel

1. Push this folder to a GitHub, GitLab or Bitbucket repository.
2. In Vercel, choose **Add New → Project** and import the repository. The framework
   preset is detected as Next.js. Keep the default build settings.
3. Add the environment variables above for **Production** (and **Preview** if you want
   working forms on preview links).
4. Deploy. Then open **Settings → Domains**, add the IKIGAI domain and follow the DNS
   instructions. Set `NEXT_PUBLIC_SITE_URL` to that domain and redeploy.
5. Turn on analytics under **Analytics → Enable**. The page only loads the analytics
   script on Vercel.
6. Finish the three services below, then work through `docs/launch-checklist.md`.

### Resend (enquiry emails)

1. In Resend, open **Domains → Add domain** and add the site's domain, or a subdomain
   such as `mail.ikigai.example`.
2. Add the DNS records Resend shows (SPF, DKIM, and optionally DMARC) at your DNS
   provider. Wait until the domain shows **Verified**.
3. Set `ENQUIRY_FROM_EMAIL` to an address on that domain and `ENQUIRY_TO_EMAIL` to the
   inbox IKIGAI reads.
4. Send a test enquiry from the live site. IKIGAI should get the enquiry, with
   **Reply-To** set to the visitor, and the visitor should get the auto-reply.

### Cloudflare Turnstile (spam protection)

1. In Cloudflare, open **Turnstile → Add widget**. Add the production domain, plus
   `localhost` if you want to test real keys locally. Choose **Managed** mode.
2. Copy the site key and secret key into the two Turnstile variables.

The form also has a hidden honeypot field. Bots that fill it in get a success message,
but nothing is sent.

### Sanity (Upcoming programmes)

1. Create a project at [sanity.io/manage](https://www.sanity.io/manage), or run
   `npx sanity@latest init --bare` and copy the project ID. Use the dataset `production`.
2. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`.
3. **Allow the Studio's address:** in the project's **API → CORS origins**, add
   `http://localhost:3000` and the production URL, both with **Allow credentials** ticked.
4. **Invite editors:** in **Members**, invite the people who will add programmes.
5. **Webhook for instant updates:** in **API → Webhooks → Create webhook**:
   - URL: `https://<your-domain>/api/revalidate`
   - Dataset: `production`
   - Trigger on: Create, Update, Delete
   - Filter: `_type == "programme"`
   - Projection: `{_type}`
   - HTTP method: POST
   - Secret: the value of `SANITY_REVALIDATE_SECRET`

   Without the webhook, changes still appear within about an hour.
6. Open `https://<your-domain>/studio`, sign in, and add programmes.

#### Adding a programme

In `/studio`, choose **Programme → Create** and fill in:

- **Title, category, start date.** The end date is optional, or give a duration label
  such as "One night".
- **Location** and an optional location detail.
- **Short description:** one or two sentences.
- **Fee:** optional. Only enter a confirmed amount such as `₹1,800`, or text such as
  "Fee on enquiry".
- **Status:** upcoming, full, postponed or cancelled. Full, postponed and cancelled rows
  show a label. Cancelled rows have no Enquire button.
- **Image:** optional. It is only used in search results, and it needs alt text.
- **Enquiry form programme / location:** what the row's Enquire button pre-selects.

Programmes whose dates have passed (by India time) disappear automatically. The
section re-reads Sanity at least every hour, or straight away when the webhook fires.

If Sanity is down or not set up, the section shows `content/upcoming.ts` instead. Keep
that file roughly in step, or leave it empty.

## Editing content without the CMS

Everything except Upcoming lives in typed files in `content/`:

| File | What it holds |
|---|---|
| `content/site.ts` | Name, email, phone, WhatsApp, social links, main menu |
| `content/home.ts` | Hero and the five highlights, proof points, intro, Upcoming wording, clients |
| `content/categories.ts` | The nine programme areas (A to I) |
| `content/programmes.ts` | The 11 programme pages: copy, audiences, outcomes, facts, FAQs, photos, SEO |
| `content/audiences.ts` | "Who we work with": the five audiences and their programmes |
| `content/camps.ts` | Camp locations, and the Aare Base Camp page (facts, itinerary, route, FAQs) |
| `content/founder.ts` | Founder profile and About IKIGAI |
| `content/faq.ts` | General FAQ topics (programme and camp FAQs live with them) |
| `content/enquiry.ts` | Form options (audiences, programmes, locations) and form wording |
| `content/photos.ts` | Every photo used, with its alt text and crop position |

A new programme page: add an entry to `content/programmes.ts` (its slug to
`ProgrammeSlug` in `content/types.ts` and a label to `programmeLabels` in
`content/enquiry.ts`). The page, menu, sitemap and form option follow from that.

Rule for all copy: only facts IKIGAI has confirmed. Open questions are collected in
`docs/launch-checklist.md`, not filled in with guesses.

## Photos

Only IKIGAI's own photos are used. They live in `assets/photos/`, and the originals are
listed in `docs/photo-inventory.md`. Never use stock or AI-generated images. The files
in `images/` are AI banners and are not used, nor committed.

To replace or add a photo:

1. Export a JPEG of at least 2000 px on the long side, with the date stamp cropped off.
   Remove location data, for example with `exiftool -gps:all= photo.jpg`.
2. Put it in `assets/photos/` with a descriptive kebab-case name.
3. Import it in `content/photos.ts` and give it real alt text, describing what is in
   the photo. Adjust `position` if the crop cuts off faces.
4. Point the section in `content/*.ts` at it.

Next.js resizes the photos and serves them as AVIF or WebP. Where a page has no suitable
photo yet, a labelled sand-coloured tile ("Photo to come. …") with the three circles is
shown instead (`photoNeeded` in `content/programmes.ts`).

## Project layout

```
app/
  layout.tsx               fonts, root metadata, analytics
  globals.css              design tokens (@theme) and base styles
  (site)/layout.tsx        header, footer, WhatsApp button, enquiry pre-fill provider
  (site)/page.tsx          home page
  (site)/programmes/       index and [slug] (the 11 programme pages)
  (site)/camps/            directory and [slug] (Aare Base Camp)
  (site)/about/            About IKIGAI and the founder
  actions/enquiry.ts       Server Action for the form
  api/revalidate/route.ts  Sanity webhook
  studio/[[...tool]]/      embedded Sanity Studio
  sitemap.ts, robots.ts, opengraph-image.jpg, icon.png, apple-icon.png
  fonts/                   self-hosted, trimmed Fraunces (see its README)
components/home/           home page sections, hero slider, audience tabs, Upcoming
components/page/           parts shared by inner pages: breadcrumbs, page hero, facts, gallery, FAQ
components/layout/         header with the Programmes menu, footer, WhatsApp button
components/enquiry/        the enquiry form and the pre-fill context
components/faq/            FAQ accordion and topic pills
components/ui/             logo, buttons, headings, photo tile, Enquire link
content/                   typed copy and data (fallback for Upcoming)
lib/                       form schema, Turnstile, Upcoming query, page metadata
sanity/                    Sanity env and the "programme" schema
assets/                    approved photos and brand files
docs/                      briefs, founder profile, photo inventory, launch checklist
```

## Quality checks done

- **Lighthouse (mobile), local production build, 12 Dec 2026:** Performance 91 to 97,
  Accessibility, Best Practices and SEO 100 on every page (home, programmes index, a
  programme page, camps, Aare, about). CLS 0, TBT about 0 ms.
- **Layout:** checked at 390, 768 and 1440 px, with no horizontal scrolling.
- **Keyboard and screen readers:** visible focus everywhere; the hero can be paused and
  moved with the arrow keys; the Programmes menu, mobile menu and FAQ use real buttons
  with `aria-expanded`; audience tabs follow the ARIA tabs pattern; form errors are
  announced; reduced-motion settings stop the slideshow.
- **Structured data:** EducationalOrganization, FAQPage and Events on the home page;
  Service, FAQPage and BreadcrumbList on programme pages; Campground on Aare; Person on About.
- Unknown programme or camp URLs return a real 404.

## Known notes

- `npm audit` reports issues in packages that only the Sanity Studio's build tooling
  uses, not the public site's runtime. `npm audit fix --force` would downgrade Sanity,
  so it has not been run. Re-check after Sanity updates.
- Studio URLs (`/studio/...`) are rendered on request. Everything else is
  pre-rendered.
