/**
 * The site's public origin, used for canonical URLs, sitemap, Open Graph and JSON-LD.
 * Set NEXT_PUBLIC_SITE_URL once the domain is known; on Vercel the production
 * URL is used until then.
 */
export function siteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return new URL(explicit);
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return new URL(`https://${vercel}`);
  return new URL("http://localhost:3000");
}
