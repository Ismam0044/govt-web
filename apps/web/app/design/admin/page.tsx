// Admin CMS design sample (static screen). The real admin is a separate Next app on its
// own host behind SSO + MFA (PLAN §9, Phase 2); this page only shows its look so the
// design can be signed off together with the public site.
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ChartBar, ChatCircleText, FileText, House, ImageSquare, Megaphone, Bed, SignOut, Users } from "@phosphor-icons/react/ssr"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { bnDate, toBnDigits } from "@workspace/ui/lib/bn"
import { NOTICES } from "@workspace/content/data"
import { MEDIA_SLOTS } from "@workspace/content/media-slots"
import { MEDIA } from "@workspace/content/media-manifest"

export const metadata: Metadata = { title: "অ্যাডমিন নমুনা", robots: { index: false, follow: false } }

const NAV = [
  [House, "ড্যাশবোর্ড", true],
  [Megaphone, "নোটিশ", false],
  [FileText, "নথি ও পাতা", false],
  [ImageSquare, "ছবি ও ভিডিও", false],
  [ChatCircleText, "অভিযোগ", false],
  [Bed, "ডাকবাংলো অনুরোধ", false],
  [ChartBar, "স্বচ্ছতা", false],
  [Users, "ব্যবহারকারী ও ভূমিকা", false],
] as const

export default function AdminSample() {
  // Internal sign-off sheet: shown in development only; the live site answers "not found".
  if (process.env.NODE_ENV === "production") notFound()
  const total = Object.keys(MEDIA_SLOTS).length
  const filled = Object.keys(MEDIA).length
  return (
    <div className="content-grid py-10">
      <p className="mb-4 rounded-card border border-dashed border-red px-3 py-2 text-small text-red">নকশা নমুনা — আসল অ্যাডমিন আলাদা ঠিকানায়, দুই-ধাপ লগইনসহ চলবে।</p>
      <div className="col-wide grid overflow-hidden rounded-card border border-hairline bg-surface lg:grid-cols-[15rem_1fr]">
        <aside className="scene-inverse p-4">
          <p className="px-2 pb-4 font-display text-lg font-bold">জেলা পরিষদ · অ্যাডমিন</p>
          <ul className="space-y-1">
            {NAV.map(([Icon, l, a]) => (
              <li key={l}>
                <span className={`flex items-center gap-3 rounded-sm px-2 py-2 ${a ? "bg-surface-2" : ""}`}>
                  <Icon aria-hidden className="size-5" /> {l}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-8 flex items-center gap-2 px-2 text-small text-ink-muted"><SignOut aria-hidden /> লগআউট (১৫ মিনিট নিষ্ক্রিয়তায় স্বয়ংক্রিয়)</p>
        </aside>
        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-h2">ড্যাশবোর্ড</h1>
            <Button>নতুন নোটিশ</Button>
          </div>
          <dl className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              ["প্রকাশিত নোটিশ", toBnDigits(NOTICES.length)],
              ["ছবির জায়গা ভরা", `${toBnDigits(filled)} / ${toBnDigits(total)}`],
              ["অপেক্ষমাণ অভিযোগ", "—"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-card border border-hairline p-4">
                <dt className="text-small text-ink-muted">{k}</dt>
                <dd className="font-display text-h3 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <h2 className="mt-8 text-h3">সাম্প্রতিক নোটিশ</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left">
              <thead className="border-b border-hairline text-small text-ink-muted">
                <tr><th scope="col" className="py-2">শিরোনাম</th><th scope="col">ধরন</th><th scope="col">তারিখ</th><th scope="col">অবস্থা</th></tr>
              </thead>
              <tbody>
                {NOTICES.slice(0, 6).map((n, i) => (
                  <tr key={n.id} className="border-b border-hairline">
                    <td className="py-3 pr-4">{n.title}</td>
                    <td className="pr-4 text-ink-muted">{n.category}</td>
                    <td className="pr-4 whitespace-nowrap text-ink-muted"><time dateTime={n.date}>{bnDate(n.date)}</time></td>
                    <td>{i === 0 ? <Badge variant="secondary">পর্যালোচনায়</Badge> : <Badge>প্রকাশিত</Badge>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-small text-ink-muted">প্রতিটি পরিবর্তন অডিট লগে যায়: কে, কখন, কী বদলালেন। প্রকাশের আগে দ্বিতীয় কর্মকর্তার অনুমোদন লাগে।</p>
        </div>
      </div>
    </div>
  )
}
