# Photo inventory

All photos are IKIGAI's own. They were supplied in `~/Downloads/images for ikigai website`
and, for the logo, in `~/Desktop/ikigai`. Each was copied into `assets/photos/` like this:

- auto-rotated, resized to at most 3000 px, re-saved as a progressive JPEG (quality 84)
- all metadata removed (EXIF, GPS)
- the same light grade on every photo: black point +3%, saturation +4%, a touch less blue, so
  the set looks consistent next to the design's colours

No stock and no AI-generated images. The AI banners and collages in `images/` are not used,
apart from the real session photo cut out of the Cash Flow banner (see below).

## Photos (all in `assets/photos/`)

Where each one is used is set in `content/*.ts`; `content/photos.ts` holds the alt text.

| File | Original | Main uses |
|---|---|---|
| `outbound-group-rock-ap-hills.jpg` | `for maha images/hill image.jpg` (a sharper 4123 px original of the earlier home page image) | Hero slide 1, Outbound highlight |
| `theatre-orientation-stage.jpg` | ikigai training academyTa workshop.JPG | Hero slide 2, Theatre-Based Learning, intro circle "Theatre" |
| `cash-flow-game-session.jpg` | cashflow final.jpg.jpeg (in `images/`): only the real photo in the middle was cropped out, none of the banner graphics (approved 7 Dec 2026). Slightly soft. | Hero slide 3, Money Intelligence, intro circle "Games" |
| `aare-waterfall-pool.jpg` | frame: ikigai training academy Join Us for a Nature Camp Near Pichatur.mp4 | Hero slide 4, Aare Base Camp hero, IKIGAI Camps |
| `aare-archery.jpg`, `aare-kayaking.jpg` | frames: the same Pichatur video (it captions "Kayaking at Aare Base Camp") | Aare gallery, IKIGAI Camps |
| `corporate-boardroom-session.jpg` | frame: ikigai training academy ww.mp4 | Hero slide 5, Workplace Behaviour, Corporates audience |
| `ei-session-four-pillars.jpg` | frame from one of IKIGAI's session videos in the same folder | Emotional Intelligence, Moments strip |
| `gsa-discussion-circle.jpg`, `gsa-team-activity.jpg`, `gsa-cup-exercise.jpg`, `gsa-partner-exercise.jpg` | frames: Empowering hospitality Excellence at Ocean Spray 5th and 6th of may 2025 d.mp4 and GSA 18th and 19th.mp4 | Guest Service Associate Training, Hotels audience |
| `college-camp-circle.jpg`, `college-camp-circle-wide.jpg` | frames: ikigai training academyhjk.mp4 (1280 × 720) | College camps, Colleges audience |
| `camp-campfire.jpg`, `trek-forest-path.jpg`, `trek-stream-crossing.jpg` | frames: ikigai training academyInsta video 1–3.mp4 | Aare gallery, IKIGAI Camps, Moments strip |
| `camp-group-campus.jpg` | ikigai training academy IMG20251102063616.jpg | School camps, Schools audience |
| `outbound-trekker-hills.jpg` | ikigai training academy 1.jpg | Corporate outbound (stand-in), intro circle "Outdoors" |
| `classroom-workshop.jpg` | college.jpg | On-campus training, intro circle "Training" |
| `campus-group-hills.jpg` | ikigai training academy12.jpg | Business groups (stand-in) |
| `founder-suresh-classroom.jpg` | founder .jpg (date stamp cropped off) | Founder, About |
| `aare-hills-trek-rest.jpg` | ikigai training academy3.jpg | Aare gallery |
| `corporate-boardroom-training.jpg`, `campus-group-selfie.jpg`, `auditorium-audience.jpg`, `meditation-hall.jpg`, `reflection-lamp.jpg`, `valley-view.jpg`, `orientation-auditorium-wide.jpg`, `campus-tea-reflection.jpg`, `team-roadside-group.jpg`, `corporate-meeting-panorama.jpg` | the earlier set (see git history) | Galleries, the Spiritual area tile, spares |

**Video frames.** For each one the sharpest frame within about ±0.8 s was chosen, cropped
clear of the IKIGAI logo and captions burnt into the videos, given the same grade as the
photos, and stripped of metadata. They are 720p to 1080p, so they are used at moderate sizes.

**Not used:** the AI clip-art for the nine categories in `for maha images`, and the banners in
`for maha images` that duplicate the AI banners in `images/`.

## Added 18 Dec 2026 (from `~/Downloads/files`)

Same processing as above (auto-rotate, max 3000 px, grade, metadata stripped, q84).

| File | Original | Used on |
|---|---|---|
| `cash-flow-game-table.jpg`, `-facilitator`, `-mixed-group`, `-board-play` | `2 cash flow event images/` WhatsApp photos of 25 Oct and 3 Dec 2026 (1600 px) | Cash Flow page hero and gallery. The home hero slide keeps the larger 2400 px banner crop. |
| `corporate-table-activity.jpg`, `corporate-boardroom-wide.jpg`, `corporate-floor-session.jpg` | `1 corporate training videos and photos/` | Emotional Intelligence and Workplace Behaviour galleries |
| `college-talk-podium.jpg`, `college-hall-students.jpg` | `5 college visits/kanika parameshwari college/` (Suresh at the podium; the hall) | On-campus training gallery |
| `gsa-team-group.jpg` | `6 GSA training/WhatsApp Image 2025-05-06 at 8.06.16 PM.jpeg` | GSA gallery |
| `outbound-group-hill.jpg`, `outbound-rope-waterfall.jpg`, `outbound-kayak-group.jpg` | `7 camp/` | Corporate and business-group outbound galleries (stand-ins: the group is not identified) |

**Not used:** `Theatre-Based Learning Ensemble.png`, `Theatre-Based Learning Workshop.png` and the
Cash Flow flyer (`WhatsApp Image 2026-12-15 at 3.07.18 PM.jpeg`): AI-generated imagery. The text of
those flyers matches the two .docx pages, which the site uses. The Aari camp-site photos and the
school-camp photos are not used yet (the school ones duplicate `camp-group-campus.jpg`).

## Brand files (`assets/brand/`)

| File | Source | Use |
|---|---|---|
| `ikigai-logo.png` | `~/Desktop/ikigai/ikigai logo.png` | Header on light backgrounds; the source for the favicon (`app/icon.png`, `app/apple-icon.png`) |
| `ikigai-logo-white.png` | made from the logo: wordmark turned white, flower kept | Header over the hero, footer |
| `ikigai-camps-badge.png` | IKIGAI Camps Outdoor Badge.png | Not used: the design's camp section has no badge |

## Still missing

- **Playback Theatre / psychodrama:** no photo of a session. The theatre page shows a
  labelled placeholder in its gallery.
- **Negotiation Game:** no photo at all. The page uses a labelled placeholder.
- **Corporate outbound** and **business groups (BNI, Rotary):** the pages use related
  outdoor photos as stand-ins.
- **Kodaikanal and Bengaluru:** no photos (they are proposed locations).
- **Photo consent:** several photos show identifiable students and school children. IKIGAI
  should confirm it has consent to publish them.
- **Logo:** only a 492 px PNG exists. An SVG or a large PNG would be sharper.
