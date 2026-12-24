import Link from "next/link"
import { ArrowLeft, MagnifyingGlass } from "@phosphor-icons/react/ssr"
import { card, link } from "@/components/site/kit"
import { SketchSpot } from "@/components/site/sketch-art"

export const metadata = { title: "পাতা পাওয়া যায়নি", robots: { index: false } }

export default function NotFound() {
  return (
    <div className="content-grid py-20">
      <div className={`mx-auto w-full min-w-0 max-w-2xl p-6 text-center sm:p-8 md:p-14 ${card}`}>
        {/* v8.2: the bullock cart, still on its way (decoration; nothing sits on it). */}
        <SketchSpot name="cart" className="mx-auto mb-6 h-28 w-48 opacity-60 sm:h-36 sm:w-60" />
        <p className="font-display text-hero font-semibold text-green">৪০৪</p>
        <h1 className="mt-4 font-display text-h2 font-semibold">পাতাটি পাওয়া যায়নি</h1>
        <p className="mt-3 text-ink-muted">ঠিকানাটি ভুল হতে পারে, অথবা পাতাটি সরিয়ে নেওয়া হয়েছে। পুরনো সাইটের লিংক থেকে এলে নিচের খোঁজার ঘরে বিষয়টি লিখুন।</p>
        <form action="/search" role="search" aria-label="পাতাটি খুঁজুন" className="mx-auto mt-8 flex max-w-lg items-center gap-2 rounded-btn border border-hairline bg-surface p-1.5 pl-5 shadow-card focus-within:border-green focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-green">
          <label htmlFor="nf-q" className="sr-only">খুঁজুন</label>
          <MagnifyingGlass aria-hidden className="size-5 shrink-0 text-ink-muted" />
          <input id="nf-q" name="q" type="search" maxLength={100} placeholder="কী খুঁজছেন?" className="min-h-11 w-0 min-w-0 flex-1 bg-transparent outline-none" />
          <button type="submit" className="inline-flex min-h-11 items-center rounded-btn bg-brand-green px-5 font-semibold text-white hover:bg-brand-green-hover">খুঁজুন</button>
        </form>
        <Link href="/" className={`mt-8 inline-flex items-center gap-2 ${link}`}><ArrowLeft aria-hidden /> প্রথম পাতায় ফিরুন</Link>
      </div>
    </div>
  )
}
