// Home v8.7 (client reference "WORLGOV", 2026-12-24): a white page; the hero is a split light band
// with a faint grid: text and actions left, one photo with the newest notice right. Square corners, no
// shadows, #008532 national-portal green; dark green only in the footer, red the one hot accent.
// Order: hero → এক নজরে (the old site's sentence + fact-sheet figures) → service
// categories → notices beside the "online" card → popular services → administration → তথ্য কর্নার.
// (Gallery and the history timeline removed: client, 2026-12-24.)
// Patterns: struq hero-still + Reveal, airbnb soft cards, ui-ux-pro-max 44px targets. Nothing invented.

import type { Icon } from "@phosphor-icons/react"
import Link from "next/link"
import {
  ArrowRight,
  Files,
  Handshake,
  HardHat,
  HouseLine,
  CaretRight,
  FilePdf,
  FileImage,
  GraduationCap,
  ListChecks,
  Megaphone,
  Bell,
  MegaphoneSimple,
  Scroll,
  Phone,
  Timer,
} from "@phosphor-icons/react/ssr"
import { Reveal } from "@workspace/ui/components/motion/reveal"
import { bnDate } from "@workspace/ui/lib/bn"
import { CONTACT, SITE } from "@workspace/content/facts"
import { NOTICES, FACT_SHEET_UPDATED } from "@workspace/content/data"
import { ZP_HISTORY } from "@workspace/content/articles"
import type { SlotId } from "@workspace/content/media-slots"
import { MediaSlot } from "@/components/media/media-slot"
import { CountUp } from "@/components/home/count-up"
import { InfoCorner, Leaders } from "@/components/home/sections"
import { CardAction, CardTitle, IconTile, SectionHead, Tag, card, linkCard, pill } from "@/components/site/kit"
import { SketchSpot } from "@/components/site/sketch-art"

type IconT = Icon

const TOPICS = [
  ["ডাকবাংলো", "/bungalows"],
  ["টেন্ডার", "/notices?category=টেন্ডার"],
  ["লাইসেন্স নবায়ন", "/services/licence-renewal"],
  ["শিক্ষা বৃত্তি", "/services/education-stipend"],
  ["বাজেট ও হিসাব", "/documents"],
] as const

const CATEGORIES: { icon: IconT; title: string; text: string; href: string }[] = [
  { icon: HardHat, title: "উন্নয়ন প্রকল্প", text: "এডিপি প্রকল্প, বাস্তবায়ন ও অগ্রগতি", href: "/services/development-projects" },
  { icon: Handshake, title: "ইজারা ও বরাদ্দ", text: "পুকুর, জমি, দোকান ও মিলনায়তন", href: "/services/pond-land-lease" },
  { icon: Scroll, title: "ঠিকাদারী", text: "লাইসেন্স, নবায়ন, বিল ও জামানত", href: "/services/contractor-licence" },
  { icon: GraduationCap, title: "শিক্ষা ও সহায়তা", text: "শিক্ষা বৃত্তি ও আর্থিক সহায়তা", href: "/services/education-stipend" },
  { icon: HouseLine, title: "ডাকবাংলো", text: "ডাকবাংলোতে সাময়িক আবাসন সুবিধা", href: "/bungalows" },
  { icon: Files, title: "তথ্য ও নথি", text: "বাজেট, প্রতিবেদন ও তথ্য অধিকার", href: "/documents" },
]

/** এক নজরে figures, straight from the fact-sheet rows. */
const FIGURES = [
  { v: 1988, plain: true, unit: "", k: "প্রতিষ্ঠার সন" },
  { v: 29, unit: "টি", k: "জেলা পরিষদের মোট রাস্তা" },
  { v: 147, unit: "টি", k: "দোকান সংখ্যা" },
  { v: 18, unit: "টি", k: "যাত্রী ছাউনী সংখ্যা" },
]

const blockText = (i: number) => {
  const b = ZP_HISTORY.blocks[i] as { text?: string } | undefined
  return b?.text ?? ""
}
/** "১৯৮৮ সালে ঠাকুরগাঁও জেলা বোর্ড গঠিত হয়।" — the old site's own sentence. */
const FOUNDED = blockText(6)

const POPULAR: { slot: SlotId; title: string; text: string; href: string }[] = [
  { slot: "service-bungalow", title: "ডাকবাংলোয় থাকার অনুরোধ", text: "অনলাইনে তারিখ ও কক্ষ বেছে অনুরোধ", href: "/bungalows" },
  { slot: "service-licence", title: "ঠিকাদারী লাইসেন্স", text: "তালিকাভুক্তি/নবায়ন", href: "/services/contractor-licence" },
  { slot: "service-stipend", title: "শিক্ষা বৃত্তি", text: "সিটিজেন চার্টার, সেবা ৪", href: "/services/education-stipend" },
]

const ONLINE: { icon: IconT; title: string; href: string; tone: "red" | "green" }[] = [
  { icon: MegaphoneSimple, title: "অভিযোগ দাখিল করে ট্র্যাকিং নম্বর নিন", href: "/complaints/new", tone: "red" },
  { icon: Timer, title: "আবেদনের অবস্থা দেখুন", href: "/track", tone: "green" },
  { icon: HouseLine, title: "ডাকবাংলোয় থাকার অনুরোধ পাঠান", href: "/bungalows", tone: "green" },
]

const DAY = new Intl.DateTimeFormat("bn-BD", { day: "numeric", timeZone: "Asia/Dhaka" })
const MON = new Intl.DateTimeFormat("bn-BD", { month: "short", timeZone: "Asia/Dhaka" })
const at = (iso: string) => new Date(iso + "T00:00:00+06:00")

export default function Home() {
  const latest = NOTICES.slice(0, 5)
  const announcement = NOTICES.find((n) => n.id === "4216")!
  const newest = NOTICES[0]!

  return (
    <>
      {/* ───────── Hero v8.7 (client's choice "A", 2026-12-24) ─────────
          Split on the band-grid ground. Left: the latest-announcement link, the heading, one line,
          three actions (citizen charter, complaint, notice board) and the popular topics. Right: the
          one hero photo with a green edge and the newest notice as a floating card. Search lives in
          the header, so the hero has no second search box. Phones: text, then photo, then card. */}
      <section aria-labelledby="hero-title" className="band-grid border-b border-hairline">
        <div className="content-grid">
          <div className="grid grid-cols-1 items-center gap-10 pt-10 pb-16 md:pt-14 lg:grid-cols-2 lg:gap-14 lg:pb-20">
            <div>
              <Link
                href={`/notices/${announcement.id}`}
                data-hero-in
                className="group inline-flex max-w-full items-center gap-2.5 rounded-btn border border-hairline bg-surface py-1 pr-3 pl-1 text-small font-medium text-ink transition-colors hover:border-green"
              >
                <span className="shrink-0 rounded-btn bg-brand-red px-2 py-0.5 text-micro font-semibold text-white">সর্বশেষ ঘোষণা</span>
                <span className="min-w-0 truncate">{announcement.title}</span>
                <CaretRight aria-hidden weight="bold" className="size-3.5 shrink-0 text-green transition-transform group-hover:translate-x-0.5" />
              </Link>
              <h1 id="hero-title" className="mt-6 font-display text-hero font-semibold text-ink" data-hero-in style={{ ["--d" as string]: "0.06s" }}>
                জেলা পরিষদের <span className="text-green">সব সেবা ও তথ্য</span>, এক জায়গায়
              </h1>
              <p className="mt-4 max-w-xl text-lead text-ink-muted" data-hero-in style={{ ["--d" as string]: "0.12s" }}>
                সেবা খুঁজুন, তথ্য জানুন, আবেদন ও অভিযোগ করুন — {SITE.name}।
              </p>
              <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap" data-hero-in style={{ ["--d" as string]: "0.2s" }}>
                <Link href="/services" className={pill.primary}><ListChecks aria-hidden weight="fill" className="size-5" /> সিটিজেন চার্টার</Link>
                <Link href="/complaints/new" className={pill.red}><Megaphone aria-hidden weight="fill" className="size-5" /> অভিযোগ করুন</Link>
                <Link href="/notices" className={pill.quiet}><Bell aria-hidden className="size-5" /> নোটিশ বোর্ড</Link>
              </div>
              <nav aria-label="জনপ্রিয় বিষয়" className="mt-5" data-hero-in style={{ ["--d" as string]: "0.28s" }}>
                <ul className="flex flex-wrap items-center gap-x-1">
                  <li className="me-1 text-small text-ink-muted">জনপ্রিয়:</li>
                  {TOPICS.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="inline-flex min-h-11 items-center px-2 text-small font-medium text-green underline underline-offset-4 hover:text-green-deep">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="relative lg:mb-6" data-hero-in style={{ ["--d" as string]: "0.24s" }}>
              <div className="relative aspect-[4/3] overflow-hidden border-l-4 border-brand-green">
                <MediaSlot id="home-hero" fill priority sizes="(min-width: 1024px) 45vw, 100vw" />
              </div>
              <Link
                href={`/notices/${newest.id}`}
                className="group relative mx-4 -mt-10 block border border-hairline border-t-4 border-t-brand-red bg-surface p-5 shadow-float transition-colors hover:border-green sm:mx-8 lg:absolute lg:-bottom-8 lg:-left-8 lg:mx-0 lg:mt-0 lg:w-80"
              >
                <span className="block text-micro font-semibold text-red">সর্বশেষ নোটিশ · <time dateTime={newest.date}>{bnDate(newest.date)}</time></span>
                <span className="mt-1 line-clamp-2 block font-semibold text-ink group-hover:text-green">{newest.title}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-small font-semibold text-green">নোটিশটি দেখুন <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" /></span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── এক নজরে (in place of the reference's "Mission statement") ─────────
          Centred, on white. The sentence is the old site's own (জেলা পরিষদ ইতিহাস); the figures are
          its fact sheet. No invented mission text. */}
      <section aria-labelledby="glance-title" className="py-20 md:py-28">
        <div className="content-grid">
          <div className="mx-auto max-w-3xl text-center">
            {/* v8.2: birds from the client's drawing, flying over the one centred heading. */}
            <SketchSpot name="birds" className="mx-auto mb-5 h-10 w-36 opacity-60 md:h-12 md:w-44" />
            <Reveal y={16}><h2 data-reveal id="glance-title" className="font-display text-h2 font-semibold">এক নজরে জেলা পরিষদ</h2></Reveal>
            <p className="mt-5 text-lead text-ink-muted">{FOUNDED}</p>
          </div>
          <dl className="mx-auto mt-12 grid max-w-5xl grid-cols-2 border-y border-hairline md:grid-cols-4">
            {FIGURES.map((f, i) => (
              <div key={f.k} className={`flex flex-col items-center px-4 py-8 text-center ${i % 2 ? "border-s border-hairline" : ""} ${i > 0 ? "md:border-s md:border-hairline" : ""} ${i > 1 ? "max-md:border-t max-md:border-hairline" : ""}`}>
                <dt className="order-2 mt-1 text-small text-ink-muted">{f.k}</dt>
                <dd className="order-1 font-display text-stat font-semibold whitespace-nowrap text-green tabular">
                  <CountUp value={f.v} plain={f.plain} />
                  <span className="text-lead font-medium">{f.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-center text-small text-ink-muted">
            সর্বশেষ হালনাগাদ: <time dateTime={FACT_SHEET_UPDATED}>{bnDate(FACT_SHEET_UPDATED)}</time> ·{" "}
            <Link href="/about" className="font-medium text-green underline underline-offset-4 hover:text-green-deep">সব তথ্য</Link>
          </p>
        </div>
      </section>

      {/* ───────── Service categories ───────── */}
      <section aria-labelledby="cat-title" className="pb-20 md:pb-28">
        <div className="content-grid">
          <SectionHead id="cat-title" title="সেবা ও তথ্য" href="/services" cta="সিটিজেন চার্টার" />
          <Reveal as="ul" className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-hairline bg-hairline md:grid-cols-3 xl:grid-cols-6" stagger={0.05}>
            {CATEGORIES.map((c) => (
              <li key={c.href} data-reveal className="bg-surface">
                <Link href={c.href} className="group flex h-full flex-col items-start p-6 transition-colors hover:bg-green-tint/50">
                  <IconTile icon={c.icon} className="transition-colors duration-300 group-hover:bg-brand-green-hover" />
                  <span className="mt-4 font-display font-semibold text-ink group-hover:text-green">{c.title}</span>
                  <span className="mt-1 text-small text-ink-muted">{c.text}</span>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ───────── Notices + the online card ───────── */}
      <section aria-labelledby="news-title" className="py-20 md:py-28">
        <div className="content-grid">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-12">
            <div>
              <SectionHead id="news-title" title="সর্বশেষ নোটিশ" text="টেন্ডার ও এনওসি" href="/notices" cta="সব নোটিশ" />
              <Reveal as="ul" className={`mt-8 divide-y divide-hairline overflow-hidden ${card}`} stagger={0.04}>
                {latest.map((n) => (
                  <li key={n.id} data-reveal>
                    <Link href={`/notices/${n.id}`} className="group flex items-center gap-5 px-5 py-4 transition-colors duration-300 hover:bg-surface-2/60 sm:px-6">
                      <time dateTime={n.date} className="grid w-14 shrink-0 place-items-center rounded-xl bg-green-tint py-2 text-center text-green-deep">
                        <span className="font-display text-h3 font-semibold">{DAY.format(at(n.date))}</span>
                        <span className="text-micro">{MON.format(at(n.date))}</span>
                      </time>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-ink transition-colors group-hover:text-green">{n.title}</span>
                        <span className="mt-1.5 flex flex-wrap items-center gap-3 text-small text-ink-muted">
                          <Tag tone={n.category === "টেন্ডার" ? "green" : "neutral"}>{n.category}</Tag>
                          <span className="inline-flex items-center gap-1">
                            {n.file.type === "PDF" ? <FilePdf aria-hidden className="size-4" /> : <FileImage aria-hidden className="size-4" />}
                            {n.file.type}
                          </span>
                        </span>
                      </span>
                      <ArrowRight aria-hidden className="size-5 shrink-0 text-ink-muted transition-[translate,color] duration-300 group-hover:translate-x-1 group-hover:text-green" />
                    </Link>
                  </li>
                ))}
              </Reveal>
            </div>

            <aside aria-labelledby="online-title" className="self-start lg:sticky lg:top-28 lg:mt-[5.5rem]">
              <div className={`p-6 md:p-7 ${card}`}>
                <CardTitle id="online-title">ঘরে বসেই সেবা নিন</CardTitle>
                <p className="mt-2 text-small text-ink-muted">অফিসে না এসেও আবেদন, অভিযোগ আর তার অগ্রগতি দেখুন — যেকোনো জায়গা থেকে।</p>
                <ul className="mt-6 space-y-2">
                  {ONLINE.map((o) => (
                    <li key={o.href}>
                      <Link href={o.href} className="group flex min-h-16 items-center gap-4 border border-hairline px-4 py-3 transition-colors duration-300 hover:border-green hover:bg-green-tint/40">
                        <IconTile tone={o.tone} size="sm" icon={o.icon} />
                        <span className="flex-1 font-medium text-ink">{o.title}</span>
                        <CaretRight aria-hidden weight="bold" className="size-4 text-ink-muted transition-transform duration-300 group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-hairline pt-5">
                  <p className="font-semibold">সেবা পেতে সমস্যা হচ্ছে?</p>
                  <p className="mt-1 text-small text-ink-muted">দেরি, হয়রানি বা অনিয়ম হলে জানান। প্রতিটি অভিযোগ একটি ট্র্যাকিং নম্বর পায়।</p>
                  <a href={`tel:${CONTACT.officePhone.tel}`} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-green hover:underline">
                    <Phone aria-hidden className="size-5" /> {CONTACT.officePhone.display}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ───────── Popular citizen-charter services ───────── */}
      <section aria-labelledby="pop-title" className="defer-render pb-20 md:pb-28">
        <div className="content-grid">
          <SectionHead id="pop-title" title="জনপ্রিয় সেবা" href="/services" cta="সব সেবা" />
          <Reveal as="ul" className="mt-8 grid gap-6 md:grid-cols-3">
            {POPULAR.map((s) => (
              <li key={s.slot} data-reveal>
                <Link href={s.href} className={`flex flex-col ${linkCard}`}>
                  <div className="relative aspect-[7/5] overflow-hidden">
                    <MediaSlot id={s.slot} fill sizes="(min-width: 768px) 30vw, 100vw" className="transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                  </div>
                  <div className="flex-1 p-5">
                    <span className="block font-display text-h4 font-semibold text-ink transition-colors group-hover:text-green">{s.title}</span>
                    <span className="mt-1 block text-small text-ink-muted">{s.text}</span>
                  </div>
                  <CardAction />
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <Leaders />
      <InfoCorner />
    </>
  )
}
