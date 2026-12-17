import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // 60 for photos (AVIF holds up well at 60; checked on the hero). 75 (default) for the logo.
    qualities: [60, 75],
  },
  partialPrefetching: true,
  async redirects() {
    return [
      // The short address suggested in the client's Cash Flow Game page (18 Dec 2026). The page keeps
      // its slug: Sanity's Upcoming entries store it as the enquiry programme.
      { source: "/programmes/cash-flow-game", destination: "/programmes/money-intelligence-cash-flow-game", permanent: true },
    ];
  },
  turbopack: {
    // A stray package-lock.json in the home folder otherwise makes Next guess the wrong root.
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
