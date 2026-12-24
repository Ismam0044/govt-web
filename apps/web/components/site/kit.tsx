// Shared page kit (v5, DESIGN.md §4). One source for the card, pill and section-header styles so
// every page matches: square white cards (rounded-card 4px, hairline, no shadow; green top line on hover),
// 48px square buttons, text-h2 section titles with a muted subtitle and an outline "view all" pill.
// Colour roles: green = actions and links; brand red = complaint action, topic strip, title bar.
// Never write a hex or an arbitrary text size in a page: use these tokens (DESIGN.md §7).
import type { Icon } from "@phosphor-icons/react"
import Link from "next/link"
import { ArrowRight } from "@phosphor-icons/react/ssr"
import { cn } from "@workspace/ui/lib/utils"
import { Reveal } from "@workspace/ui/components/motion/reveal"

export const card = "rounded-card border border-hairline bg-surface shadow-card"

/** Clickable card (v8.5, client's choice "A"): a 4px green rail on the left means "this opens a
 *  page". Plain containers (forms, info panels) keep `card` without the rail. Add the layout
 *  (flex-col / items-center …) at the call site; end tall cards with <CardAction />. */
export const linkCard = "group h-full border border-l-4 border-hairline border-l-brand-green bg-surface transition-colors duration-300 hover:border-green"

/** Square arrow button: outlined at rest, fills green when its card is hovered. */
export function ArrowBox({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("grid size-10 shrink-0 place-items-center border border-green text-green transition-colors duration-300 group-hover:bg-brand-green group-hover:text-white", className)}>
      <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5" />
    </span>
  )
}

/** Bottom action row of a clickable card. */
export function CardAction({ label = "বিস্তারিত দেখুন" }: { label?: string }) {
  return (
    <span className="mt-auto flex items-center justify-between gap-4 border-t border-hairline py-3 pr-3 pl-5 md:pl-6">
      <span className="font-semibold text-green">{label}</span>
      <ArrowBox />
    </span>
  )
}

const pillBase = "inline-flex min-h-12 items-center justify-center gap-2 rounded-btn px-6 font-semibold transition-colors duration-300"
export const pill = {
  primary: `${pillBase} bg-brand-green text-white hover:bg-brand-green-hover`,
  outline: `${pillBase} border-[1.5px] border-green text-green hover:bg-green hover:text-on-green`,
  red: `${pillBase} bg-brand-red text-white hover:bg-brand-red-hover`,
  quiet: `${pillBase} border border-hairline bg-surface text-ink hover:border-green hover:text-green`,
}

export const link = "font-medium text-green underline underline-offset-4 hover:text-green-deep"

export const sectionTitle = "font-display text-h2 font-semibold"

export function SectionHead({
  id,
  title,
  text,
  href,
  cta,
  className,
}: {
  id: string
  title: string
  text?: string
  href?: string
  cta?: string
  className?: string
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-x-8 gap-y-5", className)}>
      <div>
        <Reveal y={16}><h2 data-reveal id={id} className={sectionTitle}>{title}</h2></Reveal>
        {text ? <p className="mt-3 max-w-md text-ink-muted">{text}</p> : null}
      </div>
      {href && cta ? (
        <Link href={href} className={pill.outline}>
          {cta} <ArrowRight aria-hidden />
        </Link>
      ) : null}
    </div>
  )
}

/** Small heading used inside cards. */
export function CardTitle({ id, children, className }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <h2 id={id} className={cn("font-display text-h3 font-semibold", className)}>
      {children}
    </h2>
  )
}

/** Icon tile (v8.4, client's choice "C"): a solid square in the brand colour holding a white
 *  filled icon, like the national portal's service tiles. One style for every tile on the site. */
export function IconTile({ icon: I, tone = "green", size = "md", className }: { icon: Icon; tone?: "green" | "red" | "neutral"; size?: "sm" | "md"; className?: string }) {
  const t = tone === "red" ? "bg-brand-red text-white" : tone === "neutral" ? "bg-ink text-surface" : "bg-brand-green text-white"
  return (
    <span className={cn("grid shrink-0 place-items-center", size === "sm" ? "size-11" : "size-14", t, className)}>
      <I aria-hidden weight="fill" className={size === "sm" ? "size-6" : "size-7"} />
    </span>
  )
}

/** Abbreviations the site uses, spelled out on hover and for screen readers (WCAG 3.1.4). */
export const ABBR: Record<string, string> = { এনওসি: "অনাপত্তি সনদ (No Objection Certificate)", এডিপি: "বার্ষিক উন্নয়ন কর্মসূচি (Annual Development Programme)" }

/** Pill label (category, status). */
export function Tag({ children, tone = "green" }: { children: React.ReactNode; tone?: "green" | "red" | "neutral" | "warn" }) {
  const t =
    tone === "red"
      ? "bg-red-tint text-red"
      : tone === "neutral"
        ? "bg-surface-2 text-ink-muted"
        : tone === "warn"
          ? "bg-gold-tint text-gold-ink"
          : "bg-green-tint text-green-deep"
  const full = typeof children === "string" ? ABBR[children] : undefined
  return (
    <span className={cn("inline-flex items-center rounded-btn px-2.5 py-0.5 text-micro font-semibold", t)}>
      {full ? <abbr title={full} className="no-underline">{children}</abbr> : children}
    </span>
  )
}

/** Readable long-form text inside a card (policies, statements). */
export const prose =
  "[&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-h3 [&_h2]:font-bold [&_h2:first-child]:mt-0 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6"
