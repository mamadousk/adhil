import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Matches the non-trailing-slash URLs used by the canonicals and sitemap.
  trailingSlash: false,
  cacheComponents: true,
  partialPrefetching: true,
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
