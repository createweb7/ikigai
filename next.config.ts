import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // 60 for photos (AVIF holds up well at 60; checked on the hero). 75 (default) for the logo.
    qualities: [60, 75],
  },
  partialPrefetching: true,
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
