// Template: data table (PLAN §7) v5, audited against page 2321. Key figures as cards (each one a
// row of the fact sheet, nothing computed), then all 18 rows exactly as published; blank or "—"
// source cells show "—".
import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  Bus,
  CalendarBlank,
  Path,
  Storefront,
} from "@phosphor-icons/react/ssr"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table"
import { bnDate, toBnDigits } from "@workspace/ui/lib/bn"
import { FACT_SHEET, FACT_SHEET_UPDATED } from "@workspace/content/data"
import { PageHeader } from "@/components/site/page-header"
import { MediaSlot } from "@/components/media/media-slot"
import { CountUp } from "@/components/home/count-up"
import { ArrowBox, card, IconTile, link, linkCard } from "@/components/site/kit"

export const metadata: Metadata = { title: "এক নজরে জেলা পরিষদ" }

export default function AboutPage() {
  const kpis = [
    { icon: CalendarBlank, v: 1988, plain: true, unit: "", k: "প্রতিষ্ঠার সন" },
    { icon: Path, v: 29, unit: "টি", k: "জেলা পরিষদের মোট রাস্তা" },
    { icon: Storefront, v: 147, unit: "টি", k: "দোকান সংখ্যা" },
    { icon: Bus, v: 18, unit: "টি", k: "যাত্রী ছাউনী সংখ্যা" },
  ]
  return (
    <>
      <PageHeader
        title="এক নজরে জেলা পরিষদ"
        crumbs={[{ label: "আমাদের সম্পর্কে" }]}
        meta={
          <>
            সর্বশেষ হালনাগাদ:{" "}
            <time dateTime={FACT_SHEET_UPDATED}>
              {bnDate(FACT_SHEET_UPDATED)}
            </time>
          </>
        }
      />
      <div className="content-grid space-y-10">
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {kpis.map((s) => (
            <li key={s.k} className={`p-6 ${card}`}>
              <IconTile icon={s.icon} />
              <dl className="flex flex-col">
                <dt className="order-3 mt-2 text-small text-ink-muted">
                  {s.k}
                </dt>
                <dd className="order-2 mt-5 font-display text-stat font-bold whitespace-nowrap text-green tabular">
                  <CountUp value={s.v} plain={s.plain} />
                  <span className="text-lead font-semibold">{s.unit}</span>
                </dd>
              </dl>
            </li>
          ))}
        </ul>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <section
            aria-label="এক নজরে জেলা পরিষদ"
            className={`overflow-hidden ${card}`}
          >
            <Table label="এক নজরে জেলা পরিষদ: সারণি">
              <TableCaption className="sr-only">
                এক নজরে জেলা পরিষদ
              </TableCaption>
              <TableHeader>
                <TableRow className="bg-surface-2/70 hover:bg-surface-2/70">
                  <TableHead
                    scope="col"
                    className="w-12 px-4 text-base sm:w-16 sm:px-6 md:px-8"
                  >
                    ক্রমিক
                  </TableHead>
                  <TableHead scope="col" className="px-4 text-base">
                    বিষয়
                  </TableHead>
                  <TableHead
                    scope="col"
                    className="px-4 text-right text-base sm:px-6 md:px-8"
                  >
                    পরিমাণ
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {FACT_SHEET.map((r, i) => (
                  <TableRow key={r.label}>
                    <TableCell className="px-4 text-base text-ink-muted tabular sm:px-6 md:px-8">
                      {toBnDigits(String(i + 1).padStart(2, "0"))}
                    </TableCell>
                    <TableHead
                      scope="row"
                      className="px-4 text-base font-normal whitespace-normal text-ink"
                    >
                      {r.label}
                    </TableHead>
                    <TableCell className="px-4 text-right text-base whitespace-normal tabular sm:px-6 md:px-8">
                      {r.value ? (
                        <span className="font-semibold">{r.value}</span>
                      ) : (
                        <span className="text-ink-muted">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </section>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <figure className={`p-3.5 ${card}`}>
              <MediaSlot
                id="about-office"
                sizes="(min-width: 1024px) 38vw, 100vw"
              />
              <figcaption className="px-1.5 pt-3 pb-1 text-small text-ink-muted">
                জেলা পরিষদ কার্যালয়, ঠাকুরগাঁও
              </figcaption>
            </figure>
            <div className="space-y-6">
            {[
              [
                "জেলা পরিচিতি",
                "পটভূমি, ভৌগোলিক পরিচিতি, নামকরণ, ঐতিহ্য",
                "/about/district",
              ],
              [
                "জেলা পরিষদ ইতিহাস",
                "ডিস্ট্রিক্ট বোর্ড থেকে জেলা পরিষদ",
                "/about/history",
              ],
              [
                "কর্মকর্তা / কর্মচারী",
                "কর্মকর্তা, প্রশাসনিক শাখা, প্রকৌশল শাখা",
                "/people",
              ],
              [
                "কমিটি",
                "গাছ মূল্যায়ন কমিটি, নিয়োগ ও পদোন্নতি কমিটি",
                "/committees",
              ],
            ].map(([t, d, h]) => (
              <Link
                key={h}
                href={h!}
                className={`flex items-center justify-between gap-4 p-5 ${linkCard}`}
              >
                <span>
                  <span className="block font-semibold group-hover:text-green">
                    {t}
                  </span>
                  <span className="text-small text-ink-muted">{d}</span>
                </span>
                <ArrowBox />
              </Link>
            ))}
            </div>
            <p className="text-small text-ink-muted">
              পরিসংখ্যানের হিসাব দেখতে{" "}
              <Link href="/transparency" className={link}>
                স্বচ্ছতা ড্যাশবোর্ড
              </Link>
              ।
            </p>
          </aside>
        </div>
      </div>
    </>
  )
}
