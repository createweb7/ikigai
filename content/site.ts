// Site-wide facts. Sources: design PDF, founder profile, and contact details
// supplied by the client on 5 Dec 2026 (phone, Instagram, Facebook).

export const site = {
  name: "IKIGAI Training Academy",
  tagline: "Strengthen your inner self",
  summary: "Experiential learning through theatre, games and the outdoors. Chennai, India.",
  email: "suresh260377@gmail.com",
  phoneDisplay: "+91 95000 16622",
  phoneHref: "tel:+919500016622",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/ikigai_life_coaching_/" },
    { label: "Facebook", href: "https://www.facebook.com/tentcamps" },
    // Founder's personal profile, from his trainer profile document.
    { label: "LinkedIn", href: "https://www.linkedin.com/in/suresh-ramakrishnan" },
  ],
} as const;

/** Header menu. Each href is a section id on the one page. */
export const nav = [
  { label: "Programmes", href: "#programmes" },
  { label: "Upcoming", href: "#upcoming" },
  { label: "IKIGAI Camps", href: "#camps" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
] as const;

export const footer = {
  programmes: [
    { label: "Theatre-based learning", href: "#programmes" },
    { label: "Cash Flow Game", href: "#programmes" },
    { label: "Outbound training", href: "#programmes" },
    { label: "Corporate training", href: "#areas" },
    { label: "TQM and GSA", href: "#areas" },
  ],
  onThisPage: [
    { label: "Upcoming programmes", href: "#upcoming" },
    { label: "Aare Base Camp", href: "#camps" },
    { label: "About Suresh", href: "#about" },
    { label: "FAQ", href: "#faq" },
  ],
};
