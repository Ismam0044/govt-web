// Every public page, in one list: the সাইট ম্যাপ page and sitemap.xml are both built from it, so
// they can never drift from the menu (BD National Web Accessibility Guideline 2022, checklist
// "Offer several ways to find pages" = WCAG 2.4.5: menu, search and this map).
import {
  BUNGALOWS,
  NOTICES,
  OFFICERS,
  LEADERS,
  SERVICES,
} from "@workspace/content/data"
import { NAV } from "./nav"

export type MapGroup = {
  label: string
  links: { label: string; href: string }[]
}

/** The menu groups as the visitor sees them, plus the pages that live in the footer. */
export const SITE_MAP: MapGroup[] = [
  ...NAV.map((g) => ({
    label: g.label,
    links: g.items
      ? g.items.filter((l) => !l.href.includes("#"))
      : [{ label: g.label, href: g.href! }],
  })),
  {
    label: "সাইট সম্পর্কে",
    links: [
      { label: "খুঁজুন", href: "/search" },
      { label: "প্রবেশযোগ্যতা", href: "/accessibility" },
      { label: "গোপনীয়তা নীতি", href: "/privacy" },
      { label: "সাইট ম্যাপ", href: "/site-map" },
    ],
  },
]

/** Every URL for sitemap.xml: the map above plus each service, bungalow, person and notice. */
export function allPaths(): string[] {
  const fixed = ["/", ...SITE_MAP.flatMap((g) => g.links.map((l) => l.href))]
  const people = [...LEADERS, ...OFFICERS]
    .filter((p) => !p.vacant)
    .map((p) => `/people/${p.slug}`)
  return [
    ...new Set([
      ...fixed,
      ...SERVICES.map((s) => `/services/${s.slug}`),
      ...BUNGALOWS.map((b) => `/bungalows/${b.slug}`),
      ...people,
      ...NOTICES.map((n) => `/notices/${n.id}`),
    ]),
  ]
}
