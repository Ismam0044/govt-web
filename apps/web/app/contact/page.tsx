// Contact v5 (audited against page 255): three contact cards, the page's message form (name, email,
// subject, message — as on the old site), and a map card that loads only on
// request (Google Maps is the one third-party frame the CSP allows; no request on page load).
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/ssr"
import { CONTACT, NATIONAL_HOTLINES } from "@workspace/content/facts"
import { PageHeader } from "@/components/site/page-header"
import { CardTitle, IconTile, card, pill } from "@/components/site/kit"
import { ContactForm } from "./contact-form"

export const metadata: Metadata = { title: "যোগাযোগ" }

export default function ContactPage() {
  const { lat, lng } = CONTACT.geo
  const map = `https://www.google.com/maps?q=${lat},${lng}&z=15&output=embed`
  const items = [
    { icon: MapPin, k: "ঠিকানা", v: <>{CONTACT.address}</> },
    {
      icon: Phone,
      k: "ফোন",
      v: (
        <>
          <a className="hover:text-green" href={`tel:${CONTACT.officePhone.tel}`}>{CONTACT.officePhone.display}</a> <span className="text-small font-normal text-ink-muted">(অফিস)</span>
          {CONTACT.mobiles.map((m) => (
            <a key={m.tel} className="block hover:text-green" href={`tel:${m.tel}`}>{m.display}</a>
          ))}
        </>
      ),
    },
    {
      icon: EnvelopeSimple,
      k: "ই-মেইল",
      v: (
        <>
          {CONTACT.emails.map((e) => (
            <a key={e} className="block break-all hover:text-green" href={`mailto:${e}`} lang="en">{e}</a>
          ))}
        </>
      ),
    },
  ]
  return (
    <>
      <PageHeader title="যোগাযোগ" />
      <div className="content-grid space-y-8">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <li key={it.k} className={`p-6 ${card}`}>
              <IconTile icon={it.icon} />
              <p className="mt-5 text-small text-ink-muted">{it.k}</p>
              <div className="mt-1 font-semibold">{it.v}</div>
            </li>
          ))}
        </ul>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="space-y-6">
          <section aria-labelledby="msg-h" className={`p-6 md:p-8 ${card}`}>
            <CardTitle id="msg-h">বার্তা পাঠান</CardTitle>
            <div className="mt-6">
              <ContactForm />
            </div>
          </section>
          <details className={`group overflow-hidden ${card}`}>
            <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-3 px-6 py-4">
              <span className="flex items-center gap-3 font-semibold">
                <MapPin aria-hidden className="size-6 text-green" /> মানচিত্রে দেখুন
              </span>
              <span className="text-small text-ink-muted">গুগল ম্যাপ লোড হবে</span>
            </summary>
            <iframe title="জেলা পরিষদ, ঠাকুরগাঁওয়ের অবস্থান" src={map} loading="lazy" referrerPolicy="no-referrer" className="aspect-[16/10] w-full border-0" />
          </details>
          </div>

          <div className={`self-start p-6 md:p-8 lg:sticky lg:top-28 ${card}`}>
            <CardTitle>জরুরি হটলাইন</CardTitle>
            <ul className="mt-5 grid grid-cols-2 gap-3">
              {NATIONAL_HOTLINES.map((h) => (
                <li key={h.tel}>
                  <a href={`tel:${h.tel}`} className="flex h-full flex-col border border-hairline p-4 transition-colors hover:border-green hover:bg-green-tint/40">
                    <span className="font-display text-title font-bold text-red">{h.number}</span>
                    <span className="mt-1 text-small font-semibold" lang={h.lang}>{h.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <Link href="/complaints/new" className={`mt-6 w-full ${pill.red}`}>অভিযোগ দাখিল <ArrowRight aria-hidden /></Link>
          </div>
        </div>
      </div>
    </>
  )
}
