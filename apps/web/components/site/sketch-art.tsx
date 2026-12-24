// Gram Bangla line art (traced from the client's hand drawings; slots in packages/content/src/art.ts).
// v8.2: no whole-page wallpaper. Each piece has one fixed place where no text sits on it:
// village (left) and bullock cart (right) above the footer, the village in the inner-page title
// band and empty photo slots, the bullock cart in empty states, the birds above one home heading.
// Decorative only (WCAG 1.1.1): aria-hidden, no pointer events, no information. The image is a
// CSS mask, so the site picks the colour (globals.css .sketch-spot / .sketch-horizon); it is
// hidden in high contrast, forced colours, data saver and print. Files are checked before every
// build (apps/web/scripts/check-art.mjs). An empty slot renders nothing.
import type { CSSProperties } from "react"
import { ART, type ArtSlot } from "@workspace/content/art"
import { cx } from "@workspace/ui/lib/cx"

const art = (slot: NonNullable<ArtSlot>) => ({ "--art": `url("${slot.src}")` }) as CSSProperties

/** One traced piece in a fixed spot; size, place and strength come from `className`. */
export function SketchSpot({ name, className }: { name: "village" | "cart" | "birds"; className?: string }) {
  const slot = ART[name]
  if (!slot) return null
  return <span aria-hidden className={cx("sketch-spot", className)} style={art(slot)} />
}

/** Above the footer's top edge: just two pieces, the village at the left end of the content
 *  column and the bullock cart at the right end, heading towards it (client: no repeating). */
export function SketchHorizon() {
  if (!HAS_HORIZON) return null
  return (
    <div aria-hidden className="sketch-horizon pointer-events-none absolute inset-x-0 bottom-full mb-1 h-24 md:h-32">
      <div className="content-grid h-full">
        <div className="relative h-full">
          {ART.villageFooter ? <span className="sketch-spot sketch-horizon-start" style={art(ART.villageFooter)} /> : null}
          {ART.cart ? <span className="sketch-spot sketch-horizon-end" style={art(ART.cart)} /> : null}
        </div>
      </div>
    </div>
  )
}

/** The footer needs extra room above it only when the horizon is shown. */
export const HAS_HORIZON = Boolean(ART.villageFooter || ART.cart)

/** Each artwork credit once ("credit (licence)"); a slot may combine two drawings ("a; b"). */
export const ART_CREDITS = [
  ...new Set(Object.values(ART).flatMap((a) => (a ? a.credit.split("; ").map((c) => `${c} (${a.licence})`) : []))),
]

/** True when any art is on the page (the accessibility statement mentions it only then). */
export const HAS_ART = Object.values(ART).some(Boolean)
