// People v5 (audited against page 2324 "কর্মকর্তা / কর্মচারী", modified 2026-12-14):
// officers as inset-portrait cards and a contact list, then the two staff tables exactly
// as published (blank names stay "—"), then a link to the former office-holders page.
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, CaretRight, Phone, User } from "@phosphor-icons/react/ssr"
import { bdTel, bnDate, isDialable, toBnDigits } from "@workspace/ui/lib/bn"
import { LEADERS, OFFICERS, STAFF_ADMIN, STAFF_ENGINEERING, type StaffRow } from "@workspace/content/data"
import { PageHeader } from "@/components/site/page-header"
import { MediaSlot, SlotFallback } from "@/components/media/media-slot"
import { ArrowBox, card, CardTitle, link, linkCard, sectionTitle } from "@/components/site/kit"

export const metadata: Metadata = { title: "কর্মকর্তা ও কর্মচারী" }

const th = "px-4 py-3 text-start text-small font-semibold text-ink-muted whitespace-nowrap"
const td = "px-4 py-3 align-top"

function StaffTable({ id, title, rows }: { id: string; title: string; rows: StaffRow[] }) {
  return (
    <section aria-labelledby={id} className={`overflow-hidden ${card}`}>
      <div className="px-6 pt-6 md:px-8 md:pt-8">
        <CardTitle id={id}>{title}</CardTitle>
      </div>
      {/* Phones: one stacked block per row; md+: the table as published. */}
      <ul className="mt-4 divide-y divide-hairline md:hidden">
        {rows.map((r, i) => (
          <li key={i} className="grid grid-cols-[2.25rem_1fr] gap-x-2 px-6 py-4">
            <span className="tabular text-small text-ink-muted">{toBnDigits(String(i + 1).padStart(2, "0"))}</span>
            <span>
              <span className={r.name ? "block font-semibold" : "block text-ink-muted"}>{r.name ?? "—"}</span>
              <span className="block text-small text-ink-muted">{r.role}{r.joined ? ` · যোগদান: ${r.joined}` : ""}</span>
              {r.phone ? (isDialable(r.phone) ? <a className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-green tabular" href={`tel:${bdTel(r.phone)}`}><Phone aria-hidden /> {r.phone}</a> : <span className="mt-1 block tabular">{r.phone}</span>) : null}
            </span>
          </li>
        ))}
      </ul>
      <div tabIndex={0} role="region" aria-label={`${title}: সারণি`} className="mt-5 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[40rem] border-collapse">
          <thead className="bg-surface-2">
            <tr>
              <th scope="col" className={th}>ক্রমিক নং</th>
              <th scope="col" className={th}>নাম</th>
              <th scope="col" className={th}>পদবী</th>
              <th scope="col" className={th}>ফোন নং</th>
              <th scope="col" className={th}>যোগদানের তারিখ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {rows.map((r, i) => (
              <tr key={i}>
                <td className={`${td} tabular text-ink-muted`}>{toBnDigits(String(i + 1).padStart(2, "0"))}</td>
                <th scope="row" className={`${td} text-start font-semibold`}>{r.name ?? <span className="font-normal text-ink-muted">—</span>}</th>
                <td className={td}>{r.role}</td>
                <td className={`${td} tabular whitespace-nowrap`}>
                  {r.phone ? (isDialable(r.phone) ? <a className="text-green hover:underline" href={`tel:${bdTel(r.phone)}`}>{r.phone}</a> : r.phone) : null}
                </td>
                <td className={`${td} tabular whitespace-nowrap`}>{r.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default function PeoplePage() {
  return (
    <>
      <PageHeader title="কর্মকর্তা ও কর্মচারী" crumbs={[{ label: "আমাদের সম্পর্কে", href: "/about" }]} />
      <div className="content-grid space-y-16">
        <section aria-labelledby="lead-h">
          <h2 id="lead-h" className={sectionTitle}>কর্মকর্তা</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {LEADERS.map((p) => {
              const body = (
                <>
                  <div className={p.slot ? "relative aspect-[4/5] overflow-hidden" : "relative hidden aspect-[4/5] overflow-hidden md:block"}>
                    {p.slot ? <MediaSlot id={p.slot} fill sizes="(min-width: 768px) 30vw, 100vw" /> : <SlotFallback icon={User} />}
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-4 p-5">
                    <span>
                      <span className={p.vacant ? "block text-lead font-semibold text-ink-muted" : "block text-lead font-semibold group-hover:text-green"}>{p.name}</span>
                      <span className="block text-ink-muted">{p.role}</span>
                      {p.cadre ? <span className="block text-small text-ink-muted">{p.cadre}</span> : null}
                      {p.joined ? <span className="mt-1 block text-small text-ink-muted">যোগদানের তারিখ: <time dateTime={p.joined}>{bnDate(p.joined)}</time></span> : null}
                    </span>
                    {p.vacant ? null : <ArrowBox />}
                  </div>
                </>
              )
              return (
                <li key={p.slug}>
                  {p.vacant ? (
                    <div className={`flex h-full flex-col ${card}`}>{body}</div>
                  ) : (
                    <Link href={`/people/${p.slug}`} className={`flex flex-col ${linkCard}`}>{body}</Link>
                  )}
                </li>
              )
            })}
          </ul>

          <ul className={`mt-6 divide-y divide-hairline ${card}`}>
            {OFFICERS.map((p) => (
              <li key={p.slug} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                <span>
                  <span className="block font-semibold">{p.name}</span>
                  <span className="text-small text-ink-muted">
                    {p.role}
                    {p.joined ? <> · যোগদানের তারিখ: <time dateTime={p.joined}>{bnDate(p.joined)}</time></> : null}
                  </span>
                </span>
                {p.phone ? (
                  <a href={`tel:${bdTel(p.phone)}`} className="inline-flex min-h-11 items-center gap-2 rounded-btn border border-hairline px-4 font-medium text-green tabular hover:border-green">
                    <Phone aria-hidden /> {p.phone}
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="staff-h" className="space-y-6">
          <h2 id="staff-h" className={sectionTitle}>কর্মচারী</h2>
          <StaffTable id="admin-h" title="প্রশাসনিক শাখা" rows={STAFF_ADMIN} />
          <StaffTable id="eng-h" title="প্রকৌশল শাখা" rows={STAFF_ENGINEERING} />
        </section>

        <p>
          <Link href="/people/former" className={`inline-flex items-center gap-2 font-semibold ${link}`}>
            পূর্বতন প্রধান নির্বাহী কর্মকর্তাগণ ও সাবেক চেয়ারম্যান / প্রশাসক <ArrowRight aria-hidden />
          </Link>
        </p>
      </div>
    </>
  )
}
