import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "next-sanity";
import { sampleProgrammes, upcomingProgrammes } from "@/content/upcoming";
import type { UpcomingProgramme } from "@/content/types";
import { apiVersion, dataset, projectId, sanityConfigured } from "@/sanity/env";

export const PROGRAMMES_TAG = "programmes";

/** Today's date in India as YYYY-MM-DD. */
export function todayInIndia(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);
}

/** Drops programmes that have ended and sorts by start date. */
export function onlyUpcoming(list: UpcomingProgramme[], today: string) {
  return list
    .filter((p) => (p.endDate ?? p.startDate) >= today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

const QUERY = /* groq */ `*[_type == "programme" && !(_id in path("drafts.**")) && coalesce(endDate, startDate) >= $today]
  | order(startDate asc) {
    "id": _id, title, category, startDate, endDate, durationLabel, location, locationDetail,
    fee, feeDetail, shortDescription, status,
    "programme": coalesce(enquiryProgramme, "not-sure"),
    "locationId": enquiryLocation,
    "image": select(defined(image.asset) => { "url": image.asset->url, "alt": image.alt })
  }`;

type Row = Omit<UpcomingProgramme, "endDate" | "durationLabel" | "locationDetail" | "fee" | "feeDetail" | "shortDescription" | "locationId" | "image"> & {
  endDate: string | null;
  durationLabel: string | null;
  locationDetail: string | null;
  fee: string | null;
  feeDetail: string | null;
  shortDescription: string | null;
  locationId: UpcomingProgramme["locationId"] | null;
  image: UpcomingProgramme["image"] | null;
};

/** Sanity returns null for empty fields; the components expect them absent. */
function clean(row: Row): UpcomingProgramme {
  return Object.fromEntries(Object.entries(row).filter(([, v]) => v !== null)) as UpcomingProgramme;
}

/**
 * Upcoming public programmes, past dates removed.
 * Source: Sanity when connected; the /content file when it isn't or Sanity fails.
 * Cached for an hour (ISR) and refreshed at once by the Sanity webhook.
 */
export async function getUpcomingProgrammes(): Promise<UpcomingProgramme[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(PROGRAMMES_TAG);

  const today = todayInIndia();
  if (process.env.NEXT_PUBLIC_SHOW_SAMPLE_EVENTS === "1") return onlyUpcoming(sampleProgrammes, today);

  if (sanityConfigured) {
    try {
      const client = createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: "published" });
      const rows = await client.fetch<Row[]>(QUERY, { today });
      return onlyUpcoming(rows.map(clean), today);
    } catch (err) {
      console.error("Sanity fetch failed; using content/upcoming.ts", err);
    }
  }
  return onlyUpcoming(upcomingProgrammes, today);
}
