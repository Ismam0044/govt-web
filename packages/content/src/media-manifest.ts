// media-manifest.ts — which file fills which slot. Empty on purpose: the client will
// supply photos and drone video later (Pixabay "bangladesh drone view", PLAN §6.0).
//
// Every entry must record where the file came from. Pixabay files are mood only and
// must never be captioned as Thakurgaon, the office or a dak bungalow.
//
// Example (image):
//   "home-district": {
//     type: "image", src: "/media/home-district.webp", width: 1200, height: 1500,
//     alt: "সবুজ ধানক্ষেতের মাঝ দিয়ে মেঠো পথ",
//     credit: { source: "Pixabay", author: "…", licence: "Pixabay Content License", url: "https://pixabay.com/…" },
//   },
// Example (video):
//   "home-hero": {
//     type: "video", src: "/media/home-hero.mp4", poster: "/media/home-hero.webp", width: 1920, height: 1080,
//     alt: "নদীর ওপর দিয়ে ড্রোনে ধারণ করা সবুজ গ্রামের দৃশ্য", credit: { … },
//   },

import type { SlotId } from "./media-slots.js"

export type MediaCredit = {
  source: string
  author: string
  licence: string
  url?: string
}

type Base = {
  src: string
  width: number
  height: number
  /** Bangla alt text. "" marks the media decorative. */
  alt: string
  credit: MediaCredit
  /** A stand-in the client asked for while choosing the real file. The production build refuses
   *  to run while any entry has this (apps/web/scripts/check-media.mjs). */
  temporary?: true
}

export type MediaAsset =
  | (Base & { type: "image" })
  | (Base & { type: "video"; poster: string })

export const MEDIA: Partial<Record<SlotId, MediaAsset>> = {
  // Government Seal of Bangladesh, supplied by the client (original kept in _research/client-supplied/, not published),
  // resized to the slot's 256 × 256. Decorative next to the written name, so alt is "".
  "brand-emblem": {
    type: "image",
    src: "/media/brand-emblem.webp",
    width: 256,
    height: 256,
    alt: "",
    credit: { source: "Government of the People's Republic of Bangladesh", author: "Government of Bangladesh", licence: "Official emblem (government website)" },
  },
  // TEMPORARY (client, 2026-12-24: "just put it, I will change it later"). Watermarked Getty Images
  // preview, NOT licensed and only 594 × 446 px. Local preview only: replace with a licensed file
  // of at least 1600 × 1000 px before publishing. The production build stops until then.
  "home-hero": {
    type: "image",
    src: "/media/temp-home-hero.jpg",
    width: 594,
    height: 446,
    alt: "সবুজ ফসলের মাঠের মাঝ দিয়ে ছুটে চলা ট্রেন, রেললাইনের দুই পাশে শুকাতে দেওয়া লাল মরিচ",
    credit: { source: "Getty Images / NurPhoto (watermarked preview)", author: "NurPhoto", licence: "Not licensed: temporary placeholder" },
    temporary: true,
  },
}
