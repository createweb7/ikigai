// FAQs. Source: FAQ brief §7 (page-wise FAQs), grouped into topics because the
// site is one page. "General" uses the design's wording for the questions.
//
// Left out on purpose until IKIGAI confirms the facts (FAQ brief §9):
// tents and bedding, washrooms, camp safety arrangements, rain policy,
// cancellation / transfer / refunds, certificates, response time, live seat
// availability. They are listed in docs/launch-checklist.md.
import type { FaqTopic } from "./types";

export const faqCopy = {
  heading: "Questions people ask first",
  intro: "Pick a topic for answers about a specific programme.",
};

export const faqTopics: FaqTopic[] = [
  {
    id: "general",
    label: "General",
    items: [
      {
        q: "Who can take part?",
        a: "Corporates, schools, colleges, factory teams, hospital teams, hospitality and retail staff, and individuals joining our public programmes.",
      },
      {
        q: "Do you work with individuals as well as organisations?",
        a: "Yes. Public programmes are open to individuals. Customised programmes are available for organisations and institutions.",
      },
      {
        q: "Where are programmes held?",
        a: "At your premises, at outdoor and residential venues, or at the announced venue of a public programme, depending on the programme.",
      },
      {
        q: "Can a programme be customised for our team?",
        a: "Yes. Programmes for organisations are tailored to your objectives, participant profile, duration and venue.",
      },
      {
        q: "How do I enquire or register?",
        a: "Use the enquiry form on this page. Tell us the programme, how many people and your preferred dates, and we reply by email. Nothing is booked or paid online.",
      },
    ],
  },
  {
    id: "about",
    label: "About IKIGAI",
    items: [
      {
        q: "What is IKIGAI Training Academy?",
        a: "An experiential learning and human development organisation combining theatre, games, outdoor experiences and behavioural training.",
      },
      {
        q: "What does IKIGAI mean?",
        a: "IKIGAI is a Japanese concept commonly associated with purpose and a reason for living. The academy takes it as inspiration for meaningful learning and personal growth.",
      },
      {
        q: "What makes IKIGAI different?",
        a: "Our approach emphasises participation and experience through theatre, games, outdoor activities, reflection and practical learning.",
      },
      {
        q: "Who facilitates the programmes?",
        a: "The IKIGAI team and the relevant trainers or facilitators, depending on the programme.",
      },
    ],
  },
  {
    id: "camp",
    label: "Aare Base Camp",
    items: [
      {
        q: "Where is Aare Base Camp?",
        a: "At Aare Village, Nagalapuram, Andhra Pradesh. We share the exact meeting point when we reply to your enquiry.",
      },
      {
        q: "How do I reach the camp?",
        a: "The suggested route from Chennai is Red Hills, Periyapalayam, Uthukottai, Pichatur and Aare Village.",
      },
      {
        q: "What is the camping fee?",
        a: "₹1,800. Ask us what it includes when you enquire.",
      },
      { q: "What is the check-in time?", a: "4:00 PM on Day 1." },
      {
        q: "Is trekking included?",
        a: "Yes. Day 2 includes a moderate trek to the waterfalls, subject to local conditions and safety guidance.",
      },
      { q: "Is a guide available?", a: "Yes. An experienced guide is with the group on the trail." },
      {
        q: "Are meals provided?",
        a: "The plan includes dinner on Day 1, tea and breakfast on Day 2, and lunch after the trek. Ask us about dietary needs when you enquire.",
      },
      {
        q: "Is the camp suitable for children or senior citizens?",
        a: "It depends on age, health, mobility and trek conditions. Please enquire before you register.",
      },
      {
        q: "Is smoking or alcohol allowed?",
        a: "No. Smoking and alcohol are strictly prohibited during the camp.",
      },
    ],
  },
  {
    id: "outbound",
    label: "Outbound training",
    items: [
      {
        q: "What is outbound training?",
        a: "Outdoor, away-from-work experiences, activities and facilitated reflection that support team and individual learning.",
      },
      {
        q: "Which locations are available?",
        a: "Kodaikanal, Bengaluru and Andhra Pradesh. We confirm the venue for each programme.",
      },
      {
        q: "Is the programme residential?",
        a: "The three-day programme is residential. Other formats can be discussed.",
      },
      {
        q: "What does a day look like?",
        a: "6:00 AM dynamic meditation, 8:00 AM breakfast, 9:00 AM sessions begin, 11:30 AM tea, 1:00 PM lunch, 4:00 PM tea, 5:00 PM sessions end, 7:00 PM campfire and 8:30 PM dinner.",
      },
      {
        q: "Does it include trekking?",
        a: "It may include mild trekking and outdoor activities, depending on the venue, the weather and the group.",
      },
      {
        q: "Can you customise it for our team?",
        a: "Yes, according to group size, objectives, duration and location.",
      },
      {
        q: "What should participants bring?",
        a: "We share a checklist before the programme. It depends on the venue and the activities.",
      },
      {
        q: "Are transport and accommodation included?",
        a: "They depend on the venue and are set out in your quotation.",
      },
    ],
  },
  {
    id: "theatre",
    label: "Playback Theatre",
    items: [
      {
        q: "What is Playback Theatre?",
        a: "An interactive form of improvisational theatre. People share stories and moments from their lives, and trained performers bring them to life on the spot. It creates a space for listening, expression, empathy and connection.",
      },
      {
        q: "Do participants need acting experience?",
        a: "No. Workshops need no prior acting experience unless a programme says otherwise.",
      },
      {
        q: "Who can attend?",
        a: "Corporates, schools, colleges, educators, teams and public participants.",
      },
      {
        q: "Is it a performance or training?",
        a: "It can be a facilitated theatre experience, a learning workshop or a performance, depending on the programme.",
      },
      {
        q: "How long is the programme?",
        a: "The proposed format is two days. The exact schedule depends on whether it is residential.",
      },
      { q: "Can it be held on our campus?", a: "Yes, if the venue is suitable." },
      {
        q: "Can individuals join?",
        a: "Yes, when a public workshop is listed under Upcoming programmes.",
      },
      {
        q: "Do I have to share personal stories?",
        a: "No. Sharing is always voluntary, and the facilitator explains the boundaries at the start.",
      },
    ],
  },
  {
    id: "cash-flow",
    label: "Cash Flow Game",
    items: [
      {
        q: "What is the Cash Flow Game?",
        a: "An interactive financial learning simulation where participants make decisions in game-based money and life scenarios.",
      },
      {
        q: "Do I need financial knowledge?",
        a: "No. Introductory sessions need no prior financial expertise.",
      },
      {
        q: "Is it financial or investment advice?",
        a: "No. It is a learning experience, not personal investment advice.",
      },
      {
        q: "Who can take part?",
        a: "Individuals, students, entrepreneurs, professionals and corporate groups, depending on the session.",
      },
      {
        q: "How long does it take?",
        a: "It depends on group size and the format. We confirm it for each session.",
      },
      {
        q: "Can an organisation request a private session?",
        a: "Yes. Organisations and institutions can enquire about customised sessions.",
      },
      {
        q: "Can I join on my own?",
        a: "Yes, when a public session is listed under Upcoming programmes.",
      },
    ],
  },
  {
    id: "corporate",
    label: "Corporate, TQM & GSA",
    items: [
      {
        q: "Which corporate programmes are available?",
        a: "Behavioural development, leadership, team building, communication, emotional intelligence, experiential learning and customised topics.",
      },
      {
        q: "What is inbound training?",
        a: "A programme held at your own premises or your institution's venue.",
      },
      {
        q: "Can you train factory employees and supervisors?",
        a: "Yes. Topics can include workplace behaviour, discipline, communication, teamwork, safety awareness, quality and accountability.",
      },
      {
        q: "Do you train hospital and retail staff?",
        a: "Yes. Programmes can be customised for hospital teams and customer-facing retail staff.",
      },
      {
        q: "What does TQM stand for, and is it offered in Tamil?",
        a: "Total Quality Management. It is offered in Tamil and English, for factory employees, supervisors, manufacturing and operations teams.",
      },
      {
        q: "What is GSA training?",
        a: "Guest Service Associate training for guest-facing staff in hotels, resorts and retail showrooms: grooming, guest service, communication, customer handling, etiquette, teamwork and workplace discipline. It works for new recruits and existing staff.",
      },
      {
        q: "How are fees calculated?",
        a: "Fees depend on scope, duration, group size, location and customisation. Send an enquiry for a proposal.",
      },
      {
        q: "How do we request a proposal?",
        a: "Share your organisation, participant profile, objectives, preferred dates and location in the enquiry form.",
      },
    ],
  },
];
