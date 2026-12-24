// Gram Bangla line art (client, 2026-12-24). Two hand drawings supplied by the client (a bullock
// cart by a village road, pen; village houses by a river at sunrise, pencil) are traced into small
// vector pieces, and each piece has one fixed place on the site. There is no whole-page wallpaper
// any more: the client found the repeating background disorganised ("background art is not
// organized"), and art is never placed behind body text.
//
//   village  houses, trees, banana and coconut palms   right side of the inner-page title band,
//                                                      foot of empty photo slots
//   villageFooter  the same without the sun            above the footer at the left end
//   cart     bullock cart with its driver              above the footer at the right end (heading
//                                                      towards the village), 404 page, "nothing found"
//   birds    birds in flight                           above the home page heading "এক নজরে জেলা পরিষদ"
// Nothing repeats (client: the footer scene only "from 2 side").
//
// How the files are made (tools/art/):
//   1. from_scan.py <drawing> background ...   cleans a scan/photo into tools/art/scenes/<name>.png
//      (bullock-cart: --paper 0.15 --crop 0.012,0.012,0.012,0.012; river-village: --crop 0.04,0,0.11,0.02)
//   2. trace.py                                 cuts the pieces and traces them to public/art/*.svg
// File rules (checked before every build by apps/web/scripts/check-art.mjs): SVG or transparent PNG
// in apps/web/public/art/, used as a mask and painted by the site (green; pale green in dark mode),
// no text in the art, within the size budget, credit and licence recorded. Never images from the
// old website (client rule).

// temporary: true = shown in development, but the production build stops (check-art.mjs) until
// the artist's name and written permission are recorded and the flag is removed.
export type ArtSlot = { src: string; credit: string; licence: string; temporary?: true } | null

export const ART_SLOTS = {
  village: { label: "গ্রাম (ভেতরের পাতার শিরোনামে, ছবির খালি ঘরে)", size: "চওড়া দৃশ্য" },
  villageFooter: { label: "গ্রাম, সূর্য ছাড়া (ফুটারের বাঁ পাশে)", size: "চওড়া দৃশ্য" },
  cart: { label: "গরুর গাড়ি (ফুটারের ডান পাশে, ৪০৪ ও কিছু না পাওয়া গেলে)", size: "যেকোনো" },
  birds: { label: "উড়ন্ত পাখি (প্রথম পাতার অংশের শিরোনামে)", size: "চওড়া, ছোট" },
} as const

// TEMPORARY until the artists and their permission are confirmed: fill credit/licence, drop the flag.
const CART_DRAWING = "হাতে আঁকা গরুর গাড়ি ও গ্রামের পথ (শিল্পীর নাম যোগ করতে হবে)"
const RIVER_DRAWING = "হাতে আঁকা নদীর ধারে গ্রাম (শিল্পীর নাম যোগ করতে হবে)"
const PENDING = "অনুমতি নিশ্চিত করতে হবে"

export const ART: Record<keyof typeof ART_SLOTS, ArtSlot> = {
  village: { src: "/art/village.svg", credit: RIVER_DRAWING, licence: PENDING, temporary: true },
  // The same village with the rising sun erased (client: no sun in the footer scene).
  villageFooter: { src: "/art/village-footer.svg", credit: RIVER_DRAWING, licence: PENDING, temporary: true },
  cart: { src: "/art/cart.svg", credit: CART_DRAWING, licence: PENDING, temporary: true },
  birds: { src: "/art/birds.svg", credit: CART_DRAWING, licence: PENDING, temporary: true },
}
