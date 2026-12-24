"use client"

import { useRef, type ElementType, type ReactNode } from "react"
import { useReveal } from "@workspace/ui/lib/reveal"

/**
 * Staggered group reveal (struq Reveal pattern, CSS engine since v6): every [data-reveal]
 * child rises and fades in once, in order, when the group scrolls into view. Groups already
 * on screen at load are left alone. Reduced motion, no-JS, print and screen readers always
 * get the final state. Timing: globals.css "Motion v6".
 */
export function Reveal({
  as: Tag = "div",
  children,
  className = "",
  y = 24,
  stagger = 0.06,
  ...rest
}: {
  as?: ElementType
  children: ReactNode
  className?: string
  /** Rise distance in px. */
  y?: number
  /** Delay between children in seconds. */
  stagger?: number
  id?: string
  "aria-labelledby"?: string
}) {
  const root = useRef<HTMLElement>(null)
  useReveal(root, "reveal-state", {
    prepare: (el) => {
      el.style.setProperty("--reveal-y", `${y}px`)
      el.style.setProperty("--stagger", `${Math.round(stagger * 1000)}ms`)
      el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((it, i) => it.style.setProperty("--i", String(i)))
    },
  })

  return (
    <Tag ref={root} className={className} {...rest}>
      {children}
    </Tag>
  )
}
