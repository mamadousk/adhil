import type { MetadataRoute } from "next";
import { absoluteSiteUrl, SITE, SITEMAP_ROUTES } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Same form as the page canonicals (trailingSlash: false): the home page is
  // the bare origin, not "https://www.adhilix.com/".
  return SITEMAP_ROUTES.map(({ path, ...routeMetadata }) => ({
    url: path === "/" ? SITE.url : absoluteSiteUrl(path),
    ...routeMetadata,
  }));
}
