import type { MetadataRoute } from "next";
import { pages, siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: page === "/" ? siteUrl : `${siteUrl}${page}`,
  }));
}
