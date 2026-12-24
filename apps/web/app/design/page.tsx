// Design sample for sign-off (PLAN §16, Phase 1): tokens, type, motifs, components and
// the full media-slot register with its photo brief. Not linked from the public menu
// and not indexed; removed or protected before launch.
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@workspace/ui/components/button"
import { Badge } from "@workspace/ui/components/badge"
import { MEDIA_SLOTS, type SlotId } from "@workspace/content/media-slots"
import { MEDIA } from "@workspace/content/media-manifest"
import { ART, ART_SLOTS } from "@workspace/content/art"
import { PageHeader } from "@/components/site/page-header"
import { MediaSlot } from "@/components/media/media-slot"
import { card, pill, Tag, IconTile, CardTitle } from "@/components/site/kit"
import { Bank } from "@phosphor-icons/react/ssr"

export const metadata: Metadata = { title: "নকশা নমুনা", robots: { index: false, follow: false } }

const SWATCHES = [
  ["paper", "পটভূমি", "৬০%"],
  ["surface", "কার্ড", "৬০%"],
  ["night", "রাতের সবুজ (হেডার, ফুটার)", "৩০%"],
  ["green", "সবুজ (প্রধান কাজ)", "৩০%"],
  ["green-deep", "গাঢ় সবুজ", "৩০%"],
  ["red", "লাল (একমাত্র উজ্জ্বল রং)", "১০%"],
  ["hairline", "রেখা", "সীমানা"],
  ["ink", "কালি", "লেখা"],
] as const

const TYPE = [
  ["text-hero", "প্রথম পাতার শিরোনাম", "জেলা পরিষদ, ঠাকুরগাঁও"],
  ["text-h1", "পাতার শিরোনাম", "সিটিজেন চার্টার"],
  ["text-h2", "অংশের শিরোনাম", "এক নজরে জেলা পরিষদ"],
  ["text-h3", "কার্ডের শিরোনাম", "ঠিকাদারী লাইসেন্স প্রদান"],
  ["text-h4", "উপশিরোনাম", "উৎসব অনুষ্ঠান"],
  ["text-stat", "সংখ্যা", "১৯৮৮"],
] as const

export default function DesignPage() {
  // Internal sign-off sheet: shown in development only; the live site answers "not found".
  if (process.env.NODE_ENV === "production") notFound()
  const slots = Object.keys(MEDIA_SLOTS) as SlotId[]
  const artSlots = Object.keys(ART_SLOTS) as (keyof typeof ART_SLOTS)[]
  return (
    <>
      <PageHeader title="নকশা নমুনা" lead="রং, অক্ষর, উপাদান ও ছবির জায়গা — অনুমোদনের জন্য এক পাতায়।" />
      <div className="content-grid space-y-20">
        <section aria-labelledby="c-h">
          <h2 id="c-h" className="text-h2">রং</h2>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {SWATCHES.map(([t, n, r]) => (
              <li key={t} className="overflow-hidden rounded-card border border-hairline bg-surface">
                <div className="h-20 border-b border-hairline" style={{ background: `var(--${t})` }} />
                <div className="p-3">
                  <p className="font-medium">{n}</p>
                  <p className="text-small text-ink-muted"><span lang="en">--{t}</span> · {r}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="t-h">
          <h2 id="t-h" className="text-h2">অক্ষর</h2>
          <div className="mt-6 space-y-4">
            {TYPE.map(([cls, name, sample]) => (
              <div key={cls} className="grid gap-1 border-b border-hairline pb-4 md:grid-cols-[10rem_1fr] md:items-baseline">
                <p className="text-micro text-ink-muted"><span lang="en">{cls}</span> · {name}</p>
                <p className={`font-display font-bold ${cls}`}>{sample}</p>
              </div>
            ))}
            <p className="measure text-lead">মূল লেখা: নোটো সেরিফ বাংলা ৪০০। যুক্তাক্ষর পরীক্ষা — ক্ষ, জ্ঞ, ন্ত্র, স্ক্র, ঙ্ক্ষ, র্‍য; সংখ্যা ১,২৩,৪৫৬.৭৮৯; ৳ ১,০০,০০০।</p>
            <p className="text-small text-ink-muted">ছোট লেখা ও তথ্যসূত্র — অক্ষরের মাঝে ফাঁক নেই, ইটালিক নেই।</p>
          </div>
        </section>

        <section aria-labelledby="u-h">
          <h2 id="u-h" className="text-h2">উপাদান</h2>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="button" className={pill.primary}>প্রধান কাজ</button>
            <button type="button" className={pill.outline}>দ্বিতীয় কাজ</button>
            <button type="button" className={pill.red}>অভিযোগ দাখিল</button>
            <button type="button" className={pill.quiet}>সাধারণ</button>
            <Tag tone="green">অনলাইনে আবেদন</Tag>
            <Tag tone="red">টেন্ডার</Tag>
            <Tag tone="warn">নমুনা</Tag>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className={`p-6 ${card}`}>
              <IconTile icon={Bank} />
              <CardTitle className="mt-4">কার্ড: সাদা, ২০px কোণ, হালকা ছায়া</CardTitle>
              <p className="mt-2 text-small text-ink-muted">বর্ডার রেখা + একটি নরম ছায়া। হোভারে উপরে ওঠে।</p>
            </div>
            <div className="scene-night flex flex-wrap items-center gap-3 rounded-card p-6">
              <span aria-hidden className="block h-1 w-12 bg-brand-red" />
              <button type="button" className={pill.red}>রাতের সবুজে প্রধান কাজ</button>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button>shadcn: প্রধান</Button>
            <Button variant="outline">দ্বিতীয়</Button>
            <Badge variant="secondary">ব্যাজ</Badge>
          </div>
        </section>

        <section aria-labelledby="s-h">
          <h2 id="s-h" className="text-h2">ছবি ও ভিডিওর জায়গা ({new Intl.NumberFormat("bn-BD").format(slots.length)}টি)</h2>
          <p className="mt-3 measure text-ink-muted">
            প্রতিটি জায়গার নাম, মাপ ও কী ছবি দরকার নিচে লেখা। ফাইল দিলে <code lang="en">apps/web/public/media/</code>-এ রেখে{" "}
            <code lang="en">packages/content/src/media-manifest.ts</code>-এ একই নামে যোগ করলেই বসে যাবে। খালি থাকা অবস্থায় দর্শকেরা একটি নিরপেক্ষ খালি জায়গা দেখবেন।
          </p>
          <ul className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {slots.map((id) => {
              const d = MEDIA_SLOTS[id]
              return (
                <li key={id}>
                  <MediaSlot id={id} label sizes="(min-width: 1024px) 30vw, 100vw" className="max-h-72" />
                  <p className="mt-3 font-medium">{d.label}</p>
                  <p className="text-small text-ink-muted">{d.brief}</p>
                  <p className="mt-1 text-small">{MEDIA[id] ? <span className="text-green">ভরা আছে</span> : <span className="text-red">খালি</span>}</p>
                </li>
              )
            })}
          </ul>
        </section>

        <section aria-labelledby="art-h">
          <h2 id="art-h" className="text-h2">পটভূমির স্কেচ আর্ট (গ্রাম বাংলা)</h2>
          <p className="mt-3 measure text-ink-muted">
            হাতে আঁকা রেখাচিত্র দিলে <code lang="en">apps/web/public/art/</code>-এ রেখে <code lang="en">packages/content/src/art.ts</code>-এ যোগ করলেই
            হালকা রঙে বসে যাবে। খালি থাকলে সাইটে কিছুই দেখাবে না।
          </p>
          <ul className="mt-4 measure list-disc space-y-1 ps-6 text-small text-ink-muted">
            <li>স্বচ্ছ পটভূমির PNG বা SVG; সাদা বাক্স নয়। রেখার রং যেকোনো, সাইট নিজে হালকা করে বসায়।</li>
            <li>শুধু সাজসজ্জা: ছবিতে কোনো লেখা, মানচিত্র বা লোগো নয় (WCAG ১.৪.৫)।</li>
            <li>পটভূমির শক্তি সর্বোচ্চ ০.০৮, যাতে ওপরের সব লেখা ৪.৫:১ পার্থক্য রাখে (WCAG ১.৪.৩)।</li>
            <li>ওজন: পটভূমি ≤ ৩০০ KB, দিগন্ত ≤ ২০০ KB। শিল্পীর নাম ও লাইসেন্স লিখতে হবে; ফুটারে দেখাবে।</li>
            <li>ডিভাইসের উচ্চ কনট্রাস্ট সেটিং, প্রিন্ট ও ডেটা-সাশ্রয়ী মোডে চিত্র সরে যায়। বিল্ডের আগে স্বয়ংক্রিয় যাচাই হয়।</li>
          </ul>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {artSlots.map((id) => (
              <li key={id} className={`${card} p-6`}>
                <p className="font-medium">{ART_SLOTS[id].label}</p>
                <p className="text-small text-ink-muted">{ART_SLOTS[id].size}</p>
                <p className="mt-1 text-small">{ART[id] ? <span className="text-green">ভরা আছে</span> : <span className="text-red">খালি</span>}</p>
              </li>
            ))}
          </ul>
        </section>

        <p><Link href="/design/admin" className="link-draw text-green">অ্যাডমিন প্যানেলের নমুনা দেখুন →</Link></p>
      </div>
    </>
  )
}
