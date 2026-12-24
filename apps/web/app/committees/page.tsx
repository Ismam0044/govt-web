// কমিটি: the two committee pages with text on the old site (2377, 2386), tables as
// published. The image-only committee pages are listed under নথিপত্র › কমিটি ও স্বচ্ছতা.
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "@phosphor-icons/react/ssr"
import { toBnDigits } from "@workspace/ui/lib/bn"
import { COMMITTEES } from "@workspace/content/data"
import { PageHeader } from "@/components/site/page-header"
import { CardTitle, card, link } from "@/components/site/kit"

export const metadata: Metadata = { title: "কমিটি" }

const th = "px-4 py-3 text-start text-small font-semibold text-ink-muted whitespace-nowrap"
const td = "px-4 py-3 align-top"

export default function CommitteesPage() {
  return (
    <>
      <PageHeader title="কমিটি" crumbs={[{ label: "আমাদের সম্পর্কে", href: "/about" }]} />
      <div className="content-grid space-y-6">
        {COMMITTEES.map((c) => (
          <section key={c.slug} id={c.slug} aria-labelledby={`${c.slug}-h`} className={`scroll-mt-28 overflow-hidden ${card}`}>
            <div className="px-6 pt-6 md:px-8 md:pt-8">
              <CardTitle id={`${c.slug}-h`}>{c.title}</CardTitle>
              <p className="measure mt-3">{c.intro}</p>
            </div>
            {/* Phones: the members as a list (no sideways scrolling); from md: the table. */}
            <ul className="mt-4 divide-y divide-hairline md:hidden">
              {c.members.map((m, i) => (
                <li key={i} className="grid grid-cols-[2.25rem_1fr] gap-x-2 px-6 py-4">
                  <span className="tabular text-small text-ink-muted">{toBnDigits(i + 1)}</span>
                  <span>
                    <span className="block">{m.role}</span>
                    <span className="block text-small font-semibold text-green">{m.position}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div tabIndex={0} role="region" aria-label={`${c.title}: সারণি`} className="mt-5 hidden overflow-x-auto md:block">
              <table className="w-full min-w-[32rem] border-collapse">
                <thead className="bg-surface-2">
                  <tr>
                    <th scope="col" className={th}>ক্রমিক নং</th>
                    <th scope="col" className={th}>কমিটির সদস্যগণের পদবী</th>
                    <th scope="col" className={th}>কমিটিতে পদবী</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {c.members.map((m, i) => (
                    <tr key={i}>
                      <td className={`${td} tabular text-ink-muted`}>{toBnDigits(i + 1)}</td>
                      <th scope="row" className={`${td} text-start font-normal`}>{m.role}</th>
                      <td className={`${td} font-semibold`}>{m.position}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {c.note ? <p className="measure px-6 py-6 md:px-8 md:pb-8">{c.note}</p> : <div className="h-6" />}
          </section>
        ))}
        <p>
          <Link href="/documents#g7" className={`inline-flex items-center gap-2 font-semibold ${link}`}>
            টি ও সি, দরপত্র মূল্যায়ন কমিটি, সমন্বয় কমিটি ও অন্যান্য: নথিপত্র <ArrowRight aria-hidden />
          </Link>
        </p>
      </div>
    </>
  )
}
