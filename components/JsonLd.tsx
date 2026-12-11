import { faqTopics } from "@/content/faq";
import { founder } from "@/content/founder";
import { site } from "@/content/site";
import type { UpcomingProgramme } from "@/content/types";
import { getUpcomingProgrammes } from "@/lib/upcoming";
import { siteUrl } from "@/lib/site-url";

const eventStatus: Record<UpcomingProgramme["status"], string> = {
  upcoming: "https://schema.org/EventScheduled",
  full: "https://schema.org/EventScheduled",
  postponed: "https://schema.org/EventPostponed",
  cancelled: "https://schema.org/EventCancelled",
};

/** "₹1,800" → 1800; anything else ("Fee on enquiry", "By proposal") → no price. */
function rupees(fee?: string) {
  const m = fee?.match(/^₹\s?([\d,]+)$/);
  return m ? Number(m[1].replace(/,/g, "")) : undefined;
}

export function Script({ data }: { data: object }) {
  // Escape "<" so content can never close the script tag.
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** The organisation's @id, so other pages' structured data can point to it. */
export function orgId() {
  return `${new URL("/", siteUrl()).toString()}#organization`;
}

/** Home page structured data, built from the same content the page shows. */
export async function JsonLd() {
  const base = siteUrl();
  const url = new URL("/", base).toString();
  const programmes = await getUpcomingProgrammes();

  const organization = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": orgId(),
    name: site.name,
    slogan: site.tagline,
    description: site.summary,
    url,
    logo: new URL("/icon.png", base).toString(),
    image: new URL("/opengraph-image.jpg", base).toString(),
    email: site.email,
    telephone: site.phoneHref.replace("tel:", ""),
    address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
    founder: { "@type": "Person", name: founder.name, jobTitle: founder.role },
    // LinkedIn is the founder's personal profile, so it is not listed as the organisation's.
    sameAs: site.social.filter((s) => s.label !== "LinkedIn").map((s) => s.href),
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqTopics.flatMap((t) =>
      t.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    ),
  };

  const events = programmes.map((p) => {
    const price = rupees(p.fee);
    return {
      "@context": "https://schema.org",
      "@type": "Event",
      name: p.title,
      startDate: p.startDate,
      endDate: p.endDate ?? p.startDate,
      eventStatus: eventStatus[p.status],
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      description: p.shortDescription,
      image: p.image?.url,
      location: {
        "@type": "Place",
        name: p.location,
        address: {
          "@type": "PostalAddress",
          addressLocality: p.location,
          ...(p.locationId === "aare" ? { addressRegion: "Andhra Pradesh" } : {}),
          addressCountry: "IN",
        },
      },
      organizer: { "@id": orgId() },
      // An offer only when the fee is a confirmed rupee amount. Enquiry only, no online booking.
      ...(price
        ? {
            offers: {
              "@type": "Offer",
              price,
              priceCurrency: "INR",
              url: `${url}#enquire`,
              availability: p.status === "full" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
            },
          }
        : {}),
    };
  });

  return (
    <>
      <Script data={organization} />
      <Script data={faq} />
      {events.map((e, i) => (
        <Script key={i} data={e} />
      ))}
    </>
  );
}
