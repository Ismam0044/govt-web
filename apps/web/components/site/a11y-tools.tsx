"use client"
// Accessibility toolbar (client approval 2026-12-24). Bangladesh National Web Accessibility
// Guideline 2022 §IV lists "text resize options do not work" and "'Color change' option is not
// available" among the commonest barriers on government sites; the national portal footer
// carries ফন্ট বৃদ্ধি/হ্রাস and contrast tools. One control:
//   • লেখার আকার: A / A+ / A++ → html[data-text] scales the root rem (every size is rem-based)
// উচ্চ কনট্রাস্ট was removed (client, 2026-12-24): every colour pair already meets WCAG AA, and
// the OS settings (Windows contrast themes / "increase contrast") are still honoured in globals.css.
// The choice is kept in localStorage and applied before paint by the inline script in
// layout.tsx (A11Y_BOOT), so pages never flash the old size.

import { useEffect, useState } from "react"
import { cx } from "@workspace/ui/lib/cx"

type Text = "" | "lg" | "xl"
type Prefs = { text: Text }
const KEY = "zpt-a11y"

// Also switches the decorative sketch art on once the page has loaded and the browser is idle
// (html[data-art], globals.css): drawing the line-art masks cost 250-400 ms of first paint on a
// slow phone, and decoration must never delay the text.
export const A11Y_BOOT = `try{var p=JSON.parse(localStorage.getItem("${KEY}")||"{}"),d=document.documentElement;if(p.text)d.dataset.text=p.text}catch(e){}addEventListener("load",function(){(window.requestIdleCallback||setTimeout)(function(){document.documentElement.dataset.art="1"})})`

function apply(p: Prefs) {
  const d = document.documentElement
  if (p.text) d.dataset.text = p.text
  else delete d.dataset.text
  delete d.dataset.contrast // a choice saved before the high-contrast button was removed
  try {
    localStorage.setItem(KEY, JSON.stringify(p))
  } catch {}
}

const SIZES: { v: Text; label: string; name: string }[] = [
  { v: "", label: "A", name: "স্বাভাবিক আকার" },
  { v: "lg", label: "A+", name: "বড় লেখা" },
  { v: "xl", label: "A++", name: "আরও বড় লেখা" },
]

export function A11yTools({ className }: { className?: string }) {
  const [p, setP] = useState<Prefs>({ text: "" })
  // Phones: the tools fold behind one "Aa" button so the banner stays a single row (v7).
  // From sm they are always shown, and the button is not rendered visibly.
  const [open, setOpen] = useState(false)

  // Read what the boot script already applied (server render always starts from defaults).
  useEffect(() => {
    const d = document.documentElement
    setP({ text: (d.dataset.text as Text) ?? "" })
  }, [])

  // Escape closes the phone panel and returns focus to its button (WCAG 2.1.2 / 2.4.3).
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        document.getElementById("a11y-toggle")?.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  const update = (next: Partial<Prefs>) => {
    const merged = { ...p, ...next }
    setP(merged)
    apply(merged)
  }

  // Base without padding or colour, so each button adds its own without class conflicts.
  const btn = "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md font-semibold hover:bg-surface"
  const idle = "text-ink-muted hover:text-ink aria-pressed:bg-surface aria-pressed:text-green aria-pressed:shadow-card"
  const active = p.text !== ""

  return (
    <div className={cx("flex items-center", className)}>
      <button
        id="a11y-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="a11y-panel"
        onClick={() => setOpen((o) => !o)}
        className={cx(btn, "gap-1 px-2.5 sm:hidden", open || active ? "bg-surface text-green shadow-card" : "text-ink-muted hover:text-ink")}
      >
        <span className="font-bold" lang="en">Aa</span>
        <span className="sr-only">লেখার আকার</span>
      </button>
      <div
        id="a11y-panel"
        className={cx(
          "items-center gap-3",
          open
            ? "absolute inset-x-0 top-full z-40 flex justify-center border-b border-hairline bg-surface-2 py-2 shadow-float sm:static sm:border-0 sm:p-0 sm:shadow-none"
            : "hidden sm:flex"
        )}
      >
        <div role="group" aria-label="লেখার আকার" className="flex items-center gap-0.5">
          <span className="me-1 hidden sm:inline">লেখার আকার:</span>
          {SIZES.map((s) => (
            <button key={s.label} type="button" aria-pressed={p.text === s.v} aria-label={`${s.label} ${s.name}`} title={s.name} onClick={() => update({ text: s.v })} className={cx(btn, "px-1.5", idle)}>
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
