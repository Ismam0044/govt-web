"use client"
// Theme toggle: an icon button with a Bangla label for assistive tech. Same markup on
// server and first client render (neutral until mounted), so no hydration mismatch.
import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "@phosphor-icons/react"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const dark = mounted && resolvedTheme === "dark"

  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={dark ? "দিনের রঙে দেখুন" : "রাতের রঙে দেখুন"}
      className="grid size-11 place-items-center rounded-btn border border-hairline text-ink/80 transition-colors hover:border-green hover:text-green"
    >
      {dark ? <Sun aria-hidden className="size-5" /> : <Moon aria-hidden className="size-5" />}
    </button>
  )
}
