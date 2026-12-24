"use client"
// Count-up for the এক নজরে figures. The server renders the final number (no-JS, print,
// reduced motion and figures already on screen keep it as is). Below the fold it counts up
// once on entry with requestAnimationFrame and an ease-out-cubic curve (no library).
import { useRef } from "react"
import { useReveal } from "@workspace/ui/lib/reveal"

const BN = new Intl.NumberFormat("bn-BD", { maximumFractionDigits: 1 })
const DIGITS = "০১২৩৪৫৬৭৮৯"

export function CountUp({ value, plain = false }: { value: number; plain?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const fmt = (n: number) => (plain ? String(Math.round(n)).replace(/\d/g, (d) => DIGITS[+d]!) : BN.format(Math.round(n)))

  useReveal(ref, "reveal-state", {
    prepare: (el) => {
      el.textContent = fmt(0)
    },
    onEnter: (el) => {
      const t0 = performance.now()
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1400)
        el.textContent = fmt(value * (1 - Math.pow(1 - p, 3)))
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    },
  })

  return (
    <span ref={ref} suppressHydrationWarning>
      {fmt(value)}
    </span>
  )
}
