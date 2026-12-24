// sitemap.xml for search engines, from the same page list as the সাইট ম্যাপ page.
import type { MetadataRoute } from "next"
import { SITE } from "@workspace/content/facts"
import { allPaths } from "@/components/site/site-pages"

export default function sitemap(): MetadataRoute.Sitemap {
  return allPaths().map((p) => ({ url: SITE.url + (p === "/" ? "" : p) }))
}
