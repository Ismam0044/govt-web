// media-slots.ts — the register of every photo and video position on the site.
// Client decision 2026-12-23 (PLAN §5.6, BUILD-LOG): every position is a named slot.
// Until a file is registered for it in media-manifest.ts the slot renders a neutral
// placeholder panel of the exact shape, so the layout never moves when media arrives.
//
// To fill a slot: put the file in apps/web/public/media/, then add an entry with the
// same id to MEDIA in media-manifest.ts (from Phase 2 the admin media library does this).

export type SlotKind = "image" | "video" | "image-or-video"

export type MediaSlotDef = {
  /** Where it appears, in Bangla, for the admin media library. */
  label: string
  kind: SlotKind
  /** CSS aspect-ratio, e.g. "16/9". */
  ratio: string
  /** Recommended source size in px. */
  size: string
  /** What the picture should show (mood only for stock footage, PLAN §6.0). */
  brief: string
}

export const MEDIA_SLOTS = {
  "brand-emblem": {
    label: "সরকারি লোগো (শিরোনাম)",
    kind: "image",
    ratio: "1/1",
    size: "256×256 SVG বা PNG",
    brief: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের অনুমোদিত লোগো, স্বচ্ছ পটভূমিতে।",
  },
  "home-hero": {
    label: "প্রথম পাতা — প্রধান ভিডিও/ছবি",
    kind: "image-or-video",
    ratio: "16/9",
    size: "2400×1350 (ভিডিও: ১৫–২০ সেকেন্ড, ≤৩ MB, শব্দহীন)",
    brief: "উত্তরবঙ্গের সবুজ মাঠ বা নদীর ড্রোন দৃশ্য। মেজাজ বোঝাতে; ঠাকুরগাঁওয়ের দাবি করা যাবে না।",
  },
  "about-office": {
    label: "এক নজরে — কার্যালয় ভবন",
    kind: "image",
    ratio: "3/2",
    size: "1800×1200",
    brief: "জেলা পরিষদ কার্যালয় ভবনের আসল ছবি (শুধু অফিসের তোলা ছবি)।",
  },
  "leader-administrator": {
    label: "প্রশাসকের প্রতিকৃতি",
    kind: "image",
    ratio: "4/5",
    size: "800×1000",
    brief: "দাপ্তরিক প্রতিকৃতি, সাদামাটা পটভূমি।",
  },
  "leader-executive": {
    label: "নির্বাহী কর্মকর্তার প্রতিকৃতি",
    kind: "image",
    ratio: "4/5",
    size: "800×1000",
    brief: "দাপ্তরিক প্রতিকৃতি, সাদামাটা পটভূমি।",
  },
  "district-article": {
    label: "জেলা পরিচিতি — প্রবন্ধের ছবি",
    kind: "image",
    ratio: "16/9",
    size: "2000×1125",
    brief: "লোকসংস্কৃতি বা নদীমাতৃক প্রকৃতির দৃশ্য।",
  },
  "service-bungalow": { label: "প্রথম পাতা — জনপ্রিয় সেবা: ডাকবাংলো", kind: "image", ratio: "7/5", size: "1200×860", brief: "ডাকবাংলোর বারান্দা বা কক্ষ; আসল ছবি না থাকলে খালি রাখুন।" },
  "service-licence": { label: "প্রথম পাতা — জনপ্রিয় সেবা: ঠিকাদারী লাইসেন্স", kind: "image", ratio: "7/5", size: "1200×860", brief: "সড়ক বা নির্মাণকাজের দৃশ্য (মেজাজ বোঝাতে)।" },
  "service-stipend": { label: "প্রথম পাতা — জনপ্রিয় সেবা: শিক্ষা বৃত্তি", kind: "image", ratio: "7/5", size: "1200×860", brief: "বই হাতে শিক্ষার্থী বা গ্রামের স্কুল (মুখ শনাক্তযোগ্য হলে অনুমতি লাগবে)।" },
  "bungalow-sadar": { label: "ঠাকুরগাঁও সদর ডাকবাংলো", kind: "image", ratio: "3/2", size: "1800×1200", brief: "ভবনের সামনের দিক, দিনের আলোয়।" },
  "bungalow-ranishankail": { label: "রানীশংকৈল ডাকবাংলো", kind: "image", ratio: "3/2", size: "1800×1200", brief: "ভবনের সামনের দিক, দিনের আলোয়।" },
  "bungalow-baliadangi": { label: "বালিয়াডাঙ্গী ডাকবাংলো", kind: "image", ratio: "3/2", size: "1800×1200", brief: "ভবনের সামনের দিক, দিনের আলোয়।" },
  "bungalow-pirganj": { label: "পীরগঞ্জ ডাকবাংলো", kind: "image", ratio: "3/2", size: "1800×1200", brief: "ভবনের সামনের দিক, দিনের আলোয়।" },
  "bungalow-haripur": { label: "হরিপুর ডাকবাংলো", kind: "image", ratio: "3/2", size: "1800×1200", brief: "ভবনের সামনের দিক, দিনের আলোয়।" },
  "bungalow-ruhia": { label: "রুহিয়া ডাকবাংলো", kind: "image", ratio: "3/2", size: "1800×1200", brief: "ভবনের সামনের দিক, দিনের আলোয়।" },
  "bungalow-lahiri": { label: "লাহিড়ী ডাকবাংলো", kind: "image", ratio: "3/2", size: "1800×1200", brief: "ভবনের সামনের দিক, দিনের আলোয়।" },
  // v8 home hero photo mosaic (client reference "WORLGOV"): the centre photo is home-hero; these
  // fill the columns around it. Edge-to-edge strip, photos touching, cropped to fit (cover).
} as const satisfies Record<string, MediaSlotDef>

export type SlotId = keyof typeof MEDIA_SLOTS
