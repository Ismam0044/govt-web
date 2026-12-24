"use client"
// One tiny reveal engine for the whole site (replaces GSAP + ScrollTrigger, ~48 KB → <1 KB).
// Measured reason: Lighthouse mobile, GSAP chunk 70–100% unused and 1.4 s of layout on long
// pages (2026-12-24). Pattern kept from struq Reveal: content is VISIBLE in the server HTML;
// JavaScript only hides what is still below the fold, then CSS transitions bring it in once.
//   • already on screen at hydration → never hidden (no flash of content the reader saw)
//   • prefers-reduced-motion / no JS / print → final state, untouched
// The CSS for each state lives in globals.css ("Motion v6").

import { useEffect, type RefObject } from "react"

export const reducedMotion = () =>
  typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** True when the element's top is already inside the first screen. */
const onScreen = (el: Element) => el.getBoundingClientRect().top < window.innerHeight * 0.92

/**
 * Sets `data-<attr>="ready"` on the element while it waits below the fold and
 * `data-<attr>="in"` once it enters (then stops observing). `onEnter` runs at the same moment.
 */
export function useReveal(
  ref: RefObject<HTMLElement | null>,
  attr: "reveal-state" | "curtain",
  { prepare, onEnter }: { prepare?: (el: HTMLElement) => void; onEnter?: (el: HTMLElement) => void } = {}
) {
  useEffect(() => {
    const el = ref.current
    if (!el || reducedMotion() || onScreen(el)) return
    prepare?.(el)
    el.setAttribute(`data-${attr}`, "ready")
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        el.setAttribute(`data-${attr}`, "in")
        onEnter?.(el)
        io.disconnect()
      },
      { rootMargin: "0px 0px -10% 0px" }
    )
    io.observe(el)
    return () => io.disconnect()
    // The reveal is a one-shot on mount; options are read once on purpose.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
