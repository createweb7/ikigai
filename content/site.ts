// Site-wide facts. Sources: founder profile, the final developer brief, and contact details
// supplied by the client on 5 Dec 2026 (phone, Instagram, Facebook).

export const site = {
  name: "IKIGAI Training Academy",
  positioning: "Experiential Learning & Life Skills Academy",
  tagline: "Strengthen your inner self",
  supporting: "Learn. Participate. Grow.",
  summary:
    "Experiential learning and life skills through theatre, games, outbound camps and practical training. Chennai, India.",
  email: "suresh260377@gmail.com",
  // From the client's detailed programme pages (Theatre-Based Learning, Cash Flow Game), 18 Dec 2026.
  trainingSpace: {
    name: "IKIGAI training space",
    address: "37A, Old No. 31/1, Puliyur 2nd Main Road, Off Puliyur 1st Lane, Trustpuram, Kodambakkam, Chennai – 600 024",
  },
  phoneDisplay: "+91 95000 16622",
  phoneHref: "tel:+919500016622",
  // TODO(confirm): the brief asks for "the verified official number" for WhatsApp. This is the
  // phone number the client supplied, which also appears on IKIGAI's own videos.
  whatsapp: {
    number: "919500016622",
    message: "Hello IKIGAI, I'd like to know more about your programmes.",
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/ikigai_life_coaching_/" },
    { label: "Facebook", href: "https://www.facebook.com/tentcamps" },
    // Founder's personal profile, from his trainer profile document.
    { label: "LinkedIn", href: "https://www.linkedin.com/in/suresh-ramakrishnan" },
  ],
} as const;

export function whatsappHref(message: string = site.whatsapp.message) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/**
 * Main navigation. Keeps the existing site's six destinations (Programmes, Upcoming,
 * IKIGAI Camps, About, FAQ, Enquire), as the brief requires (Part 3 D).
 * Programmes opens a menu with the nine categories and the 11 pages.
 */
export const nav = [
  { label: "Programmes", href: "/programmes", menu: "programmes" as const },
  { label: "IKIGAI Camps", href: "/camps" },
  { label: "Upcoming", href: "/#upcoming" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/#faq" },
];
