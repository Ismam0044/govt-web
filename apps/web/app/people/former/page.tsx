// Former office-holders: page 2344 "পূর্বতন প্রধান নির্বাহী কর্মকর্তাগণ" and page 3067
// "সাবেক চেয়ারম্যান / প্রশাসক", tables as published (dates kept in their printed form).
import type { Metadata } from "next"
import { toBnDigits } from "@workspace/ui/lib/bn"
import { FORMER_CEOS, FORMER_CHAIRMEN } from "@workspace/content/data"
import { PageHeader } from "@/components/site/page-header"
import { CardTitle, card } from "@/components/site/kit"

export const metadata: Metadata = { title: "পূর্বতন কর্মকর্তা ও চেয়ারম্যানগণ" }

const th = "px-4 py-3 text-start text-small font-semibold text-ink-muted whitespace-nowrap"
const td = "px-4 py-3 align-top"
const no = (i: number) => toBnDigits(String(i + 1).padStart(2, "0"))

export default function FormerPage() {
  return (
    <>
      <PageHeader
        title="পূর্বতন কর্মকর্তা ও চেয়ারম্যানগণ"
        crumbs={[{ label: "আমাদের সম্পর্কে", href: "/about" }, { label: "কর্মকর্তা ও কর্মচারী", href: "/people" }]}
      />
      <div className="content-grid space-y-6">
        <section aria-labelledby="chair-h" className={`overflow-hidden ${card}`}>
          <div className="px-6 pt-6 md:px-8 md:pt-8">
            <CardTitle id="chair-h">সাবেক চেয়ারম্যান / প্রশাসক</CardTitle>
          </div>
          {/* Phones: the rows as a list (no sideways scrolling); from md: the table. */}
          <ul className="mt-4 divide-y divide-hairline md:hidden">
            {FORMER_CHAIRMEN.map((r, i) => (
              <li key={i} className="grid grid-cols-[2.25rem_1fr] gap-x-2 px-6 py-4">
                <span className="tabular text-small text-ink-muted">{no(i)}</span>
                <span>
                  <span className="block font-semibold">{r.name}</span>
                  <span className="block text-small text-ink-muted">{r.role}</span>
                  <span className="block text-small tabular">কার্যকাল: {r.term}</span>
                </span>
              </li>
            ))}
          </ul>
          <div tabIndex={0} role="region" aria-label="সাবেক চেয়ারম্যান / প্রশাসক: সারণি" className="mt-5 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[36rem] border-collapse">
              <thead className="bg-surface-2">
                <tr>
                  <th scope="col" className={th}>ক্রমিক নং</th>
                  <th scope="col" className={th}>নাম</th>
                  <th scope="col" className={th}>পদবী</th>
                  <th scope="col" className={th}>কার্যকাল</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {FORMER_CHAIRMEN.map((r, i) => (
                  <tr key={i}>
                    <td className={`${td} tabular text-ink-muted`}>{no(i)}</td>
                    <th scope="row" className={`${td} text-start font-semibold`}>{r.name}</th>
                    <td className={td}>{r.role}</td>
                    <td className={`${td} tabular`}>{r.term}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="ceo-h" className={`overflow-hidden ${card}`}>
          <div className="px-6 pt-6 md:px-8 md:pt-8">
            <CardTitle id="ceo-h">পূর্বতন প্রধান নির্বাহী কর্মকর্তাগণ</CardTitle>
          </div>
          <ul className="mt-4 divide-y divide-hairline md:hidden">
            {FORMER_CEOS.map((r, i) => (
              <li key={i} className="grid grid-cols-[2.25rem_1fr] gap-x-2 px-6 py-4">
                <span className="tabular text-small text-ink-muted">{no(i)}</span>
                <span>
                  <span className="block font-semibold">{r.name}</span>
                  <span className="block text-small text-ink-muted">{r.role}</span>
                  <span className="block text-small tabular">হইতে {r.from}{r.to ? <> · পর্যন্ত {r.to}</> : null}</span>
                </span>
              </li>
            ))}
          </ul>
          <div tabIndex={0} role="region" aria-label="পূর্বতন প্রধান নির্বাহী কর্মকর্তাগণ: সারণি" className="mt-5 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[44rem] border-collapse">
              <thead className="bg-surface-2">
                <tr>
                  <th scope="col" className={th}>#</th>
                  <th scope="col" className={th}>কর্মকর্তাগণের নাম</th>
                  <th scope="col" className={th}>পদবী</th>
                  <th scope="col" className={th}>হইতে</th>
                  <th scope="col" className={th}>পর্যন্ত</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {FORMER_CEOS.map((r, i) => (
                  <tr key={i}>
                    <td className={`${td} tabular text-ink-muted`}>{no(i)}</td>
                    <th scope="row" className={`${td} text-start font-semibold`}>{r.name}</th>
                    <td className={td}>{r.role}</td>
                    <td className={`${td} tabular whitespace-nowrap`}>{r.from}</td>
                    <td className={`${td} tabular whitespace-nowrap`}>{r.to}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  )
}
