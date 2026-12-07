import type { MetadataRoute } from "next";
import { absoluteSiteUrl, SITEMAP_ROUTES } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_ROUTES.map(({ path, ...routeMetadata }) => ({
    url: absoluteSiteUrl(path),
    ...routeMetadata,
  }));
}
