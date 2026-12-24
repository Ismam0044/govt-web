// জেলা পরিষদ ইতিহাস: full text of page 2333 in one reading card (article template).
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "@phosphor-icons/react/ssr"
import { bnDate } from "@workspace/ui/lib/bn"
import { ZP_HISTORY } from "@workspace/content/articles"
import { PageHeader } from "@/components/site/page-header"
import { ArticleBlocks } from "@/components/site/article-blocks"
import { card } from "@/components/site/kit"

export const metadata: Metadata = { title: "জেলা পরিষদ ইতিহাস" }

const RELATED = [
  { label: "এক নজরে জেলা পরিষদ", href: "/about" },
  { label: "জেলা পরিচিতি", href: "/about/district" },
  { label: "পূর্বতন কর্মকর্তা ও চেয়ারম্যানগণ", href: "/people/former" },
  { label: "কমিটি", href: "/committees" },
]

export default function HistoryPage() {
  const a = ZP_HISTORY
  return (
    <>
      <PageHeader
        title={a.title}
        crumbs={[{ label: "আমাদের সম্পর্কে", href: "/about" }]}
        meta={<>সর্বশেষ হালনাগাদ: <time dateTime={a.updated}>{bnDate(a.updated)}</time></>}
      />
      <div className="content-grid">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <article className={`px-6 py-4 md:px-12 md:py-8 ${card}`}>
            <div className="measure pb-4">
              <ArticleBlocks blocks={a.blocks} />
            </div>
          </article>
          <nav aria-labelledby="rel" className={`self-start p-5 lg:sticky lg:top-28 ${card}`}>
            <h2 id="rel" className="text-small font-semibold text-ink-muted">আরও পড়ুন</h2>
            <ul className="mt-3 space-y-1">
              {RELATED.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 hover:bg-surface-2 hover:text-green">
                    {r.label}
                    <ArrowRight aria-hidden className="size-4 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  )
}
