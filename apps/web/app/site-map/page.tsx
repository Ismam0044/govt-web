// সাইট ম্যাপ: every page of the site in its menu groups (built from components/site/site-pages.ts,
// the same list as sitemap.xml). One of the "several ways to find a page" (WCAG 2.4.5).
import type { Metadata } from "next"
import Link from "next/link"
import { CaretRight, House } from "@phosphor-icons/react/ssr"
import { BUNGALOWS, SERVICES } from "@workspace/content/data"
import { PageHeader } from "@/components/site/page-header"
import { SITE_MAP } from "@/components/site/site-pages"
import { CardTitle, card } from "@/components/site/kit"

export const metadata: Metadata = { title: "সাইট ম্যাপ" }

const item =
  "group flex min-h-11 items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-surface-2 hover:text-green"

export default function SiteMapPage() {
  return (
    <>
      <PageHeader title="সাইট ম্যাপ" lead="এই ওয়েবসাইটের সব পাতা, মেনুর ক্রমে।" />
      <div className="content-grid">
        <p className="mb-6">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-green underline underline-offset-4 hover:text-green-deep"
          >
            <House aria-hidden className="size-5" /> প্রথম পাতা
          </Link>
        </p>
        {/* Columns (not a grid): long and short groups stack without empty gaps. */}
        <div className="gap-6 md:columns-2 xl:columns-3">
          {SITE_MAP.map((g, i) => (
            <section
              key={g.label}
              aria-labelledby={`sm${i}`}
              className={`mb-6 break-inside-avoid p-6 ${card}`}
            >
              <CardTitle id={`sm${i}`}>{g.label}</CardTitle>
              <ul className="mt-4 space-y-0.5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={item}>
                      <CaretRight
                        aria-hidden
                        weight="bold"
                        className="size-3.5 shrink-0 text-green"
                      />
                      {l.label}
                    </Link>
                    {l.href === "/services" ? (
                      <ul className="ms-6 border-s border-hairline ps-3">
                        {SERVICES.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}`}
                              className={`${item} text-small`}
                            >
                              {s.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : l.href === "/bungalows" ? (
                      <ul className="ms-6 border-s border-hairline ps-3">
                        {BUNGALOWS.map((b) => (
                          <li key={b.slug}>
                            <Link
                              href={`/bungalows/${b.slug}`}
                              className={`${item} text-small`}
                            >
                              {b.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
