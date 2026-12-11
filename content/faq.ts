// General FAQs. Source: final brief §9 (Home page, About IKIGAI, Contact page).
// Programme-specific FAQs live with each programme (content/programmes.ts) and the camp
// (content/camps.ts). "How soon will you respond?" is left out until the team agrees a
// response time (brief §9); see docs/launch-checklist.md.
import type { FaqTopic } from "./types";

export const faqCopy = {
  heading: "Questions people ask first",
  intro: "Each programme and camp page has its own detailed questions too.",
};

export const faqTopics: FaqTopic[] = [
  {
    id: "general",
    label: "General",
    items: [
      {
        q: "What is IKIGAI Training Academy?",
        a: "An experiential learning and human development organisation combining theatre, games, outdoor experiences and behavioural training.",
      },
      {
        q: "What programmes do you offer?",
        a: "Theatre-based learning, school and college camps, corporate and business-group outbound training, on-campus programmes, corporate training, GSA, workplace behaviour, negotiation games and money-intelligence learning.",
      },
      {
        q: "Who can participate?",
        a: "Schools, colleges, corporates, industries, business groups, hotels, resorts and individuals joining public programmes.",
      },
      {
        q: "Do you offer programmes for individuals and organisations?",
        a: "Yes. Public programmes are open to individuals; customised programmes are available for organisations and institutions.",
      },
      {
        q: "Where are programmes conducted?",
        a: "At client premises, outdoor venues, residential locations or announced public programme venues, depending on the programme.",
      },
      {
        q: "How can I enquire or register?",
        a: "Use the enquiry form or WhatsApp. Each programme page has its own enquiry form.",
      },
    ],
  },
  {
    id: "about",
    label: "About IKIGAI",
    items: [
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
        a: "The IKIGAI team and relevant trainers or facilitators, depending on the programme.",
      },
      {
        q: "Can programmes be customised?",
        a: "Yes. Organisational programmes can be tailored to objectives, participant profiles, duration and venue.",
      },
    ],
  },
  {
    id: "contact",
    label: "Enquiries",
    items: [
      {
        q: "How can I contact IKIGAI?",
        a: "Use the enquiry form, WhatsApp, or the phone number and email shown on this page.",
      },
      {
        q: "What should I include in an enquiry?",
        a: "Your name, organisation, programme, participant count, preferred dates, location and requirements.",
      },
      {
        q: "Can I enquire for a school, college or company?",
        a: "Yes. Include the institution or organisation and your role.",
      },
      {
        q: "Is anything booked or paid online?",
        a: "No. An enquiry is not a booking. We reply by email with a programme idea, dates and a quote.",
      },
    ],
  },
];
