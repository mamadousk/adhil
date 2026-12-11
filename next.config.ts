import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Matches the non-trailing-slash URLs used by the canonicals and sitemap.
  trailingSlash: false,
  // Legacy URLs from the previous static site (e.g. /faq.html, indexed by Google
  // in Nov 2026). Permanently redirect them to the clean URLs. Keep this list
  // explicit: a generic "/:slug.html" rule would also catch the Search Console
  // verification file in /public.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      {
        source: "/:page(boutique|suivi|faq|contact|cgv|commandes-retours).html",
        destination: "/:page",
        permanent: true,
      },
    ];
  },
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
