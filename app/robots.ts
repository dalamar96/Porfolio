import type { MetadataRoute } from "next";
import { SITE_URL, isPreview } from "@/data/seo";
export default function robots(): MetadataRoute.Robots {
  return isPreview
    ? {rules:{userAgent:"*",disallow:"/"}}
    : {rules:{userAgent:"*",allow:"/",disallow:["/api/"]},sitemap:SITE_URL+"/sitemap.xml"};
}
