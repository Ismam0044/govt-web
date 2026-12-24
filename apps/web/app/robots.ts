// robots.txt: everything public is indexable except the internal design sheets.
import type { MetadataRoute } from "next"
import { SITE } from "@workspace/content/facts"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/design", "/search?"] },
    sitemap: `${SITE.url}/sitemap.xml`,
  }
}
