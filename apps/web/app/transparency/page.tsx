// Template: dashboard (PLAN §7) v4. Only published figures; every chart has its data table right
// under it (chart for the eye, table for screen readers and checking). Complaint and application
// figures arrive from Phase 6/7; until then the panel says so instead of showing made-up numbers.
import type { Metadata } from "next"
import Link from "next/link"
import { MegaphoneSimple, Path } from "@phosphor-icons/react/ssr"
import { bnNumber, toBnDigits } from "@workspace/ui/lib/bn"
import { ADP_2025_26_SPECIAL, FACT_SHEET, NOTICES } from "@workspace/content/data"
import { PageHeader } from "@/components/site/page-header"
import { CardTitle, IconTile, card, link } from "@/components/site/kit"

export const metadata: Metadata = { title: "স্বচ্ছতা ড্যাশবোর্ড" }

function Bars({ rows, unit, caption }: { rows: { label: string; value: number; tone?: string }[]; unit: string; caption: string }) {
  const max = Math.max(...rows.map((r) => r.value))
  return (
    <figure>
      <div aria-hidden className="space-y-4">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="flex items-baseline justify-between gap-3 text-small">
              <span className="text-ink-muted">{r.label}</span>
              <span className="font-semibold tabular">{bnNumber(r.value)}</span>
            </div>
            <div className="mt-1.5 h-2.5 overflow-hidden bg-surface-2">
              <div className="h-full" style={{ width: `${(r.value / max) * 100}%`, background: r.tone ?? "var(--green)" }} />
            </div>
          </div>
        ))}
      </div>
      <figcaption className="sr-only">{caption}</figcaption>
      <details className="mt-5 text-small">
        <summary className="cursor-pointer font-medium text-green">তথ্যের সারণি দেখুন</summary>
        <table className="mt-2 w-full">
          <caption className="sr-only">{caption}</caption>
          <thead><tr className="border-b border-hairline text-left"><th scope="col" className="py-1.5">বিষয়</th><th scope="col" className="py-1.5 text-right">{unit}</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-hairline"><th scope="row" className="py-1.5 text-left font-normal">{r.label}</th><td className="py-1.5 text-right tabular">{bnNumber(r.value)}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}

export default function TransparencyPage() {
  const paved = 282.5
  const unpaved = 240.5
  const byCat = ["টেন্ডার", "এনওসি"].map((c) => ({ label: c, value: NOTICES.filter((n) => n.category === c).length }))

  const kpis = [
    { icon: Path, k: "জেলা পরিষদের মোট রাস্তা", v: FACT_SHEET.find((f) => f.label === "জেলা পরিষদের মোট রাস্তা")?.value ?? "—" },
    { icon: MegaphoneSimple, k: "প্রকাশিত নোটিশ (এই সাইটে)", v: `${toBnDigits(NOTICES.length)}টি` },
  ]

  return (
    <>
      <PageHeader title="স্বচ্ছতা ড্যাশবোর্ড" />
      <div className="content-grid space-y-8">
        <ul className="grid gap-4 sm:grid-cols-2">
          {kpis.map((s) => (
            <li key={s.k} className={`p-6 ${card}`}>
              <IconTile icon={s.icon} />
              <p className="mt-5 font-display text-stat font-bold">{s.v}</p>
              <p className="mt-1 text-small text-ink-muted">{s.k}</p>
            </li>
          ))}
        </ul>

        <div className="grid gap-6 lg:grid-cols-2">
          <section aria-labelledby="adp-h" className={`p-6 md:p-8 ${card}`}>
            <CardTitle id="adp-h">এডিপি বিশেষ বরাদ্দ ২০২৫-২৬: প্রকল্প সংখ্যা</CardTitle>
            <p className="mt-1 mb-6 text-small text-ink-muted">উৎস: প্রকল্প তালিকা, প্রকাশ ১২ আগস্ট ২০২৬ · <Link href="/documents#g1" className={link}>নথি</Link></p>
            <Bars caption="বরাদ্দ অনুযায়ী প্রকল্পের সংখ্যা" unit="প্রকল্প" rows={ADP_2025_26_SPECIAL.map((r) => ({ label: r.label, value: r.projects }))} />
          </section>

          <section aria-labelledby="road-h" className={`p-6 md:p-8 ${card}`}>
            <CardTitle id="road-h">রাস্তা: পাকা ও কাঁচা (কিমি)</CardTitle>
            <p className="mt-1 mb-6 text-small text-ink-muted">উৎস: এক নজরে জেলা পরিষদ · <Link href="/about" className={link}>সারণি</Link></p>
            <Bars caption="পাকা ও কাঁচা রাস্তার দৈর্ঘ্য, কিলোমিটার" unit="কিমি" rows={[{ label: "পাকা রাস্তা", value: paved }, { label: "কাঁচা রাস্তা", value: unpaved, tone: "#7fa894" }]} />
          </section>

          <section aria-labelledby="notice-h" className={`p-6 md:p-8 ${card}`}>
            <CardTitle id="notice-h">প্রকাশিত নোটিশ, ধরন অনুযায়ী</CardTitle>
            <p className="mt-1 mb-6 text-small text-ink-muted">উৎস: <Link href="/notices" className={link}>নোটিশ বোর্ড</Link></p>
            <Bars caption="ধরন অনুযায়ী নোটিশের সংখ্যা" unit="নোটিশ" rows={byCat} />
          </section>

          <section aria-labelledby="cmp-h" className="rounded-card border-2 border-dashed border-hairline p-6 md:p-8">
            <CardTitle id="cmp-h">অভিযোগ ও আবেদন নিষ্পত্তি</CardTitle>
            <p className="mt-3 text-ink-muted">অনলাইন অভিযোগ ও আবেদন চালু হলে কতগুলো জমা পড়ল, কতগুলো নিষ্পত্তি হলো এবং গড়ে কত দিন লাগল — তা এখানে প্রতিদিন হালনাগাদ হবে।</p>
          </section>
        </div>
      </div>
    </>
  )
}
