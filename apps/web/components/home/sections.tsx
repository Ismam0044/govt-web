// Home sections (v6). Each carries a block the OLD home page had. The এক নজরে figures moved
// into the hero panel in v6 (app/page.tsx).
//   Leaders     ← 13754501 "Governor's few words" band; old home "প্রশাসক" + "নির্বাহী কর্মকর্তা"
//   InfoCorner  ← 13754501 "Community & Citizens Corner" link columns; old home sidebar blocks
// Colours stay the client's: night green ground, green actions, red as the one hot accent
// (18080516 navy/red two-tone → night-green/red). No text beyond the source's own labels.
import Link from "next/link"
import { CaretRight, Circle } from "@phosphor-icons/react/ssr"
import { Reveal } from "@workspace/ui/components/motion/reveal"
import { bnDate } from "@workspace/ui/lib/bn"
import { LEADERS } from "@workspace/content/data"
import { MediaSlot } from "@/components/media/media-slot"
import { ArrowBox, card, linkCard, SectionHead } from "@/components/site/kit"

/* ───────── প্রশাসক ও নির্বাহী কর্মকর্তা ───────── */
export function Leaders() {
  const people = LEADERS.filter((p) => !p.vacant)
  return (
    <section aria-labelledby="leaders-title" className="defer-render pb-20 md:pb-28">
      <div className="content-grid">
        <SectionHead id="leaders-title" title="প্রশাসন" href="/people" cta="কর্মকর্তা / কর্মচারী" />
        <Reveal as="ul" className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {people.map((p) => (
            <li key={p.slug} data-reveal>
              <Link href={`/people/${p.slug}`} className={`grid grid-cols-[8.5rem_1fr] sm:grid-cols-[11rem_1fr] ${linkCard}`}>
                <div className="relative aspect-[4/5] overflow-hidden">
                  {p.slot ? <MediaSlot id={p.slot} fill sizes="176px" /> : null}
                </div>
                <div className="flex flex-col justify-center p-5">
                  <span className="inline-flex rounded-btn bg-brand-red px-2.5 py-0.5 text-micro font-semibold text-white">{p.role}</span>
                  <span className="mt-3 block font-display text-h3 font-semibold group-hover:text-green">{p.name}</span>
                  {p.cadre ? <span className="block text-ink-muted">{p.cadre}</span> : null}
                  {p.joined ? <span className="mt-1 block text-small text-ink-muted">যোগদানের তারিখ: <time dateTime={p.joined}>{bnDate(p.joined)}</time></span> : null}
                  <span className="mt-4 flex items-center gap-3 font-semibold text-green">
                    বিস্তারিত দেখুন <ArrowBox />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

/* ───────── তথ্য কর্নার: the old home's six link blocks, in the old order, every item ─────────
   href null = the old post is empty (posts 2235, 2238, 2241, 349, 351, 353, 367, 369, 2253):
   the label stays, as text, with a plain note instead of a link to an empty page. */
const CORNER: { title: string; links: [string, string | null][] }[] = [
  { title: "আমাদের সম্পর্কে", links: [["কর্মকর্তাবৃন্দ", "/people"], ["কর্মচারীবৃন্দ", "/people#staff-h"], ["যোগাযোগ", "/contact"]] },
  { title: "সামাজিক কাজ", links: [["বৃত্তি", null], ["আর্থিক সহযোগিতা", null], ["প্রশিক্ষণ", null]] },
  { title: "বার্ষিক কর্মসম্পাদন চুক্তি", links: [["এপিএ নির্দেশিকা/পরিপত্র", null], ["চুক্তিসমূহ", null], ["পরিবীক্ষণ ও মূল্যায়ন প্রতিবেদন", null]] },
  { title: "তথ্য অধিকার", links: [["তথ্য প্রদানকারী কর্মকর্তা", "/rti"], ["বিকল্প তথ্য প্রদানকারী কর্মকর্তা", "/rti"], ["আপীল কর্তৃপক্ষ", "/rti"]] },
  { title: "শুদ্ধাচার কৌশল কর্মপরিকল্পনা", links: [["শুদ্ধাচার কৌশল কর্মপরিকল্পনা", null], ["ফোকাল পয়েন্ট ও বিকল্প কর্মকর্তা", null], ["ত্রৈমাসিক প্রতিবেদন", "/documents#g2"]] },
  { title: "সেবা প্রদান প্রতিশ্রুতি", links: [["সেবা প্রদান প্রতিশ্রুতি", "/services"], ["ফোকাল পয়েন্ট কর্মকর্তা", null], ["ত্রৈমাসিক/মূল্যায়ন প্রতিবেদন", "/documents#g2"]] },
]

export function InfoCorner() {
  return (
    <section aria-labelledby="corner-title" className="defer-render pb-20 md:pb-28">
      <div className="content-grid">
        <div className={`p-6 md:p-10 ${card}`}>
          <h2 id="corner-title" className="font-display text-h2 font-semibold">তথ্য কর্নার</h2>
          <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {CORNER.map((g) => (
              <nav key={g.title} aria-label={`তথ্য কর্নার: ${g.title}`}>
                <p className="flex items-center gap-2 font-semibold">
                  <Circle aria-hidden weight="fill" className="size-2.5 text-red" /> {g.title}
                </p>
                <ul className="mt-3 space-y-1 border-l border-hairline pl-4">
                  {g.links.map(([l, h]) => (
                    <li key={l}>
                      {h ? (
                        <Link href={h} className="inline-flex min-h-11 items-center text-ink-muted hover:text-green hover:underline">{l}</Link>
                      ) : (
                        <span className="flex min-h-11 flex-wrap items-center gap-x-2 text-ink-muted">
                          {l} <span className="text-micro">(এখনো প্রকাশিত হয়নি)</span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
