// Site search v4 (same pill search as the home hero). Phase 1 searches the sample content in
// memory; Phase 2 moves this to MongoDB text search (PLAN §9). The query is length-limited and only
// ever rendered as text (React escapes it), never as HTML.
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, MagnifyingGlass } from "@phosphor-icons/react/ssr"
import { toBnDigits } from "@workspace/ui/lib/bn"
import { BUNGALOWS, DOCUMENTS, NOTICES, SERVICES } from "@workspace/content/data"
import { PageHeader } from "@/components/site/page-header"
import { Tag, card } from "@/components/site/kit"
import { SketchSpot } from "@/components/site/sketch-art"

export const metadata: Metadata = { title: "খুঁজুন", robots: { index: false } }

type Hit = { title: string; href: string; kind: string }

const INDEX: Hit[] = [
  ...SERVICES.map((s) => ({ title: s.title, href: `/services/${s.slug}`, kind: "সেবা" })),
  ...BUNGALOWS.map((b) => ({ title: b.name, href: `/bungalows/${b.slug}`, kind: "ডাকবাংলো" })),
  ...NOTICES.map((n) => ({ title: n.title, href: `/notices/${n.id}`, kind: `নোটিশ · ${n.category}` })),
  ...DOCUMENTS.map((d) => ({ title: d.title, href: "/documents", kind: `নথি · ${d.group}` })),
  { title: "এক নজরে জেলা পরিষদ", href: "/about", kind: "পাতা" },
  { title: "জেলা পরিচিতি", href: "/about/district", kind: "পাতা" },
  { title: "জেলা পরিষদ ইতিহাস", href: "/about/history", kind: "পাতা" },
  { title: "কর্মকর্তা / কর্মচারী", href: "/people", kind: "পাতা" },
  { title: "পূর্বতন প্রধান নির্বাহী কর্মকর্তাগণ, সাবেক চেয়ারম্যান / প্রশাসক", href: "/people/former", kind: "পাতা" },
  { title: "কমিটি: গাছ মূল্যায়ন কমিটি, নিয়োগ ও পদোন্নতি কমিটি", href: "/committees", kind: "পাতা" },
  { title: "তথ্য অধিকার", href: "/rti", kind: "পাতা" },
  { title: "যোগাযোগ", href: "/contact", kind: "পাতা" },
  { title: "অভিযোগ দাখিল", href: "/complaints/new", kind: "পাতা" },
]

// The text each entry is matched against, built once when the module loads (not per request).
const HAY = INDEX.map((h) => `${h.title} ${h.kind}`)

const SUGGEST = ["ডাকবাংলো", "টেন্ডার", "বাজেট", "লাইসেন্স", "বৃত্তি"]

export default async function SearchPage({ searchParams }: PageProps<"/search">) {
  const sp = await searchParams
  const q = (typeof sp.q === "string" ? sp.q : "").trim().slice(0, 100)
  const terms = q.split(/\s+/).filter(Boolean)
  const hits = terms.length ? INDEX.filter((_, i) => terms.every((t) => HAY[i]!.includes(t))) : []

  return (
    <>
      <PageHeader title="খুঁজুন" />
      <div className="content-grid">
        <div className="mx-auto max-w-3xl">
          <form role="search" aria-label="অনুসন্ধানের ফলাফল" action="/search" className="flex items-center gap-2 rounded-btn border border-hairline bg-surface p-1.5 pl-6 shadow-card focus-within:border-green focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-green">
            <label htmlFor="q" className="sr-only">খোঁজার শব্দ</label>
            <MagnifyingGlass aria-hidden className="size-5 shrink-0 text-ink-muted" />
            <input id="q" name="q" type="search" defaultValue={q} maxLength={100} placeholder="কী খুঁজছেন?" className="min-h-12 w-0 min-w-0 flex-1 bg-transparent outline-none placeholder:text-ink-muted" />
            <button type="submit" className="inline-flex min-h-12 items-center rounded-btn bg-brand-green px-6 font-semibold text-white hover:bg-brand-green-hover">খুঁজুন</button>
          </form>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-small text-ink-muted">
            জনপ্রিয়:
            {SUGGEST.map((s) => (
              <Link key={s} href={`/search?q=${encodeURIComponent(s)}`} className="rounded-btn border border-hairline bg-surface px-3 py-1 hover:border-green hover:text-green">{s}</Link>
            ))}
          </p>

          {q ? (
            <>
              <p className="mt-10 font-semibold" role="status">“{q}” লিখে {toBnDigits(hits.length)}টি ফল পাওয়া গেছে</p>
              {hits.length ? (
                <ol className={`mt-4 divide-y divide-hairline overflow-hidden ${card}`}>
                  {hits.map((h, i) => (
                    <li key={h.href + i}>
                      <Link href={h.href} className="group flex items-center justify-between gap-4 px-6 py-4 hover:bg-surface-2/60">
                        <span>
                          <span className="block font-semibold group-hover:text-green">{h.title}</span>
                          <span className="mt-1 inline-block"><Tag tone="neutral">{h.kind}</Tag></span>
                        </span>
                        <ArrowRight aria-hidden className="size-5 shrink-0 text-ink-muted group-hover:text-green" />
                      </Link>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className={`mt-4 p-8 text-center ${card}`}>
                  <SketchSpot name="cart" className="mx-auto mb-5 h-20 w-32 opacity-50" />
                  <p className="text-ink-muted">অন্য শব্দে চেষ্টা করুন, যেমন “টেন্ডার”, “ডাকবাংলো” বা “বাজেট”।</p>
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>
    </>
  )
}
