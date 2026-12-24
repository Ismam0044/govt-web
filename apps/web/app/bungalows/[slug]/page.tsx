// Dak bungalow detail v5 (audited against page 2425): inset photo, room facts and contacts
// exactly as the source table prints them, sticky request card.
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Bed, Phone, User } from "@phosphor-icons/react/ssr"
import { bdTel, toBnDigits } from "@workspace/ui/lib/bn"
import { BUNGALOWS, BUNGALOW_CONTACT, CHARTER, SERVICES } from "@workspace/content/data"
import { PageHeader } from "@/components/site/page-header"
import { MediaSlot } from "@/components/media/media-slot"
import { CardTitle, IconTile, card } from "@/components/site/kit"
import { BookingForm } from "./booking-form"

export function generateStaticParams() {
  return BUNGALOWS.map((b) => ({ slug: b.slug }))
}

export async function generateMetadata({ params }: PageProps<"/bungalows/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const b = BUNGALOWS.find((x) => x.slug === slug)
  return { title: b?.name ?? "পাওয়া যায়নি" }
}

export default async function BungalowPage({ params }: PageProps<"/bungalows/[slug]">) {
  const { slug } = await params
  const b = BUNGALOWS.find((x) => x.slug === slug)
  if (!b) notFound()
  const charter = SERVICES.find((s) => s.slug === "dak-bungalow-stay")!
  const contacts = [
    ...b.caretakers.map((c) => ({ name: c.name, role: "দারোয়ান-কাম-কেয়ারটেকার", phone: c.phone })),
    { name: BUNGALOW_CONTACT.name, role: `${BUNGALOW_CONTACT.role} · ডাকবাংলো সংক্রান্ত তথ্য`, phone: BUNGALOW_CONTACT.phone },
  ]

  return (
    <>
      <PageHeader title={b.name} lead={`মোট কক্ষ ${toBnDigits(b.rooms)}টি`} crumbs={[{ label: "ডাকবাংলো", href: "/bungalows" }]} />
      <div className="content-grid">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="space-y-8">
            <div className={`p-3.5 ${card}`}>
              <MediaSlot id={b.slot} priority sizes="(min-width: 1024px) 58vw, 100vw" />
            </div>

            <div className={`flex items-center gap-4 p-5 ${card}`}>
              <IconTile icon={Bed} />
              <dl className="flex flex-col-reverse">
                <dt className="text-small text-ink-muted">রুমের বিবরণ</dt>
                <dd className="text-lead font-semibold">মোট কক্ষ {toBnDigits(b.rooms)}টি{b.roomNote ? <span className="block text-base font-normal text-ink-muted">{b.roomNote}</span> : null}</dd>
              </dl>
            </div>

            <section aria-labelledby="contact-h" className={`p-6 md:p-8 ${card}`}>
              <CardTitle id="contact-h">যোগাযোগ</CardTitle>
              <ul className="mt-5 divide-y divide-hairline">
                {contacts.map((c) => (
                  <li key={c.name + c.phone} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
                    <span className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-btn bg-surface-2"><User aria-hidden className="size-5 text-ink-muted" /></span>
                      <span>
                        <span className="block font-semibold">{c.name}</span>
                        <span className="text-small text-ink-muted">{c.role}</span>
                      </span>
                    </span>
                    <a className="inline-flex min-h-11 items-center gap-2 rounded-btn border border-hairline px-4 font-medium text-green hover:border-green" href={`tel:${bdTel(c.phone)}`}>
                      <Phone aria-hidden /> {c.phone}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl bg-surface-2 p-4 text-small text-ink-muted">
                সিটিজেন চার্টার: {charter.how} {CHARTER.cols.escalate}: {charter.escalate}।
              </p>
            </section>
          </div>

          <aside aria-labelledby="book-h" className={`self-start p-6 md:p-8 lg:sticky lg:top-28 ${card}`}>
            <CardTitle id="book-h">থাকার অনুরোধ পাঠান</CardTitle>
            <div className="mt-5">
              <BookingForm bungalow={b.slug} name={b.name} />
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
