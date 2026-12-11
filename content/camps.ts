// Camp locations. Source: final brief §6 (directory and Aare content) and Part 3 B (the existing
// website's Aare positioning, six highlights and itinerary, which must be kept).
// Publish a location in full only after IKIGAI confirms venue access and operations (brief §6).
// Aari Falls is held back until IKIGAI confirms it is a separate place: docs/launch-checklist.md.
import { photos } from "./photos";
import type { FaqItem, LocationId, Photo } from "./types";

export type CampLocation = {
  slug: string;
  name: string;
  place: string;
  /** available = has a full page; proposed = venue still being confirmed */
  status: "available" | "proposed";
  summary: string;
  photo?: Photo;
  locationId: LocationId;
};

export const campLocations: CampLocation[] = [
  {
    slug: "aare-base-camp",
    name: "Aare Base Camp",
    place: "Aare Village, Nagalapuram, Andhra Pradesh",
    status: "available",
    summary: "Waterfalls, a moderate trek, a campfire and home-cooked food. One night in Aare Village, Nagalapuram.",
    photo: photos.aareWaterfall,
    locationId: "aare",
  },
  {
    slug: "kodaikanal",
    name: "Kodaikanal",
    place: "Tamil Nadu",
    status: "proposed",
    summary: "Proposed location for residential outbound training and outdoor learning. The venue and activities are confirmed for each programme.",
    locationId: "kodaikanal",
  },
  {
    slug: "bengaluru",
    name: "Bengaluru",
    place: "Karnataka",
    status: "proposed",
    summary: "Proposed location for outbound training. The venue, travel arrangements and facilities are confirmed for each programme.",
    locationId: "bengaluru",
  },
];

export const campsCopy = {
  heading: "IKIGAI Camps",
  intro:
    "Step away from routine and reconnect with nature. Our camps combine outdoor living, guided trekking, waterfalls, campfire activities and shared group experiences, for public camps and private groups.",
};

export const aare = {
  slug: "aare-base-camp",
  name: "Aare Base Camp",
  place: "Aare Village, Nagalapuram, Andhra Pradesh",
  headline: "A weekend that resets you",
  lead: "Leave the routine in Chennai. Trek to the falls, sit by the fire, eat home-cooked food and sleep in a tent in the hills.",
  intro:
    "Spend quality time with friends and family. Escape the everyday routine and enjoy a refreshing outdoor experience at Aare Base Camp. Discover waterfalls, enjoy a moderate trek, take part in group activities and experience home-cooked food in a natural setting.",
  hero: photos.aareWaterfall,
  facts: [
    { label: "Where", value: "Aare Village, Nagalapuram", note: "Andhra Pradesh" },
    { label: "Duration", value: "2 days, 1 night", note: "Check-in 4:00 PM on Day 1" },
    // TODO(confirm): the brief asks whether ₹1,800 is per person and what it includes.
    { label: "Fee", value: "₹1,800", note: "Basis and inclusions to be confirmed" },
    { label: "Groups", value: "Public camps and private groups", note: "Friends and family, or your own group" },
  ],
  highlights: [
    { title: "Waterfalls", text: "The highlight of Day 2." },
    { title: "Moderate trekking", text: "To the falls and back." },
    { title: "Experienced guide", text: "With you on the trail." },
    { title: "Home-cooked food", text: "Dinner, breakfast and lunch." },
    { title: "Permissions handled", text: "Required permissions for the activities on the plan." },
    { title: "Safety first", text: "Safety-focused arrangements and a briefing on arrival." },
  ],
  itinerary: [
    {
      day: "Day 1",
      items: [
        { time: "4:00 PM", text: "Check-in, welcome drink, briefing, tents and team games" },
        { time: "6:00 PM", text: "Campfire" },
        { time: "8:00 PM", text: "Dinner" },
        { time: "9:00 PM", text: "Night walk; stargazing if the sky is clear" },
        { time: "10:00 PM", text: "Lights out in the tents" },
      ],
    },
    {
      day: "Day 2",
      items: [
        { time: "7:00 AM", text: "Tea" },
        { time: "8:00 AM", text: "Breakfast" },
        { time: "9:00 AM", text: "Trek to the waterfalls" },
        { time: "2:00 PM", text: "Back at camp for lunch" },
        { time: "3:00 PM", text: "Sharing circle, then leave for Chennai" },
      ],
    },
  ],
  route: ["Red Hills", "Periyapalayam", "Uthukottai", "Pichatur", "Aare Village"],
  routeNote: "Suggested route from Chennai. The meeting point and directions are confirmed before departure.",
  rule: "Smoking and alcohol are strictly prohibited during the camp.",
  // Shown honestly as "confirmed with you before you book" until IKIGAI supplies the details.
  toConfirm: [
    "Meeting point and map pin",
    "Tents, bedding and washrooms",
    "Safety, first-aid and emergency arrangements",
    "Menu and dietary options",
    "Weather, cancellation and refund policy",
  ],
  gallery: [photos.aareWaterfall, photos.aareArchery, photos.aareKayaking, photos.aareHills, photos.campfire, photos.trekPath],
  faqs: [
    { q: "Where is Aare Base Camp?", a: "At Aare Village, Nagalapuram, in Andhra Pradesh." },
    {
      q: "How do I reach the camp?",
      a: "The suggested route is Red Hills, Periyapalayam, Uthukottai, Pichatur and Aare Village. The meeting point and directions are confirmed before departure.",
    },
    { q: "What is the camping fee?", a: "₹1,800. We confirm what the fee covers when you enquire." },
    { q: "What time is check-in?", a: "4:00 PM on Day 1." },
    { q: "Is trekking included?", a: "Yes. Day 2 includes a moderate trek to the waterfalls, subject to local conditions and safety guidance." },
    {
      q: "Are meals provided?",
      a: "The plan includes dinner on Day 1, tea and breakfast on Day 2, and lunch after the trek. The menu and dietary options are confirmed when you enquire.",
    },
    {
      q: "Is the camp suitable for children or senior citizens?",
      a: "Suitability depends on age, health, mobility and trek conditions. Please enquire before registering.",
    },
    { q: "Is smoking or alcohol allowed?", a: "No. Smoking and alcohol are prohibited during the camp." },
  ] satisfies FaqItem[],
  seo: {
    title: "Aare Base Camp, Nagalapuram: weekend nature camp near Chennai",
    description:
      "A two-day camp at Aare Village, Nagalapuram (Andhra Pradesh): a moderate trek to the waterfalls, campfire, night walk and home-cooked food. Public camps and private groups.",
  },
};
