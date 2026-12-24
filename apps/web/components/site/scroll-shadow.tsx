"use client"
// Marks the sticky header once the page has scrolled (struq header-bar: hairline once scrolled).
import { useEffect } from "react"

export function ScrollShadow() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-site-header]")
    if (!header) return
    // Touch the DOM only when the state flips, not on every scroll event (no needless style work).
    let scrolled: boolean | undefined
    const onScroll = () => {
      const now = window.scrollY > 8
      if (now === scrolled) return
      scrolled = now
      if (now) header.dataset.scrolled = ""
      else delete header.dataset.scrolled
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return null
}
