"use client"
// Header v8.6 (client's choice "A", 2026-12-24): two tiers.
//   Row 1 (white): brand | search box (lg) · theme · red "অভিযোগ করুন" · menu button (< lg).
//   Row 2 (lg, brand-green bar): the main menu in white; the current section is darker green with
//   a white underline. Dropdowns hang from the bar as square level-2 cards.
// Primary navigation uses disclosure menus (button + aria-expanded), not ARIA "menu" roles,
// which are for application menus (WCAG/ARIA APG disclosure navigation pattern). Escape closes
// and returns focus; a click outside closes. Below lg the same data renders as a full-height panel.
// Brand and actions are server-rendered and passed in as props.

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { CaretDown, List, X } from "@phosphor-icons/react"
import { cx } from "@workspace/ui/lib/cx"
import { NAV } from "./nav"
import { ThemeToggle } from "./theme-toggle"

const barItem =
  "relative inline-flex h-12 items-center gap-1.5 px-4 font-semibold text-white transition-colors hover:bg-brand-green-hover focus-visible:outline-white xl:px-5"
const barActive = "bg-brand-green-hover shadow-[inset_0_-3px_0_0_white]"

export function PrimaryNav({ brand, actions }: { brand: ReactNode; actions: ReactNode }) {
  const [open, setOpen] = useState<number | null>(null)
  const [mobile, setMobile] = useState(false)
  const root = useRef<HTMLElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(null)
    setMobile(false)
  }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      if (open !== null) {
        const btn = root.current?.querySelector<HTMLButtonElement>(`[data-group="${open}"]`)
        setOpen(null)
        btn?.focus()
      }
      setMobile(false)
    }
    const onClick = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(null)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("click", onClick)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("click", onClick)
    }
  }, [open])

  const isActive = (href?: string) => !!href && (href === "/" ? pathname === "/" : pathname.startsWith(href))
  // A link can sit in two groups (the citizen charter is under both); highlight only one.
  const activeGroup = NAV.reduce((found, g, i) => (g.items?.some((it) => isActive(it.href)) ? i : found), -1)

  return (
    <>
      {/* Row 1 */}
      <div className="content-grid">
        <div className="flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
          {brand}
          <div className="flex shrink-0 items-center gap-2">
            {actions}
            <button
              type="button"
              data-nav-toggle
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-btn border border-hairline font-semibold text-ink transition-colors hover:bg-surface-2 sm:px-4 lg:hidden"
              aria-expanded={mobile}
              aria-controls="mobile-nav"
              onClick={() => setMobile((v) => !v)}
            >
              {mobile ? <X aria-hidden className="size-5" /> : <List aria-hidden className="size-5" />}
              <span data-nav-toggle-label className="max-sm:sr-only">মেনু</span>
            </button>
          </div>
        </div>
      </div>

      <nav ref={root} aria-label="প্রধান মেনু">
        {/* Row 2: desktop bar. With enlarged text (accessibility toolbar) globals.css swaps it
            for the menu button, so the bar never wraps; WCAG 1.4.4 / 1.4.10. */}
        <div data-nav-desktop className="hidden bg-brand-green lg:block">
          <div className="content-grid">
            <ul className="flex whitespace-nowrap">
              {NAV.map((g, i) =>
                g.items ? (
                  <li key={g.label} className="relative">
                    <button
                      type="button"
                      data-group={i}
                      aria-expanded={open === i}
                      aria-controls={`nav-group-${i}`}
                      onClick={() => setOpen(open === i ? null : i)}
                      className={cx(barItem, (activeGroup === i || open === i) && barActive)}
                    >
                      {g.label}
                      <CaretDown aria-hidden weight="bold" className={cx("size-3.5 transition-transform duration-300", open === i && "rotate-180")} />
                    </button>
                    <div
                      id={`nav-group-${i}`}
                      hidden={open !== i}
                      className="absolute top-full left-0 z-40 w-[24rem] border border-hairline border-t-brand-green bg-surface p-1.5 shadow-float"
                    >
                      <ul>
                        {g.items.map((it) => (
                          <li key={it.href + it.label}>
                            <Link
                              href={it.href}
                              aria-current={pathname === it.href ? "page" : undefined}
                              className="block border-l-4 border-transparent px-4 py-3 transition-colors hover:border-brand-green hover:bg-surface-2 aria-[current=page]:border-brand-green aria-[current=page]:bg-green-tint"
                            >
                              <span className="block font-semibold text-ink">{it.label}</span>
                              {it.note ? <span className="block text-small text-ink-muted">{it.note}</span> : null}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={g.label}>
                    <Link href={g.href!} aria-current={isActive(g.href) ? "page" : undefined} className={cx(barItem, isActive(g.href) && barActive)}>
                      {g.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Mobile panel */}
        <div
          id="mobile-nav"
          hidden={!mobile}
          data-nav-panel
          className="absolute inset-x-0 top-full z-40 h-[calc(100dvh-4.5rem)] overflow-y-auto border-t-4 border-brand-green bg-surface px-4 pt-2 pb-12 lg:hidden"
        >
          <form action="/search" role="search" aria-label="মেনু থেকে সাইটে খুঁজুন" className="my-3 flex border border-input focus-within:border-green focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-green">
            <label htmlFor="m-q" className="sr-only">খুঁজুন</label>
            <input id="m-q" name="q" type="search" maxLength={100} placeholder="সেবা, নোটিশ বা নথি খুঁজুন" className="min-h-12 w-0 min-w-0 flex-1 bg-transparent px-3 outline-none placeholder:text-ink-muted" />
            <button type="submit" className="bg-brand-green px-4 font-semibold text-white">খুঁজুন</button>
          </form>
          <div className="flex items-center justify-between border-b border-hairline pb-3 sm:hidden">
            <span className="font-semibold text-ink">দিনের / রাতের রঙ</span>
            <ThemeToggle />
          </div>
          {NAV.map((g) => (
            <div key={g.label} className="border-b border-hairline py-3">
              {g.items ? (
                <>
                  <p className="mb-1 text-small font-semibold text-green">{g.label}</p>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it.href + it.label}>
                        <Link href={it.href} aria-current={pathname === it.href ? "page" : undefined} className="block py-2 text-lead aria-[current=page]:font-semibold aria-[current=page]:text-green">
                          {it.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link href={g.href!} aria-current={isActive(g.href) ? "page" : undefined} className="block py-2 text-lead font-semibold aria-[current=page]:text-green">
                  {g.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      </nav>
    </>
  )
}
