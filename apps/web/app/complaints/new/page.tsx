// Template: form flow (PLAN §7) v4: the form in one white card, other channels in a side card.
import type { Metadata } from "next"
import { EnvelopeSimple, Phone, ShieldCheck } from "@phosphor-icons/react/ssr"
import { COMPLAINT_DESK } from "@workspace/content/facts"
import { bdTel } from "@workspace/ui/lib/bn"
import { PageHeader } from "@/components/site/page-header"
import { CardTitle, IconTile, card } from "@/components/site/kit"
import { ComplaintForm } from "./complaint-form"

export const metadata: Metadata = { title: "অভিযোগ দাখিল", robots: { index: true } }

export default async function NewComplaintPage({ searchParams }: PageProps<"/complaints/new">) {
  const sp = await searchParams
  const service = typeof sp.service === "string" ? sp.service.slice(0, 60) : undefined
  return (
    <>
      <PageHeader
        title="অভিযোগ দাখিল"
        lead="জেলা পরিষদের কোনো সেবা পেতে দেরি, হয়রানি বা অনিয়ম হলে এখানে জানান। তিনটি ধাপে ফরমটি পূরণ করুন।"
        crumbs={[{ label: "সেবা", href: "/services" }]}
      />
      <div className="content-grid">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className={`p-6 md:p-10 ${card}`}>
            <ComplaintForm service={service} />
          </div>
          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className={`p-6 ${card}`}>
              <CardTitle>অন্যভাবে জানাতে চাইলে</CardTitle>
              <ul className="mt-5 space-y-4">
                <li className="flex items-center gap-3">
                  <IconTile size="sm" icon={Phone} />
                  <span>
                    <a className="font-semibold hover:text-green" href={`tel:${bdTel(COMPLAINT_DESK.phone)}`}>{COMPLAINT_DESK.phone}</a>
                    <span className="block text-small text-ink-muted">অফিস · মোবাইল: {COMPLAINT_DESK.mobiles.join(", ")}</span>
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <IconTile size="sm" icon={EnvelopeSimple} />
                  <a className="font-semibold break-all hover:text-green" href={`mailto:${COMPLAINT_DESK.email}`} lang="en">{COMPLAINT_DESK.email}</a>
                </li>
              </ul>
              <p className="mt-5 rounded-xl bg-surface-2 p-4 text-small text-ink-muted">দুর্নীতির অভিযোগ দুদক হটলাইন ১০৬-এও জানাতে পারেন।</p>
            </div>
            <div className="flex gap-3 rounded-card bg-green-tint p-5 text-small">
              <ShieldCheck aria-hidden weight="fill" className="size-6 shrink-0 text-green" />
              <p>আপনার নাম ও নম্বর শুধু অভিযোগ নিষ্পত্তির কাজে ব্যবহার হবে; জনসমক্ষে প্রকাশ করা হবে না।</p>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
