export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
// Pin the API version so a Sanity release never changes query results unexpectedly.
export const apiVersion = "2026-11-01";

/** True once a Sanity project has been connected (see README). */
export const sanityConfigured = /^[a-z0-9-]+$/.test(projectId);
