// Official-site banner (government portal pattern the client pointed to, e.g. travel.state.gov):
// one line saying this is an official Government of Bangladesh website, with a
// disclosure explaining how to tell (.gov.bd address, HTTPS lock). v6: a native <details>
// disclosure, so this banner is a server component and ships no JavaScript (only the
// accessibility tools inside it are a client island). Right side: the
// accessibility tools (always), and from lg the office phone, e-mail and the link to the
// national portal (বাংলাদেশ জাতীয় তথ্য বাতায়ন, client approval 2026-12-24).
import { ArrowUpRight, CaretDown, LockSimple, Bank, Phone, EnvelopeSimple } from "@phosphor-icons/react/ssr"
import { CONTACT, IMPORTANT_LINKS } from "@workspace/content/facts"
import { A11yTools } from "./a11y-tools"

const PORTAL = { label: "জাতীয় তথ্য বাতায়ন", href: IMPORTANT_LINKS.find((l) => l.href.includes("bangladesh.gov.bd"))?.href ?? "https://bangladesh.gov.bd" }

export function GovBanner() {
  return (
    <section aria-label="দাপ্তরিক ওয়েবসাইট" className="relative border-b border-hairline bg-surface-2 text-micro text-ink-muted">
      <div className="content-grid">
        <div className="flex flex-wrap items-center gap-x-2">
          {/* Flag and statement in one box, so large text never leaves the flag on a line alone. */}
          <span className="inline-flex items-baseline gap-2">
            <span aria-hidden className="inline-block h-3 w-5 shrink-0 rounded-[2px] bg-brand-green ring-1 ring-black/10">
              <span className="mx-auto mt-[3px] block size-1.5 rounded-full bg-flag-red" />
            </span>
            <span>
              <span className="sm:hidden">সরকারি দাপ্তরিক ওয়েবসাইট</span>
              <span className="max-sm:hidden">এটি গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের একটি দাপ্তরিক ওয়েবসাইট।</span>
            </span>
          </span>
          {/* Native disclosure: <summary> is the first child; the panel drops below the banner. */}
          <details className="group">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1 text-green underline underline-offset-4 hover:text-green-deep [&::-webkit-details-marker]:hidden">
              কীভাবে বুঝবেন
              <CaretDown aria-hidden className="transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <div className="absolute inset-x-0 top-full z-40 border-b border-hairline bg-surface-2 shadow-float">
              <div className="content-grid">
                <div className="grid gap-6 py-5 md:grid-cols-2">
                  <p className="flex gap-3">
                    <Bank aria-hidden className="mt-0.5 size-8 shrink-0 text-green" />
                    <span>
                      <strong className="block text-ink">দাপ্তরিক ঠিকানা .gov.bd দিয়ে শেষ হয়</strong>
                      বাংলাদেশের সরকারি প্রতিষ্ঠানের ওয়েবসাইটের ঠিকানা .gov.bd দিয়ে শেষ হয়।
                    </span>
                  </p>
                  <p className="flex gap-3">
                    <LockSimple aria-hidden className="mt-0.5 size-8 shrink-0 text-green" />
                    <span>
                      <strong className="block text-ink">নিরাপদ সংযোগ (https)</strong>
                      ঠিকানার পাশে তালার চিহ্ন বা https:// থাকলে আপনার তথ্য এনক্রিপ্ট হয়ে পাঠানো হয়।
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </details>
          <span className="ms-auto hidden items-center gap-5 pe-4 xl:inline-flex">
            <a href={PORTAL.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center gap-1 font-medium text-green hover:text-green-deep">
              {PORTAL.label} <ArrowUpRight aria-hidden className="size-3.5" />
            </a>
            <a href={`tel:${CONTACT.officePhone.tel}`} className="inline-flex min-h-6 items-center gap-1.5 hover:text-ink">
              <Phone aria-hidden className="size-3.5 text-green" />
              {CONTACT.officePhone.display}
            </a>
            <a href={`mailto:${CONTACT.emails[0]}`} className="inline-flex min-h-6 items-center gap-1.5 hover:text-ink">
              <EnvelopeSimple aria-hidden className="size-3.5 text-green" />
              {CONTACT.emails[0]}
            </a>
          </span>
          <A11yTools className="ms-auto xl:ms-0" />
        </div>
      </div>
    </section>
  )
}
