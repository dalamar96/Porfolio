import type { MetadataRoute } from "next";
import { allSeoPages, absolute } from "@/data/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return allSeoPages.map(page=>({
    url:absolute(page.path),
    ...(page.published?{lastModified:page.published}:{}),
  }));
}
