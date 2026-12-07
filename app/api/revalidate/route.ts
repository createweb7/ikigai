import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { PROGRAMMES_TAG } from "@/lib/upcoming";

/**
 * Sanity webhook: called when a programme is created, changed or deleted, so the
 * Upcoming section updates straight away instead of within the hour.
 * Set up in sanity.io/manage → API → Webhooks (see README).
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ message: "SANITY_REVALIDATE_SECRET is not set" }, { status: 500 });
  }

  const { isValidSignature, body } = await parseBody<{ _type?: string }>(req, secret, true);
  if (!isValidSignature) {
    return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
  }
  if (body?._type !== "programme") {
    return NextResponse.json({ message: "Ignored: not a programme" }, { status: 200 });
  }

  // expire: 0 → the next visitor gets fresh data (a cancelled programme must not linger).
  revalidateTag(PROGRAMMES_TAG, { expire: 0 });
  return NextResponse.json({ revalidated: true, tag: PROGRAMMES_TAG, now: Date.now() });
}
