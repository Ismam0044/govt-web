// Template: list with filters (PLAN §7) v4. Filter pills are plain links (work without JS,
// shareable URLs). Rows sit in one white card: date block, title, category, file type.
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, FileImage, FilePdf } from "@phosphor-icons/react/ssr"
import { toBnDigits } from "@workspace/ui/lib/bn"
import { cn } from "@workspace/ui/lib/utils"
import { NOTICES, type NoticeCategory } from "@workspace/content/data"
import { PageHeader } from "@/components/site/page-header"
import { Tag, card } from "@/components/site/kit"

export const metadata: Metadata = { title: "নোটিশ বোর্ড" }

// Categories as on the old site's notice board (every post there is in "টেন্ডার" or "এনওসি").
const CATS: NoticeCategory[] = ["টেন্ডার", "এনওসি"]
const DAY = new Intl.DateTimeFormat("bn-BD", { day: "numeric", timeZone: "Asia/Dhaka" })
const MON = new Intl.DateTimeFormat("bn-BD", { month: "short", year: "2-digit", timeZone: "Asia/Dhaka" })
const at = (iso: string) => new Date(iso + "T00:00:00+06:00")

export default async function NoticesPage({ searchParams }: PageProps<"/notices">) {
  const sp = await searchParams
  const cat = CATS.find((c) => c === sp.category)
  const list = cat ? NOTICES.filter((n) => n.category === cat) : NOTICES

  return (
    <>
      <PageHeader title="নোটিশ বোর্ড" />
      <div className="content-grid">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="ধরন অনুযায়ী ছাঁকুন" className="flex flex-wrap gap-2">
            {[undefined, ...CATS].map((c) => {
              const active = c === cat
              const count = c ? NOTICES.filter((n) => n.category === c).length : NOTICES.length
              return (
                <Link
                  key={c ?? "all"}
                  href={c ? `/notices?category=${encodeURIComponent(c)}` : "/notices"}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-btn border px-5 font-medium transition-colors",
                    active ? "border-brand-green bg-brand-green text-white" : "border-hairline bg-surface hover:border-green hover:text-green"
                  )}
                >
                  {c ?? "সব"}
                  <span className={cn("rounded-btn px-2 text-micro", active ? "bg-white/20" : "bg-surface-2 text-ink-muted")}>{toBnDigits(count)}</span>
                </Link>
              )
            })}
          </nav>
          <p className="text-small text-ink-muted" role="status">{toBnDigits(list.length)}টি নোটিশ</p>
        </div>

        <ol className={`mt-6 divide-y divide-hairline overflow-hidden ${card}`}>
          {list.map((n) => (
            <li key={n.id}>
              <Link href={`/notices/${n.id}`} className="group flex items-center gap-4 px-4 py-4 transition-colors hover:bg-surface-2/60 sm:gap-6 sm:px-6">
                <time dateTime={n.date} className="grid w-16 shrink-0 place-items-center rounded-xl bg-green-tint py-2 text-center leading-normal text-green-deep">
                  <span className="font-display text-h3 font-semibold">{DAY.format(at(n.date))}</span>
                  <span className="text-micro">{MON.format(at(n.date))}</span>
                </time>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-ink group-hover:text-green">{n.title}</span>
                  <span className="mt-1 flex flex-wrap items-center gap-3 text-small text-ink-muted">
                    <Tag tone="neutral">{n.category}</Tag>
                    <span className="inline-flex items-center gap-1">
                      {n.file.type === "PDF" ? <FilePdf aria-hidden className="size-4" /> : <FileImage aria-hidden className="size-4" />}
                      {n.file.type}
                    </span>
                  </span>
                </span>
                <ArrowRight aria-hidden className="size-5 shrink-0 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-green" />
              </Link>
            </li>
          ))}
        </ol>
        {list.length === 0 ? <p className="py-10 text-center text-ink-muted">এই ধরনের কোনো নোটিশ এখনো নেই।</p> : null}
      </div>
    </>
  )
}
