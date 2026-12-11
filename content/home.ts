// Homepage copy. Source: final brief §3 (homepage copy) and Part 3 (existing-site elements to keep).
import { photos } from "./photos";
import type { Photo, ProgrammeId } from "./types";

export type HeroSlide = {
  id: string;
  label: string;
  line: string;
  photo: Photo;
  href: string;
};

/** The five featured highlights (brief §3), also the hero slides. */
export const highlights: (HeroSlide & { text: string; programme: ProgrammeId })[] = [
  {
    id: "outbound",
    label: "Outbound Training",
    line: "Learn, collaborate and grow beyond the classroom.",
    text: "Residential and day programmes for colleges, schools, corporates and business groups.",
    photo: photos.outboundGroupRock,
    href: "/programmes#inbound-outbound",
    programme: "outbound-training-college-students",
  },
  {
    id: "theatre",
    label: "Theatre-Based Learning",
    line: "Experience stories. Explore perspectives. Build human connection.",
    text: "Playback Theatre and experiential theatre for teams and classrooms.",
    photo: photos.theatreStage,
    href: "/programmes/theatre-based-learning",
    programme: "theatre-based-learning",
  },
  {
    id: "cash-flow",
    label: "Cash Flow Game",
    line: "Experience money decisions through an interactive simulation.",
    text: "Money Intelligence through game-based learning.",
    photo: photos.cashFlow,
    href: "/programmes/money-intelligence-cash-flow-game",
    programme: "money-intelligence-cash-flow-game",
  },
  {
    id: "camping",
    label: "Camping",
    line: "Step into nature. Discover outdoor experiences at Aare Base Camp.",
    text: "Waterfalls, a moderate trek, a campfire and a night in a tent.",
    photo: photos.aareWaterfall,
    href: "/camps/aare-base-camp",
    programme: "aare-base-camp",
  },
  {
    id: "corporate",
    label: "Corporate Training",
    line: "Strengthen people. Build effective teams.",
    text: "Emotional intelligence, workplace behaviour and team development.",
    photo: photos.boardroomSession,
    href: "/programmes#corporate-industry",
    programme: "emotional-intelligence-training",
  },
];

export const hero = {
  kicker: "Experiential Learning & Life Skills Academy",
  // Rendered as two lines; the second in italic.
  headline: ["Learn beyond the classroom.", "Grow beyond your limits."],
  lead: "Experiential learning through theatre, games, outdoor camps and practical training.",
  audiences: ["Schools", "Colleges", "Corporates", "Business Groups"],
  primary: { label: "Explore programmes", href: "/programmes" },
  secondary: { label: "Plan a training programme" },
};

/** Proof points: each is a fact from the brief or the founder profile. */
export const proof = [
  { value: "26", unit: "years", text: "of training and facilitation experience" },
  { value: "9", unit: "areas", text: "of learning, from theatre to TQM" },
  { value: "11", unit: "programmes", text: "each with its own detailed page" },
  { value: "5", unit: "audiences", text: "from school students to hotel teams" },
];

export const intro = {
  heading: "Learning that goes beyond listening",
  body: [
    "At IKIGAI, learning is not limited to classrooms, presentations or lectures. We create experiences where people participate, collaborate, explore challenges, discover their strengths and learn through action.",
    "Our programmes combine Theatre-Based Learning, Game-Based Learning, Outbound Training and structured behavioural development.",
  ],
  // "Learning through experience" (brief §3). Kept with the logo's overlapping circles.
  experiences: [
    { id: "theatre", title: "Theatre", words: "Express. Listen. Understand. Connect.", photo: photos.theatreStage },
    { id: "games", title: "Games", words: "Play. Decide. Negotiate. Learn.", photo: photos.cashFlow },
    { id: "outdoors", title: "Outdoors", words: "Participate. Collaborate. Lead.", photo: photos.trekker },
    { id: "training", title: "Training", words: "Reflect. Develop. Apply.", photo: photos.classroom },
  ],
};

export const upcomingCopy = {
  heading: "Upcoming programmes",
  intro: "Public programmes anyone can join. Tap Enquire and tell us who's coming. We reply by email.",
  empty: "No public dates are announced right now.",
  privatePrompt: "Want a programme only for your school, college or company?",
  privateLink: "Ask for a private date",
};

export const finalCta = {
  heading: "Let's design a learning experience for your group.",
  lead: "Tell us about your institution, organisation or group. We will work with you to identify a suitable programme, format and learning objective.",
};

// TODO(approval): the design deck asks for permission to show these names. Source: founder profile.
export const clients = {
  heading: "Where we've trained",
  intro: "Organisations and institutions Suresh Ramakrishnan has worked with.",
  names: [
    "KBR Engineering",
    "Ocean Spray Resort",
    "GUVI HCL",
    "Sathyabama University",
    "Karnavati University",
    "Sairam Medical College",
    "Loyola College",
    "Vels University",
    "MCC College",
    "SRM College",
  ],
};
