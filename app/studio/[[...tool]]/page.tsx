import { Suspense } from "react";
import { connection } from "next/server";
import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";
import { sanityConfigured } from "@/sanity/env";

export { metadata, viewport } from "next-sanity/studio";

export function generateStaticParams() {
  return [{ tool: [] }];
}

// The Studio's deeper URLs (/studio/structure/…) are only known at request time.
// Cache Components needs that marked explicitly, inside a Suspense boundary.
async function RequestTime() {
  await connection();
  return null;
}

export default function StudioPage() {
  return (
    <>
      <Suspense fallback={null}>
        <RequestTime />
      </Suspense>
      {sanityConfigured ? <NextStudio config={config} /> : <NotConnected />}
    </>
  );
}

function NotConnected() {
  return (
    <main className="wrap py-section">
      <h1 className="font-display text-display-m text-ink">
        Studio not connected yet
      </h1>
      <p className="mt-6 max-w-xl text-body text-copy">
        Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and{" "}
        <code>NEXT_PUBLIC_SANITY_DATASET</code> (see the README), then reload
        this page. Until then the site shows programmes from{" "}
        <code>content/upcoming.ts</code>.
      </p>
    </main>
  );
}
