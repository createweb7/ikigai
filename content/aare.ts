// Aare Base Camp. Source: FAQ brief §3 and the design PDF.
// Not yet confirmed by IKIGAI (do not add until it is): whether the fee is per
// person, inclusions, meeting point / map pin, tents, washrooms, safety,
// rain and cancellation policy. See docs/launch-checklist.md.
import { photos } from "./photos";

export const aare = {
  id: "camps",
  kicker: "IKIGAI Camps",
  heading: "Aare Base Camp",
  lead: "Waterfalls, a moderate trek, a campfire and home-cooked food. One night in Aare Village, Nagalapuram.",
  cta: "Enquire about the camp",
  photo: photos.aareHills,
  facts: [
    { label: "Where", value: "Aare Village, Nagalapuram", note: "Andhra Pradesh" },
    { label: "How long", value: "2 days, 1 night" },
    { label: "Check-in", value: "4:00 PM, Day 1" },
    // The brief asks to confirm whether ₹1,800 is per person and what it includes.
    { label: "Fee", value: "₹1,800", note: "Inclusions to be confirmed", noteTone: "alert" as const },
  ],
  pitch: {
    heading: "A weekend that resets you",
    text: "Leave the routine in Chennai. Trek to the falls, sit by the fire, eat home-cooked food and sleep in a tent in the hills.",
  },
  highlights: [
    { title: "Waterfalls", text: "The highlight of Day 2." },
    { title: "Moderate trekking", text: "To the falls and back." },
    { title: "Experienced guide", text: "With you on the trail." },
    { title: "Home-cooked food", text: "Dinner, breakfast and lunch." },
    { title: "Permissions handled", text: "Required permissions for the activities on the plan." },
    { title: "Safety first", text: "Safety-focused arrangements and a briefing on arrival." },
  ],
  plan: {
    heading: "The plan",
    days: [
      {
        title: "Day 1",
        items: [
          { time: "4:00 PM", text: "Check-in, welcome drink, briefing, tents and team games" },
          { time: "6:00 PM", text: "Campfire" },
          { time: "8:00 PM", text: "Dinner" },
          { time: "9:00 PM", text: "Night walk, stargazing if the sky is clear" },
          { time: "10:00 PM", text: "Lights out in the tents" },
        ],
      },
      {
        title: "Day 2",
        items: [
          { time: "7:00 AM", text: "Tea" },
          { time: "8:00 AM", text: "Breakfast" },
          { time: "9:00 AM", text: "Trek to the waterfalls" },
          { time: "2:00 PM", text: "Back at camp for lunch" },
          { time: "3:00 PM", text: "Sharing circle, then leave for Chennai" },
        ],
      },
    ],
  },
  route: {
    heading: "Getting there",
    text: "Suggested route from Chennai. We share the exact meeting point when we reply to your enquiry.",
    stops: [
      { name: "Red Hills", note: "Chennai" },
      { name: "Periyapalayam" },
      { name: "Uthukottai" },
      { name: "Pichatur", note: "Andhra Pradesh" },
      { name: "Aare Village", note: "Base camp" },
    ],
  },
  rule: { label: "Camp rule", text: "Smoking and alcohol are not allowed at any time during the camp." },
};
