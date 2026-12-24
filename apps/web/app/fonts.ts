// Fonts (v8, client reference 2026-12-24): Noto Sans Bengali for headings and the menu (the
// reference uses a geometric sans), Noto Serif Bengali for reading text (client decision
// 2026-12-23). Variable weight axis; self-hosted by next/font (CSP font-src 'self'); the bengali
// and latin subsets load by unicode-range.
import { Noto_Sans_Bengali, Noto_Serif_Bengali } from "next/font/google"

export const body = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: "variable",
  variable: "--font-body-face",
  display: "swap",
  preload: true,
})

export const heading = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  weight: "variable",
  variable: "--font-heading-face",
  display: "swap",
  preload: true,
})
