// Template: article (PLAN §7) v4. Long Bangla reading in one white card: 68ch measure,
// 1.75 leading, inset lead photo, sticky contents card. Full text of page 2327.
import type { Metadata } from "next"
import { bnDate } from "@workspace/ui/lib/bn"
import { DISTRICT_ARTICLE } from "@workspace/content/articles"
import { PageHeader } from "@/components/site/page-header"
import { MediaSlot } from "@/components/media/media-slot"
import { card } from "@/components/site/kit"
import { ArticleBlocks } from "@/components/site/article-blocks"

export const metadata: Metadata = { title: "জেলা পরিচিতি" }

export default function DistrictPage() {
  const a = DISTRICT_ARTICLE
  return (
    <>
      <PageHeader
        title={a.title}
        crumbs={[{ label: "আমাদের সম্পর্কে", href: "/about" }]}
        meta={<>সর্বশেষ হালনাগাদ: <time dateTime={a.updated}>{bnDate(a.updated)}</time></>}
      />
      <div className="content-grid">
        <div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <nav aria-labelledby="toc" className={`self-start p-5 lg:sticky lg:top-28 ${card}`}>
            <h2 id="toc" className="text-small font-semibold text-ink-muted">এই পাতায়</h2>
            <ol className="mt-3 space-y-1">
              {a.sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#s${i}`} className="block rounded-lg px-3 py-2 hover:bg-surface-2 hover:text-green">{s.heading}</a>
                </li>
              ))}
            </ol>
          </nav>
          <article className={`p-3.5 ${card}`}>
            <MediaSlot id="district-article" sizes="(min-width: 1024px) 60vw, 100vw" />
            <div className="measure px-3 py-8 md:px-8 md:py-10">
              {a.sections.map((s, i) => (
                <section key={s.heading} id={`s${i}`} className="scroll-mt-28">
                  {i > 0 ? <hr className="my-10 border-hairline" /> : null}
                  <h2 className="font-display text-h3 font-semibold">{s.heading}</h2>
                  <ArticleBlocks blocks={s.blocks} />
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>
    </>
  )
}
