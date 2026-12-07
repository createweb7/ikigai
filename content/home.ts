// Copy for the homepage sections. Sources:
//   FAQ brief  = docs/IKIGAI_Website_Update_FAQs_and_Claude_Prompt.docx (sections 1–5, 7)
//   Founder    = docs/IKIGAI_Founder_and_Lead_Trainer_Profile_Suresh_Ramakrishnan.docx
//   Design     = docs/IKIGAI_One_Page_Website.pdf (approved wording)
import { photos } from "./photos";
import type { LocationId, Photo, ProgrammeId } from "./types";

/* ---------------- Hero: the five highlights (FAQ brief §2) ---------------- */

export type HeroSlide = {
  id: string;
  label: string;
  headline: string;
  /** No photo yet → plain colour tile (design rule). */
  photo?: Photo;
  caption?: string;
  programme: ProgrammeId;
};

// The brief's order (theatre, cash flow, outbound, camping, corporate), rotated so
// the design's opening slide, Outbound, comes first. The slider loops, so the
// sequence is the same; starting at index 0 lets the server render the right photo.
export const heroSlides: HeroSlide[] = [
  {
    id: "outbound",
    label: "Outbound training",
    headline: "Learn, collaborate and grow beyond the classroom.",
    photo: photos.outboundGroupRock,
    caption: "Outbound group, Andhra Pradesh hills",
    programme: "outbound-3day",
  },
  {
    id: "camping",
    label: "Camping",
    headline: "Step into nature. Discover adventure at Aare Base Camp.",
    photo: photos.campGroup,
    programme: "aare-camp",
  },
  {
    id: "corporate",
    label: "Corporate training",
    headline: "Strengthen people. Build effective teams.",
    photo: photos.boardroom,
    programme: "corporate",
  },
  {
    id: "theatre",
    label: "Theatre-based learning",
    headline: "Experience stories. Explore perspectives. Build human connection.",
    photo: photos.theatreStage,
    caption: "Orientation programme, Chennai",
    programme: "theatre",
  },
  {
    id: "cash-flow",
    label: "Cash Flow Game",
    headline: "Experience money decisions through an interactive simulation.",
    photo: photos.cashFlow,
    programme: "cash-flow",
  },
];

export const heroStartIndex = 0;

/* ---------------- Intro: where the circles meet ---------------- */

export const intro = {
  heading: "Strengthen your inner self.",
  lead: "IKIGAI is the Japanese idea of a reason for living. We build learning around it.",
  body: "For 26 years our founder has worked with students, entrepreneurs and corporate teams using games, theatre, the outdoors and honest reflection. People don't sit through an IKIGAI programme. They take part in it.",
  link: { label: "How we teach", href: "#programmes" },
  circles: {
    play: photos.selfie,
    learn: photos.classroom,
    grow: photos.trekker,
    reflect: photos.lamp,
  },
};

/* ---------------- Five ways in (FAQ brief §1: homepage highlights) ---------------- */

export type Highlight = {
  id: string;
  title: string;
  text: string;
  photo?: Photo;
  /** In-page link instead of the enquiry form (Camping → camp section). */
  href?: string;
  programme: ProgrammeId;
  location?: LocationId;
};

export const fiveWaysIn = {
  heading: "Five ways in",
  intro: "Start with what your group needs. Every programme can be run at your venue or ours.",
  items: [
    {
      id: "theatre",
      title: "Theatre-based learning",
      text: "Experience stories. Explore perspectives. Build human connection.",
      photo: photos.theatreStage,
      programme: "theatre",
    },
    {
      id: "outbound",
      title: "Outbound training",
      text: "Three-day residential programmes in Kodaikanal, Bengaluru and Andhra Pradesh.",
      photo: photos.trekker,
      programme: "outbound-3day",
    },
    {
      id: "cash-flow",
      title: "Cash Flow Game",
      text: "Experience money decisions through an interactive simulation.",
      photo: photos.cashFlow,
      programme: "cash-flow",
    },
    {
      id: "camping",
      title: "Camping",
      text: "Step into nature at Aare Base Camp, Nagalapuram.",
      photo: photos.campGroup,
      href: "#camps",
      programme: "aare-camp",
      location: "aare",
    },
    {
      id: "corporate",
      title: "Corporate training",
      text: "Strengthen people. Build effective teams.",
      photo: photos.boardroom,
      programme: "corporate",
    },
  ] satisfies Highlight[],
};

/* ---------------- Nine programme areas (FAQ brief §1) ---------------- */

export const programmeAreas = {
  heading: "Nine programme areas",
  intro: "Inbound programmes come to your premises. Outbound programmes take your group to ours.",
  items: [
    { letter: "A", title: "Inbound & outbound training", text: "At your campus or ours, built around your group.", mode: "Inbound and outbound" },
    { letter: "B", title: "Theatre-based learning", text: "Playback Theatre and psychodrama for teams and classrooms.", mode: "Inbound and outbound" },
    { letter: "C", title: "Game-based learning", text: "Simulations, including the Cash Flow Game.", mode: "Inbound and public sessions" },
    { letter: "D", title: "Corporate & industry training", text: "Leadership, communication and emotional intelligence.", mode: "Inbound and outbound" },
    { letter: "E", title: "Spiritual & inner development", text: "Mindfulness, meditation and reflection.", mode: "Outbound" },
    { letter: "F", title: "Personal & professional development", text: "Personality, time management, first-time managers.", mode: "Inbound and public sessions" },
    { letter: "G", title: "Camping & hiking", text: "Aare Base Camp and guided treks.", mode: "Public camps and private groups" },
    { letter: "H", title: "TQM training", text: "Total Quality Management for factories, in Tamil and English.", mode: "Inbound" },
    { letter: "I", title: "Guest Service Associate training", text: "Grooming, etiquette and guest handling for hotels and retail.", mode: "Inbound" },
  ],
};

/* ---------------- Upcoming programmes: section copy ---------------- */

export const upcomingCopy = {
  heading: "Upcoming programmes",
  intro: "Public programmes anyone can join. Tap Enquire and tell us who's coming. We reply by email.",
  empty: "No public dates are announced right now.",
  privatePrompt: "Want a programme only for your school, college or company?",
  privateLink: "Ask for a private date",
};

/* ---------------- Founder (founder profile) ---------------- */

export const founder = {
  name: "Suresh Ramakrishnan",
  role: "Founder and lead trainer",
  photo: photos.founder,
  // TODO(approval): adapted from his purpose statement in the profile. The design
  // deck says this quote needs Suresh's OK before launch.
  quote:
    "I want to pass on what I have learned to young minds, in entrepreneurship, ideas and execution, marketing, communication and life skills.",
  credentials: [
    { label: "26 years", text: "Advertising, branding, consulting and training" },
    { label: "Loyola College, Chennai", text: "BA Sociology" },
    { label: "Tamil Nadu University", text: "MSc Counselling & Psychotherapy" },
    { label: "IIT Madras and IIT Roorkee", text: "Design Thinking, Visual Communication" },
  ],
};

/* ---------------- Clients (founder profile: engagements) ---------------- */

// TODO(approval): the design deck asks for permission to show these names.
export const clients = {
  heading: "Where we've trained",
  names: [
    "KBR Engineering",
    "Guvi HCL",
    "Ocean Spray Resort",
    "Sathyabama University",
    "Karnavati University",
    "Dr. M.G.R. University",
    "Sairam Medical College",
    "Loyola College",
    "Vels University",
    "MCC",
    "SRM College",
  ],
};
