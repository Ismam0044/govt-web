// Footer v8.4 (client: "not satisfied", 2026-12-24). Night-green ground, red rule on top.
//   1. Hotline strip: the old home's nine "জরুরি হটলাইন" numbers, compact grid (3 / 9 per row).
//   2. Emblem, name and the page-255 contact lines | three link groups. On phones each group is a
//      <details> disclosure, so the footer is about half as tall; from lg the plain lists show.
//   3. The old site's "গুরুত্বপূর্ণ লিংক".
//   4. Bottom bar: copyright + last update | policy links; the art credit in small type below.
// Every value comes from facts.ts.
import Link from "next/link"
import { ArrowUpRight, Bank, CaretDown, EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/ssr"
import { SITE, CONTACT, IMPORTANT_LINKS, NATIONAL_HOTLINES } from "@workspace/content/facts"
import { MEDIA } from "@workspace/content/media-manifest"
import { bnDate, toBnDigits } from "@workspace/ui/lib/bn"
import { cn } from "@workspace/ui/lib/utils"
import { ART_CREDITS, HAS_HORIZON, SketchHorizon } from "./sketch-art"

const COLS: { title: string; links: [string, string][] }[] = [
  {
    title: "আমাদের সম্পর্কে",
    links: [["এক নজরে জেলা পরিষদ", "/about"], ["জেলা পরিচিতি", "/about/district"], ["জেলা পরিষদ ইতিহাস", "/about/history"], ["কর্মকর্তা / কর্মচারী", "/people"], ["কমিটি", "/committees"]],
  },
  {
    title: "সেবা",
    links: [["সিটিজেন চার্টার", "/services"], ["ডাকবাংলো", "/bungalows"], ["অভিযোগ দাখিল", "/complaints/new"], ["আবেদনের অবস্থা", "/track"]],
  },
  {
    title: "তথ্য",
    links: [["নোটিশ বোর্ড", "/notices"], ["নথিপত্র", "/documents"], ["তথ্য অধিকার", "/rti"], ["স্বচ্ছতা", "/transparency"]],
  },
]

const POLICY: [string, string][] = [["প্রবেশযোগ্যতা", "/accessibility"], ["গোপনীয়তা নীতি", "/privacy"], ["সাইট ম্যাপ", "/site-map"]]

const linkCls = "inline-flex min-h-11 items-center text-white/80 hover:text-white hover:underline"

function Links({ links }: { links: [string, string][] }) {
  return (
    <ul className="text-small">
      {links.map(([l, h]) => (
        <li key={h}>
          <Link className={linkCls} href={h}>{l}</Link>
        </li>
      ))}
    </ul>
  )
}

// The pages are built ahead of time, so "now" at build time is the date this version of the
// site was published: the national-portal footer line "সর্বশেষ হালনাগাদ".
const BUILT = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date())

export function SiteFooter() {
  const year = toBnDigits(BUILT.slice(0, 4))
  const row = "flex items-start gap-3 text-white/80"
  return (
    <footer data-site-footer className={cn("scene-night relative border-t-4 border-brand-red", HAS_HORIZON ? "mt-32 md:mt-44" : "mt-24")}>
      <SketchHorizon />

      {/* 1. Hotline strip */}
      <nav aria-labelledby="ft-hotline" className="border-b border-white/10 bg-white/[0.04]">
        <div className="content-grid">
          <div className="flex flex-col gap-4 py-6 xl:flex-row xl:items-center xl:gap-8">
            <p id="ft-hotline" className="flex shrink-0 items-center gap-2 font-display font-semibold text-white">
              <Phone aria-hidden weight="fill" className="size-5 text-white" /> জরুরি হটলাইন
            </p>
            <ul className="grid flex-1 grid-cols-3 gap-px bg-white/10 xl:grid-cols-9">
              {NATIONAL_HOTLINES.map((h) => (
                <li key={h.tel} className="bg-night">
                  <a href={`tel:${h.tel}`} className="flex h-full min-h-16 flex-col justify-center px-3 py-2.5 transition-colors hover:bg-white/[0.06]">
                    <span className="font-display text-h4 leading-tight font-bold text-white">{h.number}</span>
                    <span className="mt-0.5 text-micro leading-snug text-white/70" lang={h.lang}>{h.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      <div className="content-grid">
        {/* 2. Identity and contact | link groups */}
        <div className="grid gap-8 py-10 md:py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div>
            <div className="flex items-center gap-4">
              {MEDIA["brand-emblem"] ? (
                // eslint-disable-next-line @next/next/no-img-element -- tiny fixed-size logo
                <img src={MEDIA["brand-emblem"].src} alt="" width={48} height={48} className="size-12 shrink-0 rounded-full bg-white p-0.5" />
              ) : (
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/10">
                  <Bank aria-hidden weight="fill" className="size-6 text-white" />
                </span>
              )}
              <span>
                <span className="block font-display text-lead font-bold text-white">{SITE.name}</span>
                <span className="block text-small text-white/70">{SITE.ministry}, {SITE.government}</span>
              </span>
            </div>
            <address className="mt-6 space-y-3 text-small not-italic">
              <p className={row}><MapPin aria-hidden className="mt-1 size-5 shrink-0 text-white" />{CONTACT.address}</p>
              <p className={row}>
                <Phone aria-hidden className="mt-1 size-5 shrink-0 text-white" />
                {/* Each number stays whole on one line; on a narrow phone they wrap as a list. */}
                <span className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="whitespace-nowrap">
                    <a className="hover:text-white hover:underline" href={`tel:${CONTACT.officePhone.tel}`}>{CONTACT.officePhone.display}</a> (অফিস)
                  </span>
                  {CONTACT.mobiles.map((m) => (
                    <a key={m.tel} className="whitespace-nowrap hover:text-white hover:underline" href={`tel:${m.tel}`}>{m.display}</a>
                  ))}
                </span>
              </p>
              <p className={row}>
                <EnvelopeSimple aria-hidden className="mt-1 size-5 shrink-0 text-white" />
                <span className="flex flex-col">
                  {CONTACT.emails.map((e) => (
                    <a key={e} className="break-all hover:text-white hover:underline" href={`mailto:${e}`} lang="en">{e}</a>
                  ))}
                </span>
              </p>
            </address>
          </div>

          {/* Phones and tablets: one disclosure per group. */}
          <div className="border-t border-white/10 lg:hidden">
            {COLS.map((c) => (
              <details key={c.title} className="group border-b border-white/10">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-semibold text-white [&::-webkit-details-marker]:hidden">
                  {c.title}
                  <CaretDown aria-hidden weight="bold" className="size-4 text-white/70 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <nav aria-label={c.title} className="pb-3">
                  <Links links={c.links} />
                </nav>
              </details>
            ))}
          </div>

          {/* Desktop: three columns. */}
          <div className="hidden grid-cols-3 gap-8 lg:grid">
            {COLS.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <p className="font-semibold text-white">{c.title}</p>
                <span aria-hidden className="mt-2 block h-0.5 w-8 bg-brand-red" />
                <div className="mt-3"><Links links={c.links} /></div>
              </nav>
            ))}
          </div>
        </div>

        {/* 3. Important links */}
        <nav aria-labelledby="ft-links" className="flex flex-wrap items-center gap-x-5 border-t border-white/10 py-4 text-small text-white/80">
          <p id="ft-links" className="me-1 font-semibold text-white">গুরুত্বপূর্ণ লিংক</p>
          {IMPORTANT_LINKS.map((l) => (
            <a key={l.href} className="inline-flex min-h-11 items-center gap-0.5 hover:text-white hover:underline" href={l.href} rel="noopener noreferrer" target="_blank">
              {l.label}
              <ArrowUpRight aria-hidden className="size-3.5" />
              <span className="sr-only">(নতুন ট্যাবে খুলবে)</span>
            </a>
          ))}
        </nav>

        {/* 4. Bottom bar */}
        <div className="border-t border-white/10 py-5 text-small text-white/70">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            <p>
              © {year} {SITE.name} · সর্বস্বত্ব সংরক্ষিত · সর্বশেষ হালনাগাদ: <time dateTime={BUILT}>{bnDate(BUILT)}</time>
            </p>
            <nav aria-label="নীতি ও সাইট ম্যাপ">
              <ul className="flex flex-wrap gap-x-5 lg:shrink-0">
                {POLICY.map(([l, h]) => (
                  <li key={h}><Link className={linkCls} href={h}>{l}</Link></li>
                ))}
              </ul>
            </nav>
          </div>
          {ART_CREDITS.length ? <p className="mt-2 text-micro text-white/60">গ্রামবাংলার রেখাচিত্র: {ART_CREDITS.join(" · ")}</p> : null}
        </div>
      </div>
    </footer>
  )
}
