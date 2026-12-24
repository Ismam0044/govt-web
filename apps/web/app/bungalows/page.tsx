// Dak bungalows v5 (audited against page 2425): photo-first cards, inset-photo style.
import type { Metadata } from "next"
import Link from "next/link"
import { Bed, CaretRight, Phone } from "@phosphor-icons/react/ssr"
import { Reveal } from "@workspace/ui/components/motion/reveal"
import { bdTel, toBnDigits } from "@workspace/ui/lib/bn"
import { BUNGALOWS, BUNGALOW_CONTACT } from "@workspace/content/data"
import { PageHeader } from "@/components/site/page-header"
import { MediaSlot } from "@/components/media/media-slot"
import { CardAction, linkCard } from "@/components/site/kit"

export const metadata: Metadata = { title: "ডাকবাংলো" }

export default function BungalowsPage() {
  return (
    <>
      <PageHeader
        title="ডাকবাংলো"
        crumbs={[{ label: "সেবা", href: "/services" }]}
        aside={
          <>
            <p className="text-small text-ink-muted">ডাকবাংলো সংক্রান্ত তথ্য: {BUNGALOW_CONTACT.name}, {BUNGALOW_CONTACT.role}</p>
            <a className="mt-1 inline-flex min-h-11 items-center gap-2 font-semibold text-green hover:underline" href={`tel:${bdTel(BUNGALOW_CONTACT.phone)}`}>
              <Phone aria-hidden /> {BUNGALOW_CONTACT.phone}
            </a>
          </>
        }
      />
      <div className="content-grid">
        <Reveal as="ul" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BUNGALOWS.map((b) => (
            <li key={b.slug} data-reveal>
              <Link href={`/bungalows/${b.slug}`} className={`flex flex-col ${linkCard}`}>
                <div className="relative aspect-[3/2] overflow-hidden">
                  <MediaSlot id={b.slot} fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" className="transition-transform duration-500 group-hover:scale-[1.04]" />
                </div>
                <div className="flex-1 p-5">
                  <span className="block font-display text-h4 font-semibold text-ink group-hover:text-green">{b.name}</span>
                  <span className="mt-1 flex items-start gap-1.5 text-small text-ink-muted">
                    <Bed aria-hidden className="mt-1 size-4 shrink-0" />
                    <span>{toBnDigits(b.rooms)}টি কক্ষ{b.roomNote ? ` · ${b.roomNote}` : ""}</span>
                  </span>
                </div>
                <CardAction />
              </Link>
            </li>
          ))}
        </Reveal>
      </div>
    </>
  )
}
