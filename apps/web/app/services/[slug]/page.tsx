// Template: service (PLAN §7) v4. The citizen charter's three answers as a numbered path in a
// card, how to reach the office and the escalation route on the right, then related services.
// v7: no online-application button (the old site offers none; the 8 /apply pages were dead ends).
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CaretRight, ChatCircleText, IdentificationCard, MapPin, Megaphone, Phone, UsersThree } from "@phosphor-icons/react/ssr"
import { bdTel, toBnDigits } from "@workspace/ui/lib/bn"
import { AUDITORIUM, CHARTER, SERVICES } from "@workspace/content/data"
import { CONTACT, SITE } from "@workspace/content/facts"
import { PageHeader } from "@/components/site/page-header"
import { JsonLd } from "@/components/site/json-ld"
import { ArrowBox, card, CardTitle, IconTile, linkCard, pill } from "@/components/site/kit"
import { serviceIcon } from "@/components/site/service-icons"

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const s = SERVICES.find((x) => x.slug === slug)
  return { title: s?.title ?? "পাওয়া যায়নি", description: s?.how }
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params
  const s = SERVICES.find((x) => x.slug === slug)
  if (!s) notFound()

  const steps = [
    { icon: IdentificationCard, h: CHARTER.cols.how, t: s.how },
    { icon: UsersThree, h: CHARTER.cols.contact, t: s.contact },
    { icon: ChatCircleText, h: CHARTER.cols.escalate, t: s.escalate },
  ]
  const related = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 3)

  return (
    <>
      <PageHeader
        title={s.title}
        crumbs={[{ label: "সিটিজেন চার্টার", href: "/services" }]}
        meta={<>সেবা নং {toBnDigits(s.no)} · সিটিজেন চার্টার</>}
      />
      <div className="content-grid">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <section aria-labelledby="steps-h" className={`p-6 md:p-10 ${card}`}>
            <CardTitle id="steps-h">সেবা পাওয়ার পথ</CardTitle>
            <ol className="mt-8">
              {steps.map((st, i) => (
                <li key={st.h} className="relative grid grid-cols-[3.5rem_1fr] gap-5 pb-10 last:pb-0">
                  {i < steps.length - 1 ? <span aria-hidden className="absolute top-16 bottom-2 left-7 w-px bg-hairline" /> : null}
                  <IconTile icon={st.icon} />
                  <div className="pt-1">
                    <p className="text-small font-semibold text-ink-muted">ধাপ {toBnDigits(i + 1)}</p>
                    <h3 className="text-lead font-semibold">{st.h}</h3>
                    <p className="mt-2 measure text-ink-muted">{st.t}</p>
                  </div>
                </li>
              ))}
            </ol>
            {s.slug === "auditorium-rental" ? (
              <div className="mt-10 rounded-xl bg-surface-2 p-5">
                <p className="font-semibold">{AUDITORIUM.name}, {AUDITORIUM.place}</p>
                <p className="mt-2">{AUDITORIUM.caretaker.name}, {AUDITORIUM.caretaker.role} · মোবাইলঃ <a className="text-green hover:underline" href={`tel:${bdTel(AUDITORIUM.caretaker.phone)}`}>{AUDITORIUM.caretaker.phone}</a></p>
                <p className="mt-1">যোগাযোগ: {AUDITORIUM.contact.name}, {AUDITORIUM.contact.role}, মোবাইল নং-<a className="text-green hover:underline" href={`tel:${bdTel(AUDITORIUM.contact.phone)}`}>{AUDITORIUM.contact.phone}</a></p>
              </div>
            ) : null}
          </section>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-card bg-brand-green p-6 text-white">
              <CardTitle className="text-white">আবেদন করবেন কোথায়</CardTitle>
              <p className="mt-2 text-white">{s.contact}</p>
              <address className="mt-4 space-y-2 text-small not-italic text-white">
                <p className="flex items-start gap-2"><MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-white" />{CONTACT.address}</p>
              </address>
              {s.slug === "dak-bungalow-stay" ? (
                <Link href="/bungalows" className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-btn bg-white px-6 font-semibold text-brand-green hover:bg-white/90">
                  ডাকবাংলো বেছে নিন <ArrowRight aria-hidden />
                </Link>
              ) : (
                <a href={`tel:${CONTACT.officePhone.tel}`} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-btn bg-white px-6 font-semibold text-brand-green hover:bg-white/90">
                  <Phone aria-hidden /> {CONTACT.officePhone.display}
                </a>
              )}
            </div>
            <div className={`p-6 ${card}`}>
              <IconTile tone="red" icon={Megaphone} />
              <CardTitle className="mt-4">সেবা পেতে সমস্যা হচ্ছে?</CardTitle>
              <p className="mt-2 text-ink-muted">{s.escalate} বরাবর জানান, অথবা অনলাইনে অভিযোগ দিন।</p>
              <Link href={`/complaints/new?service=${s.slug}`} className={`mt-5 w-full ${pill.red}`}>
                অভিযোগ দাখিল <ArrowRight aria-hidden />
              </Link>
            </div>
          </aside>
        </div>

        <section aria-labelledby="rel-h" className="mt-16">
          <h2 id="rel-h" className="font-display text-h2 font-semibold">আরও সেবা</h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((r) => {
              const Icon = serviceIcon(r.slug)
              return (
                <li key={r.slug}>
                  <Link href={`/services/${r.slug}`} className={`flex items-center gap-4 p-5 ${linkCard}`}>
                    <IconTile size="sm" icon={Icon} />
                    <span className="flex-1 font-semibold group-hover:text-green">{r.title}</span>
                    <ArrowBox />
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "GovernmentService", name: s.title, description: s.how, provider: { "@type": "GovernmentOrganization", name: SITE.name }, areaServed: "Thakurgaon" }} />
    </>
  )
}
