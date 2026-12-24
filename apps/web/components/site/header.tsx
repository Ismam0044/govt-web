// Header v8.6 (client's choice "A"): two tiers — white identity row with search and the red
// complaint button, then the brand-green menu bar (primary-nav.tsx). Sticky; a soft shadow fades
// in once the page scrolls (ScrollShadow). The official-site banner sits above it.
import Link from "next/link"
import { Bank, MagnifyingGlass, Megaphone } from "@phosphor-icons/react/ssr"
import { SITE } from "@workspace/content/facts"
import { MEDIA } from "@workspace/content/media-manifest"
import { GovBanner } from "./gov-banner"
import { PrimaryNav } from "./primary-nav"
import { ThemeToggle } from "./theme-toggle"
import { ScrollShadow } from "./scroll-shadow"

export function SiteHeader() {
  const brand = (
    <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
      {MEDIA["brand-emblem"] ? (
        // eslint-disable-next-line @next/next/no-img-element -- tiny fixed-size logo; decorative, the name follows
        <img src={MEDIA["brand-emblem"].src} alt="" width={48} height={48} className="size-11 shrink-0 sm:size-12" />
      ) : (
        <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-brand-green sm:size-11">
          <Bank aria-hidden weight="fill" className="size-6 text-white" />
        </span>
      )}
      <span data-brand-text className="min-w-0">
        {/* Phones: the name wraps to two lines instead of being cut. */}
        <span className="block font-display text-h4 leading-tight font-bold text-green max-sm:text-lead sm:truncate">{SITE.name}</span>
        <span className="block truncate text-micro text-ink-muted max-sm:sr-only">{SITE.government}</span>
        {/* The link's name is its visible text plus where it goes (WCAG 2.5.3 label in name). */}
        <span className="sr-only"> — প্রথম পাতা</span>
      </span>
    </Link>
  )

  const actions = (
    <>
      {/* Search: a real box from lg; an icon link below it (the phone menu also holds a box). */}
      <form action="/search" role="search" aria-label="সাইটে খুঁজুন" className="hidden h-11 w-72 items-center border border-input bg-surface transition-colors focus-within:border-green focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-green lg:flex xl:w-80">
        <label htmlFor="h-q" className="sr-only">খুঁজুন</label>
        <MagnifyingGlass aria-hidden className="ms-3 size-5 shrink-0 text-ink-muted" />
        <input id="h-q" name="q" type="search" maxLength={100} placeholder="সেবা, নোটিশ বা নথি খুঁজুন" className="h-full w-0 min-w-0 flex-1 bg-transparent px-2 text-small outline-none placeholder:text-ink-muted" />
      </form>
      <Link href="/search" className="grid size-11 place-items-center rounded-btn border border-hairline text-ink transition-colors hover:border-green hover:text-green lg:hidden">
        <MagnifyingGlass aria-hidden className="size-5" />
        <span className="sr-only">খুঁজুন</span>
      </Link>
      <span className="hidden sm:contents">
        <ThemeToggle />
      </span>
      <Link href="/complaints/new" className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-btn bg-brand-red px-3 font-semibold text-white transition-colors hover:bg-brand-red-hover sm:px-5">
        <Megaphone aria-hidden weight="fill" className="size-5" />
        <span className="max-sm:sr-only">অভিযোগ করুন</span>
      </Link>
    </>
  )

  return (
    <>
      <GovBanner />
      <header data-site-header className="sticky top-0 z-30 border-b border-hairline bg-surface transition-shadow duration-300 data-[scrolled]:shadow-float">
        <ScrollShadow />
        <PrimaryNav brand={brand} actions={actions} />
      </header>
    </>
  )
}
