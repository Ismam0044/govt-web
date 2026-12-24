// Inner-page header v7: a light band under the white header. Breadcrumbs, the title bar, a bold
// title, the lead, optional meta and an optional figure card on the right. Every inner page starts
// with this. v8 (client reference): the same light grid band as the home hero; each section keeps
// its accent in the short title bar (green = services and about, red = notices and complaints,
// gold = documents, transparency and RTI).
import Link from "next/link"
import { CaretRight } from "@phosphor-icons/react/ssr"
import { JsonLd } from "./json-ld"
import { SketchSpot } from "./sketch-art"
import { SITE } from "@workspace/content/facts"
import { cn } from "@workspace/ui/lib/utils"

export type Tone = "green" | "red" | "gold"

const RED = ["নোটিশ", "অভিযোগ"]
const GOLD = ["নথিপত্র", "স্বচ্ছতা", "তথ্য অধিকার", "কমিটি"]
/** Section accent from the page's own title and trail, so no page has to pass it. */
function toneOf(words: string): Tone {
  if (RED.some((w) => words.includes(w))) return "red"
  if (GOLD.some((w) => words.includes(w))) return "gold"
  return "green"
}
const BAR: Record<Tone, string> = { green: "bg-green", red: "bg-brand-red", gold: "bg-gold" }


export type Crumb = { label: string; href?: string }

export function PageHeader({
  title,
  lead,
  crumbs = [],
  meta,
  aside,
  tone,
}: {
  title: string
  lead?: string
  crumbs?: Crumb[]
  meta?: React.ReactNode
  /** Optional glass card on the right (contact, status, key figure). */
  aside?: React.ReactNode
  /** Section accent; worked out from the title and crumbs when left out. */
  tone?: Tone
}) {
  const trail: Crumb[] = [{ label: "প্রথম পাতা", href: "/" }, ...crumbs, { label: title }]
  const t = tone ?? toneOf([title, ...crumbs.map((c) => c.label)].join(" "))
  return (
    <div className="band-grid relative isolate mb-12 overflow-hidden border-b border-hairline md:mb-16">
      {/* v8.2: the traced village at the band's bottom-right, wide screens only (globals.css).
          Only when the right side is free: a figure card would cover half of it. */}
      {aside ? null : <SketchSpot name="village" className="page-header-art" />}
      <div className="content-grid">
        <div className="pt-8 pb-12 md:pt-10 md:pb-16">
            <nav aria-label="অবস্থান" className="text-small text-ink-muted">
              <ol className="flex flex-wrap items-center gap-1.5">
                {trail.map((c, i) => (
                  <li key={i} className="inline-flex min-w-0 max-w-full items-center gap-1.5">
                    {i > 0 ? <CaretRight aria-hidden className="size-3 opacity-60" /> : null}
                    {c.href && i < trail.length - 1 ? (
                      <Link href={c.href} className="transition-colors hover:text-green hover:underline">{c.label}</Link>
                    ) : (
                      <span aria-current="page" className="truncate text-ink" title={c.label}>{c.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
        <div className="mt-6 grid grid-cols-1 items-center gap-8 md:mt-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-3xl">
            <span aria-hidden className={cn("block h-1 w-12", BAR[t])} />
            <h1 className="mt-4 font-display text-h1 font-semibold text-ink" data-hero-in>
              {title}
            </h1>
            {lead ? (
              <p className="mt-4 text-lead text-ink-muted" data-hero-in style={{ ["--d" as string]: "0.15s" }}>
                {lead}
              </p>
            ) : null}
            {meta ? <div className="mt-4 text-small text-ink-muted">{meta}</div> : null}
          </div>
          {aside ? (
            <div className="w-full rounded-card border border-hairline bg-surface p-5 lg:w-80" data-hero-in style={{ ["--d" as string]: "0.3s" }}>
              {aside}
            </div>
          ) : null}
        </div>
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: SITE.url + c.href } : {}),
          })),
        }}
      />
    </div>
  )
}
