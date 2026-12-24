// Template: notice detail v7. The source notices are scans or PDFs: shown in the page (scans page
// by page, each with a download link) once the files are in public/notices/; until then an honest
// "not yet added" panel with the office phone. No internal build notes on public pages.
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ArrowSquareOut, CalendarBlank, DownloadSimple, FileImage, FilePdf, Info, Tag as TagIcon } from "@phosphor-icons/react/ssr"
import { bnDate, toBnDigits } from "@workspace/ui/lib/bn"
import { NOTICES } from "@workspace/content/data"
import { CONTACT, SITE } from "@workspace/content/facts"
import { PageHeader } from "@/components/site/page-header"
import { JsonLd } from "@/components/site/json-ld"
import { CardTitle, IconTile, card, link, pill } from "@/components/site/kit"

export function generateStaticParams() {
  return NOTICES.map((n) => ({ id: n.id }))
}

export async function generateMetadata({ params }: PageProps<"/notices/[id]">): Promise<Metadata> {
  const { id } = await params
  const n = NOTICES.find((x) => x.id === id)
  if (!n) return { title: "পাওয়া যায়নি" }
  // Two old posts share a title (4216, 3952): the date keeps each page title unique (WCAG 2.4.2).
  const shared = NOTICES.some((x) => x.id !== n.id && x.title === n.title)
  return { title: shared ? `${n.title} (${bnDate(n.date)})` : n.title }
}

export default async function NoticePage({ params }: PageProps<"/notices/[id]">) {
  const { id } = await params
  const n = NOTICES.find((x) => x.id === id)
  if (!n) notFound()
  const more = NOTICES.filter((x) => x.id !== n.id).slice(0, 4)
  const files = n.file.src ?? []

  return (
    <>
      <PageHeader title={n.title} crumbs={[{ label: "নোটিশ বোর্ড", href: "/notices" }]} />
      <div className="content-grid">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="space-y-6">
            <ul className="grid gap-4 sm:grid-cols-2">
              <li className={`flex items-center gap-4 p-5 ${card}`}>
                <IconTile icon={CalendarBlank} />
                <dl className="flex flex-col-reverse"><dt className="text-small text-ink-muted">প্রকাশের তারিখ</dt><dd className="text-lead font-semibold"><time dateTime={n.date}>{bnDate(n.date)}</time></dd></dl>
              </li>
              <li className={`flex items-center gap-4 p-5 ${card}`}>
                <IconTile icon={TagIcon} />
                <dl className="flex flex-col-reverse"><dt className="text-small text-ink-muted">ধরন</dt><dd className="text-lead font-semibold">{n.category}</dd></dl>
              </li>
            </ul>

            {/* The original notice. Files live in public/notices/ (data.ts → file.src). Scans are shown
                page by page; a PDF opens in the browser's own viewer. Always with a download link,
                so nobody has to read a scan inside the page (BD guideline: accessible documents). */}
            <section aria-labelledby="doc-h" className={`overflow-hidden ${card}`}>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline p-5 md:px-6">
                <div className="flex items-center gap-4">
                  <IconTile tone={n.file.type === "PDF" ? "red" : "neutral"} icon={n.file.type === "PDF" ? FilePdf : FileImage} />
                  <div>
                    <h2 id="doc-h" className="font-semibold">মূল নোটিশ</h2>
                    <p className="text-small text-ink-muted">{n.file.type === "PDF" ? "PDF নথি" : "স্ক্যান করা ছবি"}{n.file.count ? ` · ${toBnDigits(n.file.count)} পাতা` : ""}</p>
                  </div>
                </div>
                {files.length ? (
                  <a href={files[0]} download className={pill.primary}>
                    <DownloadSimple aria-hidden /> ডাউনলোড{files.length > 1 ? ` (পাতা ১)` : ""}
                  </a>
                ) : null}
              </div>

              {files.length ? (
                n.file.type === "PDF" ? (
                  <div className="p-5 md:p-6">
                    <a href={files[0]} target="_blank" rel="noopener" className={`inline-flex items-center gap-2 ${link}`}>
                      নথিটি নতুন ট্যাবে খুলুন <ArrowSquareOut aria-hidden />
                    </a>
                  </div>
                ) : (
                  <ol className="space-y-4 bg-surface-2 p-4 md:p-6">
                    {files.map((src, i) => (
                      <li key={src}>
                        <figure className="overflow-hidden rounded-xl border border-hairline bg-white">
                          {/* eslint-disable-next-line @next/next/no-img-element -- scans keep their own size */}
                          <img src={src} alt={`${n.title}, মূল নোটিশের পাতা ${toBnDigits(i + 1)}`} loading={i ? "lazy" : "eager"} className="h-auto w-full" />
                          <figcaption className="flex items-center justify-between gap-3 border-t border-hairline px-4 py-2 text-small text-ink-muted">
                            পাতা {toBnDigits(i + 1)}{files.length > 1 ? ` / ${toBnDigits(files.length)}` : ""}
                            <a href={src} download className={`inline-flex min-h-11 items-center gap-1.5 ${link}`}><DownloadSimple aria-hidden /> ডাউনলোড</a>
                          </figcaption>
                        </figure>
                      </li>
                    ))}
                  </ol>
                )
              ) : (
                <div className="flex gap-4 bg-gold-tint p-5 md:p-6">
                  <Info aria-hidden weight="fill" className="mt-0.5 size-6 shrink-0 text-gold-ink" />
                  <div>
                    <p className="font-semibold">মূল নথিটি এখনো এই পাতায় যোগ করা হয়নি</p>
                    <p className="mt-1 text-ink-muted">
                      নোটিশটির কপি প্রয়োজন হলে {SITE.name}-এর কার্যালয়ে যোগাযোগ করুন:{" "}
                      <a href={`tel:${CONTACT.officePhone.tel}`} className={link}>{CONTACT.officePhone.display}</a>
                    </p>
                  </div>
                </div>
              )}
            </section>

            <Link href="/notices" className={`inline-flex items-center gap-2 ${link}`}><ArrowLeft aria-hidden /> সব নোটিশ</Link>
          </div>

          <aside aria-labelledby="more-h" className={`self-start p-6 ${card}`}>
            <CardTitle id="more-h">আরও নোটিশ</CardTitle>
            <ul className="mt-4 space-y-2">
              {more.map((m) => (
                <li key={m.id}>
                  <Link href={`/notices/${m.id}`} className="group block rounded-xl p-3 hover:bg-surface-2/60">
                    <span className="block font-medium group-hover:text-green">{m.title}</span>
                    <span className="text-small text-ink-muted"><time dateTime={m.date}>{bnDate(m.date)}</time> · {m.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/notices" className={`mt-4 inline-flex items-center gap-1.5 ${link}`}>সব নোটিশ <ArrowRight aria-hidden className="size-4" /></Link>
          </aside>
        </div>
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "SpecialAnnouncement", name: n.title, datePosted: n.date, announcementLocation: { "@type": "GovernmentOffice", name: SITE.name } }} />
    </>
  )
}
