// Citizen charter list v4: service cards in the reference's card style (line icon, title,
// two-line summary, underlined link). v7: no "online" tag (the old site offers no online application).
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Megaphone } from "@phosphor-icons/react/ssr"
import { Reveal } from "@workspace/ui/components/motion/reveal"
import { toBnDigits } from "@workspace/ui/lib/bn"
import { CHARTER, SERVICES } from "@workspace/content/data"
import { PageHeader } from "@/components/site/page-header"
import { CardAction, IconTile, card, linkCard, pill } from "@/components/site/kit"
import { serviceIcon } from "@/components/site/service-icons"

export const metadata: Metadata = { title: "সিটিজেন চার্টার" }

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="সিটিজেন চার্টার"
        lead={CHARTER.subtitle}
        crumbs={[{ label: "সেবা" }]}
        aside={
          <>
            <p className="font-display text-stat font-bold text-green">{toBnDigits(SERVICES.length)}টি</p>
            <p className="mt-1 text-ink-muted">সেবা, প্রতিটির নিয়ম ও যোগাযোগসহ</p>
          </>
        }
      />
      <div className="content-grid">
        <Reveal as="ol" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.04}>
          {SERVICES.map((s) => {
            const Icon = serviceIcon(s.slug)
            return (
              <li key={s.slug} data-reveal>
                <Link href={`/services/${s.slug}`} className={`flex flex-col ${linkCard}`}>
                  <span className="flex flex-1 flex-col p-5 md:p-6">
                    <span className="flex items-center gap-3">
                      <IconTile size="sm" icon={Icon} />
                      <span className="text-small font-semibold text-green tabular">সেবা {toBnDigits(String(s.no).padStart(2, "0"))}</span>
                    </span>
                    <h2 className="mt-4 font-display text-h4 leading-snug font-semibold text-ink group-hover:text-green">{s.title}</h2>
                    <p className="mt-2 line-clamp-2 text-small text-ink-muted">{s.how}</p>
                  </span>
                  <CardAction />
                </Link>
              </li>
            )
          })}
        </Reveal>

        <div className={`mt-12 flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8 ${card}`}>
          <div className="flex items-center gap-4">
            <IconTile tone="red" icon={Megaphone} />
            <div>
              <p className="text-lead font-semibold">সেবা পেতে দেরি বা হয়রানি?</p>
              <p className="text-ink-muted">প্রতিটি অভিযোগ একটি ট্র্যাকিং নম্বর পায়।</p>
            </div>
          </div>
          <Link href="/complaints/new" className={pill.red}>অভিযোগ দাখিল <ArrowRight aria-hidden /></Link>
        </div>
      </div>
    </>
  )
}
