"use client"
// The document list with an in-page filter (v7). Server HTML lists everything, so the page works
// without JavaScript; typing narrows the list by title, and the count is announced politely
// (WCAG 4.1.3). Group ids g0…gN stay stable: the নথিপত্র menu links to them.
import { useDeferredValue, useMemo, useState } from "react"
import {
  FileImage,
  FilePdf,
  FunnelSimple,
  LinkSimple,
  X,
} from "@phosphor-icons/react"
import { bnDate, toBnDigits, toLatinDigits } from "@workspace/ui/lib/bn"
import type { DocGroup, DocItem } from "@workspace/content/data"
import { CardTitle, IconTile, Tag, card } from "@/components/site/kit"
import { inputCls } from "@/components/forms/form-bits"
import { SketchSpot } from "@/components/site/sketch-art"

/** Lower-case, Latin digits, no extra spaces: "২০২৬" and "2026" match each other. */
const norm = (s: string) =>
  toLatinDigits(s).toLowerCase().replace(/\s+/g, " ").trim()

export function DocumentLibrary({
  groups,
  docs,
}: {
  groups: DocGroup[]
  docs: DocItem[]
}) {
  const [q, setQ] = useState("")
  const query = norm(useDeferredValue(q))
  // Each document's search text is normalised once, not on every keystroke.
  const hay = useMemo(() => docs.map((d) => norm(`${d.title} ${d.group} ${d.type}`)), [docs])
  // One pass per keystroke (O(n)): the matches, already sorted into their groups.
  const byGroup = useMemo(() => {
    const m = new Map<DocGroup, DocItem[]>(groups.map((g) => [g, []]))
    docs.forEach((d, i) => {
      if (!query || hay[i]!.includes(query)) m.get(d.group)?.push(d)
    })
    return m
  }, [docs, groups, hay, query])
  let shownCount = 0
  byGroup.forEach((items) => (shownCount += items.length))

  return (
    <div className="space-y-6">
      <div role="search" aria-label="নথিপত্র খুঁজুন" className={`p-5 md:p-6 ${card}`}>
        <label
          htmlFor="doc-q"
          className="flex items-center gap-2 font-semibold"
        >
          <FunnelSimple aria-hidden className="size-5 text-green" /> নথি খুঁজুন
        </label>
        <div className="relative mt-3">
          <input
            id="doc-q"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            maxLength={80}
            placeholder="যেমন: বাজেট, ২০২৫, বিধিমালা"
            aria-describedby="doc-count"
            className={`${inputCls} pe-12`}
          />
          {q ? (
            <button
              type="button"
              onClick={() => setQ("")}
              className="absolute inset-y-0 end-1 my-auto grid size-11 place-items-center rounded-lg text-ink-muted hover:text-ink"
            >
              <X aria-hidden className="size-5" />
              <span className="sr-only">খোঁজা মুছুন</span>
            </button>
          ) : null}
        </div>
        <p
          id="doc-count"
          aria-live="polite"
          className="mt-2 text-small text-ink-muted"
        >
          {query
            ? `${toBnDigits(shownCount)}টি নথি পাওয়া গেছে`
            : `মোট ${toBnDigits(docs.length)}টি নথি`}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <nav
          aria-label="নথির ধরন"
          className={`self-start p-5 lg:sticky lg:top-28 ${card}`}
        >
          <p className="text-small font-semibold text-ink-muted">নথির ধরন</p>
          <ul className="mt-3 grid grid-cols-2 gap-1 lg:block lg:space-y-1">
            {groups.map((g, i) => {
              const n = byGroup.get(g)!.length
              return (
                <li key={g}>
                  <a
                    className={`flex min-h-11 items-center justify-between gap-2 rounded-lg px-3 py-2 hover:bg-surface-2 hover:text-green ${n ? "" : "text-ink-muted"}`}
                    href={`#g${i}`}
                  >
                    {g}
                    <span className="text-small text-ink-muted">
                      {toBnDigits(n)}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="space-y-6">
          {groups.map((g, i) => {
            const items = byGroup.get(g)!
            return (
              <section
                key={g}
                id={`g${i}`}
                aria-labelledby={`gh${i}`}
                hidden={!items.length}
                className={`scroll-mt-28 p-6 md:p-8 ${card}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <CardTitle id={`gh${i}`}>{g}</CardTitle>
                  <Tag tone="neutral">{toBnDigits(items.length)}টি</Tag>
                </div>
                <ul className="mt-5 divide-y divide-hairline">
                  {items.map((d, j) => (
                    <li
                      key={`${j}-${d.title}`}
                      className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <IconTile
                        tone={d.type === "PDF" ? "red" : "neutral"}
                        size="sm"
                        icon={d.type === "PDF" ? FilePdf : d.type === "লিংক" ? LinkSimple : FileImage}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold">{d.title}</p>
                        <p className="text-small text-ink-muted">
                          {d.type}
                          {d.count ? <> · {toBnDigits(d.count)} পাতা</> : null}
                          {d.date ? (
                            <>
                              {" "}
                              · প্রকাশ:{" "}
                              <time dateTime={d.date}>{bnDate(d.date)}</time>
                            </>
                          ) : null}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}

          {query && !shownCount ? (
            <div className={`p-8 text-center ${card}`}>
              <SketchSpot name="cart" className="mx-auto mb-5 h-20 w-32 opacity-50" />
              <p className="font-semibold">“{q}” নামে কোনো নথি পাওয়া যায়নি</p>
              <p className="mt-1 text-ink-muted">
                অন্য শব্দে খুঁজুন, অথবা বাম পাশের ধরন থেকে বেছে নিন।
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
