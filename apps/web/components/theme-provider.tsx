"use client"
// Light/dark with no flash (power-design no-flash pattern; next-themes writes the
// class from an inline script before first paint). The scaffold's single-key "d"
// shortcut was removed: single-character shortcuts fail WCAG 2.1.4 and clash with
// Bangla phonetic keyboards. The nonce lets the inline script pass the strict CSP.

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

export function ThemeProvider({ children, nonce }: { children: React.ReactNode; nonce?: string }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange nonce={nonce}>
      {children}
    </NextThemesProvider>
  )
}
