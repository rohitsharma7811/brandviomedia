import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` writes a plain HTML/CSS/JS site to /out for Cloudflare Pages.
  // (cacheComponents / partialPrefetching are server features and conflict with export's force-static routes)
  output: "export",
  images: {
    // no image server on a static host; Unsplash URLs already carry size/format params
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
