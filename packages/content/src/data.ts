// data.ts — site content, copied from the live site (crawl 2026-12, _research/site:
// pages.md, posts.md, home_text.txt). Audited line by line against the source on
// 2026-12-23: wording, names, numbers and spellings are as published. The only edits
// are Bijoy-conversion artefacts ("র্অথ বছররে" -> "অর্থ বছরের"), words run together,
// and trailing colons on titles. Where the old site has two versions of one table, the
// newer page wins (noted inline). From Phase 2 this moves into MongoDB and the admin CMS.
// Dates that feed <time> are ISO with Latin digits; table dates stay as printed.

import type { SlotId } from "./media-slots.js"

/* ---------- People (page 2116, 2162, 914, 2324) ---------- */

export type Person = {
  slug: string
  name: string
  role: string
  cadre?: string
  phone?: string
  email?: string
  emailNote?: string
  joined?: string
  idNo?: string
  slot?: SlotId
  /** The source shows "—" for the name: the post has no holder listed. */
  vacant?: boolean
}

export const LEADERS: Person[] = [
  {
    slug: "administrator",
    name: "মোঃ পয়গাম আলী",
    role: "প্রশাসক",
    email: "zpthakurgaon@lgd.gov.bd",
    emailNote: "অফিস",
    joined: "2026-12-13",
    slot: "leader-administrator",
  },
  {
    slug: "executive-officer",
    name: "মোঃ কাওছার হাবীব",
    role: "নির্বাহী কর্মকর্তা",
    cadre: "বিসিএস (প্রশাসন)",
    idNo: "১৮০৮৫",
    phone: "০১৩১৭-০০৯৯১১",
    email: "zpthakurgaon@lgd.gov.bd",
    joined: "2026-06-28",
    slot: "leader-executive",
  },
  {
    slug: "chief-executive-officer",
    name: "—",
    role: "প্রধান নির্বাহী কর্মকর্তা",
    email: "zpthakurgaon@lgd.gov.bd",
    vacant: true,
  },
]

export const OFFICERS: Person[] = [
  { slug: "assistant-engineer", name: "মোঃ আমানত উল্লাহ", role: "সহকারী প্রকৌশলী", phone: "০১৭৪২-৯০১৭১১", joined: "2026-03-08" },
  { slug: "sub-assistant-engineer", name: "মোঃ জাকির হোসেন", role: "উপ-সহকারী প্রকৌশলী", phone: "০১৭১১-০৭০৩১৪", joined: "2026-07-21" },
]

/** Staff tables of page 2324 "কর্মকর্তা / কর্মচারী" (modified 2026-12-14). name null = "—" or blank on the source. */
export type StaffRow = { name: string | null; role: string; phone?: string; joined?: string }

export const STAFF_ADMIN: StaffRow[] = [
  { name: null, role: "প্রধান সহকারী" },
  { name: "দিলিপ কুমার রায়", role: "হিসাব রক্ষক", phone: "০১৭১১৬৬০৮৩৪", joined: "১২/০৩/১৯৯৪" },
  { name: "চুড়ামনি শীল", role: "সাঁটলিপিকার", phone: "০১৭২১৩৪০৩৯৬", joined: "১৩/০৪/২০০৯" },
  { name: "মুহাম্মদ নুরুল আমিন সরকার", role: "উচ্চমান সহকারী", phone: "০১৭২৭২২০২০৫", joined: "০২/০৮/২০২৬" },
  { name: "চপন কুমার সরকার", role: "অফিস সহকারী", phone: "০১৭১৩৭১২৭০৩", joined: "২৯/১২/২০১০" },
  { name: "মোঃ মাহফুজ আলম", role: "ডুপ্লিকেটিং মেশিন অপারেটর", phone: "০১৭৫১৪০১০০৮", joined: "১৬/০৩/২০২১" },
  { name: "জয়ন্ত কুমার শীল", role: "বার্তা বাহক", phone: "০১৭৩৮৩৪৪৫৪১", joined: "১৬/০৩/২০২১" },
  { name: null, role: "অফিস সহায়ক" },
  { name: null, role: "অফিস সহায়ক" },
  { name: "মোঃ রবিউল আলম", role: "অফিস সহায়ক", phone: "০১৭২৮১৬৬৪৬০", joined: "১০/০৩/২০১৩" },
  { name: "মোঃ জাহেরুল ইসলাম", role: "অফিস সহায়ক", phone: "০১৭২৬৫৪১৮৮৬", joined: "১০/০৩/২০১৩" },
  { name: "সুদেব চন্দ্র বর্ম্মন", role: "অফিস সহায়ক", phone: "০১৭৬১৭৬০৮০৮", joined: "১০/০৩/২০১৩" },
  { name: "সুমন চন্দ্র রায়", role: "অফিস সহায়ক", phone: "০১৭২২৪১২৮১৩", joined: "১৬/০৩/২০২১" },
  { name: null, role: "ড্রাইভার" },
  { name: "মোঃ নূরনবী ইসলাম", role: "ড্রাইভার", phone: "০১৭১৭৫৪৬১২০", joined: "০২/০৪/২০০৯" },
  { name: "মোঃ তমিজউদ্দীন", role: "নৈশ্যা প্রহরী", phone: "০১৭২৯৭৩৬১৪০", joined: "১৪/০৯/১৯৮৫" },
  // Printed with 10 digits on the source; kept as printed, shown without a call link.
  { name: "ববিতা রাণী", role: "সুইপাড়", phone: "১৯৮৬৫২৯৮০১", joined: "০৭/০৯/১৯৯৯" },
]

export const STAFF_ENGINEERING: StaffRow[] = [
  { name: "সূধীর চন্দ্র রায়", role: "উচ্চমান সহকারী(কারিঃ)", phone: "০১৭১২৫১০৫৪২", joined: "১১/১১/১৯৯৯" },
  { name: "মোঃ নাজমুল হক", role: "অফিস সহকারী", phone: "০১৭৮৩২১৪২৮৫", joined: "১৮/১২/১৯৯৭" },
  { name: "মোঃ সাইফুল ইসলাম", role: "সার্ভেয়ার(ভাঃপ্রাঃ)", phone: "০১৭১৩৭৪২৭৩৫", joined: "০৬/১০/১৯৯৭" },
  { name: "মোঃ সাইফুল ইসলাম", role: "ইলেকট্রিশিয়ান", phone: "০১৭১৩৭৪২৭৩৫", joined: "০৬/১০/১৯৯৭" },
]

/** Page 2344 "পূর্বতন প্রধান নির্বাহী কর্মকর্তাগণ" (rows 26–27 are blank on the source). */
export const FORMER_CEOS: { name: string; role: string; from: string; to: string }[] = [
  { name: "মোঃ খলিলুর রহমান সিদিকী", role: "প্রধান নির্বাহী কর্মকর্তা", from: "২৯/০৪/২০০১", to: "১২/০৬/২০০১" },
  { name: "মুহাম্মদ রেজাউল হক", role: "প্রধান নির্বাহী কর্মকর্তা", from: "১০/০৭/২০০৩", to: "০৬/১২/২০০৬" },
  { name: "মোঃ আশরাফ আলী", role: "প্রধান নির্বাহী কর্মকর্তা", from: "২৪/০৭/২০০৭", to: "২১/০১/২০০৮" },
  { name: "মোহাম্মদ মতিয়র রহমান", role: "অতিরিক্ত জেলা প্রশাসক(সার্বিক) ও প্রধান নির্বাহী কর্মকর্তা(অঃদাঃ)", from: "৩১/০১/২০০৮", to: "২৩/০৩/২০০৮" },
  { name: "মোঃ আব্দুর রাশেদ খান", role: "প্রধান নির্বাহী কর্মকর্তা", from: "২৪/০৩/২০০৮", to: "৩১/০৫/২০০৯" },
  { name: "মোহাম্মদ মতিয়র রহমান", role: "অতিরিক্ত জেলা প্রশাসক(সার্বিক) ও প্রধান নির্বাহী কর্মকর্তা(অঃদাঃ)", from: "০১/০৬/২০০৯", to: "১৭/০৬/২০০৯" },
  { name: "মলয় কুমার রায়", role: "প্রধান নির্বাহী কর্মকর্তা", from: "১৮/০৬/২০০৯", to: "৩০/১১/২০০৯" },
  { name: "মোঃ আব্দুল মান্নন", role: "অতিরিক্ত জেলা প্রশাসক(সার্বিক) ও প্রধান নির্বাহী কর্মকর্তা(অঃদাঃ)", from: "০১/১২/২০০৯", to: "১৭/০১/২০১০" },
  { name: "আয়েজ উদ্দিন আহম্মেদ", role: "প্রধান নির্বাহী কর্মকর্তা", from: "১৮/০১/২০১০", to: "১৩/০১/২০১১" },
  { name: "মোঃ শাহ আলম", role: "অতিরিক্ত জেলা প্রশাসক(সার্বিক) ও প্রধান নির্বাহী কর্মকর্তা(অঃদাঃ)", from: "১৪/০১/২০১১", to: "২০/০৩/২০১১" },
  { name: "জয়ন্ত কুমার সিকদার", role: "প্রধান নির্বাহী কর্মকর্তা", from: "২০/০৩/২০১১", to: "০৭/০৩/২০১২" },
  { name: "মো: আব্দুল খালেক", role: "অতিরিক্ত জেলা প্রশাসক(রাজস্ব) ও প্রধান নির্বাহী কর্মকর্তা(অঃদাঃ)", from: "০৭/০৩/২০১২", to: "১৯/০৪/২০১২" },
  { name: "মোঃ শাহ আলম", role: "অতিরিক্ত জেলা প্রশাসক(সার্বিক) ও প্রধান নির্বাহী কর্মকর্তা(অঃদাঃ)", from: "১৯/০৪/২০১২", to: "০৪/১০/২০১২" },
  { name: "মোঃ আব্দুল মান্নান", role: "প্রধান নির্বাহী কর্মকর্তা", from: "০৪/১০/২০১২", to: "১২/০২/২০১৫" },
  { name: "মোঃ মনজুর আলম প্রধান", role: "অতিরিক্ত জেলা প্রশাসক(সার্বিক) ও প্রধান নির্বাহী কর্মকর্তা(অঃদাঃ)", from: "১২/০২/২০১৫", to: "০৮/০৩/২০১৫" },
  { name: "মোঃ জাকির হোসেন", role: "প্রধান নির্বাহী কর্মকর্তা", from: "০৮/০৩/২০১৫", to: "১৩/১০/২০১৫" },
  { name: "আবু তাহের মোঃ মাসুদ রানা", role: "প্রধান নির্বাহী কর্মকর্তা", from: "১৩/১০/২০১৫", to: "২৬/০৫/২০১৬" },
  { name: "আ ফ ম ফজলে রাব্বী", role: "অতিরিক্ত জেলা প্রশাসক(সার্বিক) ও প্রধান নির্বাহী কর্মকর্তা(অঃদাঃ)", from: "২৬/০৫/২০১৬", to: "১৬/০৬/২০১৬" },
  { name: "মোঃ আশরাফুল ইসলাম", role: "অতিরিক্ত জেলা প্রশাসক(রাজস্ব) ও প্রধান নির্বাহী কর্মকর্তা(অঃদাঃ)", from: "১৬/০৬/২০১৬", to: "৩১/০৭/২০১৬" },
  { name: "আ ফ ম ফজলে রাব্বী", role: "অতিরিক্ত জেলা প্রশাসক(সার্বিক) ও প্রধান নির্বাহী কর্মকর্তা(অঃদাঃ)", from: "৩১/০৭/২০১৬", to: "০৫/০৯/২০১৬" },
  { name: "মোঃ মনজুরুর রহমান", role: "প্রধান নির্বাহী কর্মকর্তা", from: "০৫/০৯/২০১৬", to: "০৭-১০-২০২১" },
  { name: "রামকৃষ্ণ বর্মন", role: "প্রধান নির্বাহী কর্মকর্তা(অঃদাঃ)", from: "০৭-১০-২০২১", to: "০৮-০৪-২০২৪" },
  { name: "বাদল চন্দ্র হালদার", role: "প্রধান নির্বাহী কর্মকর্তা(ভাঃপ্রাঃ)", from: "০৮-০৪-২০২৪", to: "৩০-০৮-২০২৪" },
  { name: "বাদল চন্দ্র হালদার", role: "প্রধান নির্বাহী কর্মকর্তা", from: "০১-০৯-২০২৪", to: "১৭/১২/২০২৪" },
  { name: "সরদার মোস্তফা শাহিন", role: "প্রধান নির্বাহী কর্মকর্তা(ভাঃপ্রাঃ)", from: "১৭/১২/২০২৪", to: "–" },
]

/** Page 3067 "সাবেক চেয়ারম্যান / প্রশাসক". */
export const FORMER_CHAIRMEN: { name: string; role: string; term: string }[] = [
  { name: "জনাব মোঃ জামাল হোসেন এম পি", role: "চেয়ারম্যান", term: "১২-১০-১৯৮৮ খ্রিঃ হতে ১০-১২-১৯৯০ খ্রিঃ পর্যন্ত" },
  { name: "জনাব মোঃ আব্দুল হক", role: "চেয়ারম্যান (দায়িত্ব প্রাপ্ত)", term: "১০-১২-১৯৯০ খ্রিঃ হতে ১৩-০৬-১৯৯১ খ্রিঃ পর্যন্ত" },
  { name: "আলহাজ্ব মোঃ মহিউদ্দিন", role: "প্রশাসক", term: "২০-১২-২০১১ খ্রিঃ হতে ২৯-১১-২০১৬ খ্রিঃ পর্যন্ত" },
  { name: "আলহাজ্ব মোঃ মহিউদ্দিন", role: "চেয়ারম্যান", term: "২৯-১১-২০১৭ খ্রিঃ হতে ১৩-০৪-২০২২ খ্রিঃ পর্যন্ত" },
  { name: "আলহাজ্ব মোঃ মহিউদ্দিন", role: "প্রশাসক", term: "২৭-০৪-২০২২ খ্রিঃ হতে" },
]

/* ---------- তথ্য অধিকার (posts 357, 359, 361) ---------- */

export type RtiPerson = { title: string; name: string; role: string; phone: string; office: string; email: string }

export const RTI: RtiPerson[] = [
  { title: "তথ্য প্রদানকারী কর্মকর্তা", name: "মোঃ জাকির হোসেন", role: "উপ-সহকারী প্রকৌশলী", phone: "০১৭১১-০৭০৩১৪", office: "জেলা পরিষদ, ঠাকুরগাঁও।", email: "zpthakurgaon@lgd.gov.bd" },
  { title: "বিকল্প তথ্য প্রদানকারী কর্মকর্তা", name: "মোঃ আমানত উল্লাহ", role: "সহকারী প্রকৌশলী", phone: "০১৭৪২-৯০১৭১১", office: "জেলা পরিষদ, ঠাকুরগাঁও।", email: "zpthakurgaon@lgd.gov.bd" },
  { title: "আপীল কর্তৃপক্ষ", name: "মোঃ কাওছার হাবীব", role: "নির্বাহী কর্মকর্তা", phone: "০১৩১৭-০০৯৯১১", office: "জেলা পরিষদ, ঠাকুরগাঁও।", email: "zpthakurgaon@lgd.gov.bd" },
]

/* ---------- এক নজরে জেলা পরিষদ (page 2321, modified 2026-04-20) ---------- */

export type FactRow = { label: string; value: string | null }

/** 18 rows in source order. null = "—" or blank on the source. */
export const FACT_SHEET: FactRow[] = [
  { label: "নাম", value: "জেলা পরিষদ, ঠাকুরগাঁও।" },
  { label: "প্রতিষ্ঠার সন", value: "১৯৮৮ইং।" },
  { label: "অফিস ভবন", value: "০১টি।" },
  { label: "মোট জমির পরিমাণ", value: "২২৩৩.৭১ একর।" },
  { label: "লীজকৃত জমির পরিমাণ", value: "১১০৩৩৬.০০ বর্গফুট বা ২.৫৩ একর" },
  { label: "ডাকবাংলোর সংখ্যা", value: "০৬ টি।" },
  { label: "আবাসিক ভবনের সংখ্যা", value: "০২ টি।" },
  { label: "অডিটরিয়াম সংখ্যা", value: "০১ টি।" },
  { label: "পুকুরের সংখ্যা", value: "০৪ টি।" },
  { label: "যাত্রী ছাউনী সংখ্যা", value: "১৮ টি।" },
  { label: "মার্কেট সংখ্যা", value: "০৪টি।" },
  { label: "সেতু/কালভার্ট", value: null },
  { label: "জেলা পরিষদের মোট রাস্তা", value: "২৯টি।" },
  { label: "পাকা রাস্তার পরিমাণ", value: "২৮২.৫০ কিঃমিঃ।" },
  { label: "কাঁচা রাস্তার পরিমাণ", value: "২৪০.৫০ কিঃমিঃ।" },
  { label: "বেদখলীয় জমির পরিমাণ", value: null },
  { label: "দোকান সংখ্যা", value: "১৪৭ টি।" },
  { label: "খেয়াঘাটের সংখ্যা", value: null },
]
export const FACT_SHEET_UPDATED = "2026-04-20"

/* ---------- ডাকবাংলো (page 2425, modified 2026-11-22) ---------- */

export type Bungalow = {
  slug: string
  name: string
  rooms: number
  /** Room breakdown as printed. */
  roomNote?: string
  caretakers: { name: string; phone: string }[]
  slot: SlotId
}

export const BUNGALOW_CONTACT = { name: "চপন সরকার", role: "অফিস সহকারী", phone: "০১৭১৩৭১২৭০৩" }

export const BUNGALOWS: Bungalow[] = [
  {
    slug: "sadar",
    name: "ঠাকুরগাঁও সদর ডাকবাংলা",
    rooms: 12,
    roomNote: "ভিআইপি-০৫টি, সাধারন (এসি) ০৪টি, সাধারণ-০৩টি",
    caretakers: [
      { name: "মোঃ রাশেদ মাহমুদ জনি", phone: "০১৯৯৬৭৪৪৫০৬" },
      { name: "দীপু", phone: "০১৭৩৭১৬৯৪২৯" },
    ],
    slot: "bungalow-sadar",
  },
  { slug: "ranishankail", name: "রানীশংকৈল ডাকবাংলা", rooms: 4, roomNote: "ভিআইপি-০২টি, সাধারণ-০২টি", caretakers: [{ name: "মো: ওমর ফারুক", phone: "০১৭৪০১০২০৬৬" }], slot: "bungalow-ranishankail" },
  {
    slug: "baliadangi",
    name: "বালিয়াডাঙ্গী ডাকবাংলা",
    rooms: 4,
    roomNote: "ভিআইপি-০২টি, সাধারণ-০২টি",
    caretakers: [
      { name: "মোঃ সাদেকুল ইসলাম", phone: "০১৩১০১৪৩৫২২" },
      { name: "মোঃ বুলবুল হোসেন", phone: "০১৭৩৯৭৯৬৪৩০" },
    ],
    slot: "bungalow-baliadangi",
  },
  { slug: "pirganj", name: "পীরগঞ্জ ডাকবাংলা", rooms: 4, roomNote: "ভিআইপি-০২টি, সাধারণ-০২টি", caretakers: [{ name: "রমেন", phone: "০১৭২৩৬৭০৫৮২" }], slot: "bungalow-pirganj" },
  { slug: "haripur", name: "হরিপুর ডাকবাংলা", rooms: 4, roomNote: "ভিআইপি-০২টি, সাধারণ-০২টি", caretakers: [{ name: "মো: জমশেদ আলী", phone: "০১৭১৩৭৮১৫৬০" }], slot: "bungalow-haripur" },
  { slug: "ruhia", name: "রুহিয়া ডাকবাংলা", rooms: 3, caretakers: [{ name: "মোঃ আশরাফুল ইসলাম", phone: "০১৭৩৪২০০৮৮৬" }], slot: "bungalow-ruhia" },
  { slug: "lahiri", name: "লাহিড়ী ডাকবাংলা, বালিয়াডাঙ্গী", rooms: 2, caretakers: [{ name: "মোঃ বুলবুল হোসেন", phone: "০১৭৩৯৭৯৬৪৩০" }], slot: "bungalow-lahiri" },
]

/** Page 2413 "অডিটরিয়াম". */
export const AUDITORIUM = {
  name: "অডিটরিয়াম কাম কমিউনিটি সেন্টার",
  place: "ঠাকুরগাঁও সদর, ঠাকুরগাঁও।",
  caretaker: { name: "মোঃ জাহাঙ্গীর আলম", role: "কেয়ার টেকার(মাষ্টাররোল)", phone: "০১৭৬৮-২৯১৭৮০" },
  contact: BUNGALOW_CONTACT,
}

/* ---------- সিটিজেন চার্টার (page 2336, modified 2026-08-17), 12 services ---------- */

export const CHARTER = {
  subtitle: "নাগরিকদেরকে প্রদেয় সেবা ও সুবিধাদি",
  cols: {
    title: "প্রদেয় সেবা/সুবিধা",
    how: "নাগরিকগণ যেভাবে সেবা/সুবিধা পাবেন",
    contact: "যাঁর সাথে যোগাযোগ করবেন",
    escalate: "সেবা প্রাপ্তিতে বিলম্ব বা হয়রানী হলে যাঁকে জানাবেন",
  },
}

export type Service = {
  slug: string
  no: number
  title: string
  how: string
  contact: string
  escalate: string
}

const CEO_EO = "প্রধান নির্বাহী কর্মকর্তা / নির্বাহী কর্মকর্তা"

export const SERVICES: Service[] = [
  { slug: "development-projects", no: 1, title: "যোগাযোগ অবকাঠামো, শিক্ষা, সামাজিক, ধর্মীয়, সাংস্কৃতিক, জনস্বাস্থ্য ইত্যাদি উন্নয়নমূলক প্রকল্প ও বাস্তবায়ন", how: "জাতীয় সংসদ সদস্যগণ ও জেলা পরিষদ প্রশাসকের সুপারিশের ভিত্তিতে প্রকল্প গ্রহণ করা হয়। টেন্ডার প্রক্রিয়া বা প্রকল্প বাস্তবায়ন কমিটির মাধ্যমে প্রকল্প বাস্তবায়ন করা হয়।", contact: "অনুমোদিত প্রকল্প বাস্তবায়নের জন্য প্রকৌশল শাখা", escalate: CEO_EO },
  { slug: "pond-land-lease", no: 2, title: "জেলা পরিষদের মালিকানাধীন পুকুর এবং জমি ইজারা", how: "বিজ্ঞপ্তি প্রকাশিত হলে টেন্ডার প্রক্রিয়ায় অংশ গ্রহণ করতে হবে।", contact: "প্রধান সহকারী/উচ্চমান সহকারী(প্রশাঃ)", escalate: CEO_EO },
  { slug: "dak-bungalow-stay", no: 3, title: "ডাকবাংলোতে সাময়িক আবাসন সুবিধা", how: "ব্যক্তিগতভাবে লিখিত বা টেলিফোনে যোগাযোগ করতে হবে।", contact: "সংশ্লিষ্ট উপজেলা নির্বাহী কর্মকর্তা অথবা সংশ্লিষ্ট ডাকবাংলোর দারোয়ান-কাম-কেয়ারটেকার", escalate: CEO_EO },
  { slug: "education-stipend", no: 4, title: "শিক্ষা বৃত্তি", how: "বিজ্ঞপ্তি প্রকাশিত হলে নির্ধারিত ফরমে নিজ স্বাক্ষরে আবেদন দাখিল করবেন।", contact: "প্রধান সহকারী/হিসাব রক্ষক", escalate: CEO_EO },
  { slug: "auditorium-rental", no: 5, title: "জেলা পরিষদের মিলনায়তন/অডিটরিয়াম ভাড়ায় ব্যবহারের সুযোগ", how: "ব্যক্তিগতভাবে লিখিত বা টেলিফোনে যোগাযোগ করতে হবে।", contact: "সংশ্লিষ্ট উপজেলা নির্বাহী কর্মকর্তা অথবা সংশ্লিষ্ট দারোয়ান-কাম-কেয়ারটেকার", escalate: CEO_EO },
  { slug: "market-shop-allotment", no: 6, title: "জেলা পরিষদ সুপার মার্কেটে দোকান বরাদ্দ প্রদান", how: "বিজ্ঞপ্তি প্রকাশিত হলে টেন্ডার প্রক্রিয়ায় অংশ গ্রহণ করতে হবে।", contact: "প্রকৌশল শাখা/প্রধান সহকারী", escalate: CEO_EO },
  { slug: "contractor-licence", no: 7, title: "ঠিকাদারী লাইসেন্স প্রদান", how: "বিজ্ঞপ্তি প্রকাশিত হলে নির্ধারিত ফরমে প্রয়োজনীয় কাগজপত্রসহ দরখাস্ত করতে হবে।", contact: "সহকারী প্রকৌশলী", escalate: CEO_EO },
  { slug: "licence-renewal", no: 8, title: "ঠিকাদারী লাইসেন্স নবায়ন", how: "অর্থ বছরের শুরুতে নির্ধারিত ফি জমাদান করতে হবে।", contact: "উচ্চমান সহকারী(প্রকৌঃ)", escalate: "নির্বাহী কর্মকর্তা /সহকারী প্রকৌশলী" },
  { slug: "contractor-bill", no: 9, title: "ঠিকাদারী বিল পরিশোধ", how: "প্রাক্কলন মোতাবেক প্রকল্প সম্পূর্ণ বাস্তবায়ন করে যথাযথ কর্তৃপক্ষ কর্তৃক প্রকল্প পরিদর্শন করিয়ে বিল প্রাপ্তির জন্য দরখাস্ত করতে হবে।", contact: "সহকারী প্রকৌশলী/উপ-সহকারী প্রকৌশলী", escalate: CEO_EO },
  { slug: "security-refund", no: 10, title: "পারফরমেন্স সিকিউরিটি ও জামানত ফেরত প্রদান", how: "কাজ সমাপ্তির ও বিল গ্রহণের নির্ধারিত সময়ের পরে দরখাস্ত করতে হবে।", contact: "সহকারী প্রকৌশলী/উপ-সহকারী প্রকৌশলী", escalate: CEO_EO },
  { slug: "financial-assistance", no: 11, title: "জাতীয় কর্মসূচী/ক্রীড়া/সংস্কৃতি/ ধর্মীয়/সামাজিক কল্যাণমূলক খাতে আর্থিক সহায়তা করণ", how: "প্রধান নির্বাহী কর্মকর্তা বরাবর দরখাস্ত করতে হবে। বাজেটে বরাদ্দ সাপেক্ষে এবং জেলা পরিষদ উন্নয়ন সমন্বয় কমিটির অনুমোদন সাপেক্ষে।", contact: "হিসাবরক্ষক/উচ্চমান সহকারী(প্রশাঃ)", escalate: CEO_EO },
  { slug: "miscellaneous", no: 12, title: "বিবিধ", how: "সরাসরি সাক্ষাৎ, পত্র বা টেলিফোনে যোগাযোগ", contact: "নির্বাহী কর্মকর্তা /সহকারী প্রকৌশলী", escalate: "প্রশাসক/প্রধান নির্বাহী কর্মকর্তা" },
]

/* ---------- নোটিশ বোর্ড (posts in "notice board"; categories as on the source) ---------- */

export type NoticeCategory = "টেন্ডার" | "এনওসি"

export type FileType = "PDF" | "JPG" | "GIF"

export type Notice = {
  id: string
  title: string
  date: string
  category: NoticeCategory
  /** The source posts are scanned images or PDFs; count > 1 = several pages.
   *  src: the file(s) once the office uploads them to public/notices/ (e.g. "/notices/4307-1.jpg").
   *  Until then the notice page shows a designed "file not yet added" panel with the office phone. */
  file: { type: FileType; count?: number; src?: string[] }
}

export const NOTICES: Notice[] = [
  { id: "4307", title: "e-Tender:05/2026-2027", date: "2026-09-03", category: "টেন্ডার", file: { type: "JPG", count: 3 } },
  { id: "4216", title: "ঠিকাদারী লাইসেন্স তালিকাভুক্তি/নবায়নের নোটিশ", date: "2026-07-21", category: "টেন্ডার", file: { type: "JPG" } },
  { id: "4187", title: "সূধীর চন্দ্র রায় ( অফিস আদেশ )", date: "2026-06-17", category: "এনওসি", file: { type: "JPG" } },
  { id: "4155", title: "বিমল চন্দ্র দেব শর্মা (এনওসি )", date: "2026-06-02", category: "এনওসি", file: { type: "JPG" } },
  { id: "4121", title: "দরপত্র বিজ্ঞপ্তি নং ০৭/২০২৫-২০২৬ ( পুকুর ইজারা )", date: "2026-05-12", category: "টেন্ডার", file: { type: "PDF" } },
  { id: "4118", title: "দরপত্র বিজ্ঞপ্তি নং ০৬/২০২৫-২০২৬ ( ফলমূল )", date: "2026-05-12", category: "টেন্ডার", file: { type: "PDF" } },
  { id: "4084", title: "জনাব দিলিপ কুমার রায় ( অফিস আদেশ )", date: "2026-05-04", category: "এনওসি", file: { type: "JPG" } },
  { id: "4064", title: "Notice # 05/2025-2026", date: "2026-03-30", category: "টেন্ডার", file: { type: "JPG" } },
  { id: "4061", title: "সূধীর চন্দ্র রায় ( এনওসি )", date: "2026-03-30", category: "এনওসি", file: { type: "JPG" } },
  { id: "4058", title: "চুড়ামনি শীল ( এনওসি )", date: "2026-03-30", category: "এনওসি", file: { type: "JPG" } },
  { id: "3952", title: "ঠিকাদারী লাইসেন্স তালিকাভুক্তি/নবায়নের নোটিশ", date: "2025-08-10", category: "টেন্ডার", file: { type: "PDF" } },
  { id: "3780", title: "চপন কুমার সরকার (এনওসি)", date: "2025-01-14", category: "এনওসি", file: { type: "JPG" } },
  { id: "3777", title: "মোঃ রবিউল আলম ( এনওসি )", date: "2025-01-14", category: "এনওসি", file: { type: "JPG" } },
  { id: "3774", title: "Notice", date: "2025-01-14", category: "টেন্ডার", file: { type: "JPG" } },
  { id: "3771", title: "Tender Notice # 04/2023-2024(ADP-2022-2023)", date: "2025-01-14", category: "টেন্ডার", file: { type: "GIF" } },
  { id: "3757", title: "মোঃ সাইফুল ইসলাম (এনওসি)", date: "2025-01-13", category: "এনওসি", file: { type: "JPG" } },
]

/* ---------- নথিপত্র: every file the old site publishes outside the notice board ---------- */

export type DocGroup =
  | "বাজেট"
  | "প্রকল্প তালিকা"
  | "প্রতিবেদন"
  | "সভার কার্যবিবরণী"
  | "আইন"
  | "বিধিমালা"
  | "পরিপত্র ও অন্যান্য"
  | "কমিটি ও স্বচ্ছতা"
  | "সম্পদ"
  | "অন্যান্য"

export const DOC_GROUPS: DocGroup[] = ["বাজেট", "প্রকল্প তালিকা", "প্রতিবেদন", "সভার কার্যবিবরণী", "আইন", "বিধিমালা", "পরিপত্র ও অন্যান্য", "কমিটি ও স্বচ্ছতা", "সম্পদ", "অন্যান্য"]

/** count = pages/images published under that title on the source. */
export type DocItem = { title: string; group: DocGroup; date?: string; type: FileType | "লিংক"; count?: number }

export const DOCUMENTS: DocItem[] = [
  // বাজেট (posts 4311, 3943)
  { title: "বাজেট # ২০২৬-২০২৭ ইং", group: "বাজেট", date: "2026-09-13", type: "PDF" },
  { title: "অর্থ বছরঃ বাজেট# ২০২৫ – ২০২৬ ইং", group: "বাজেট", date: "2025-08-07", type: "PDF" },
  // প্রকল্প তালিকা (category "Ongoining Projects" and posts 4254, 3350)
  { title: "২০২৫-২০২৬ অর্থ বছরের এডিপি বিশেষ বরাদ্দের প্রকল্প তালিকা", group: "প্রকল্প তালিকা", date: "2026-08-17", type: "JPG" },
  { title: "গত ২১.০৬.২০২৬ খ্রি. তারিখে ঠাকুরগাঁও জেলা পরিষদের উন্নয়ন সমন্বয় কমিটির সভায় ২০২৫-২০২৬ অর্থ বছরের বিশেষ বরাদ্দের আওতায় প্রকল্প তালিকা", group: "প্রকল্প তালিকা", date: "2026-08-17", type: "PDF" },
  { title: "গত ২১.০৬.২০২৬ খ্রি. তারিখে ঠাকুরগাঁও জেলা পরিষদের উন্নয়ন সমন্বয় কমিটির সভায় ২০২৫-২০২৬ অর্থবছরের বিশেষ বরাদ্দের আওতায় গৃহীত প্রকল্পের তালিকা", group: "প্রকল্প তালিকা", date: "2026-08-17", type: "PDF" },
  { title: "২০২৫-২০২৬ অর্থ বছরের বিশেষ বরাদ্দের আওতায় প্রকল্প তালিকা", group: "প্রকল্প তালিকা", date: "2026-08-17", type: "PDF" },
  { title: "২০২৫-২০২৬ অর্থবছরের এডিপি বরাদ্দের প্রকল্প তালিকা", group: "প্রকল্প তালিকা", date: "2026-08-12", type: "PDF" },
  { title: "২০২৫-২০২৬ অর্থ বছরের এডিপি বিশেষ বরাদ্দ-৪৫.০০ লক্ষ টাকা-১৫টি প্রকল্প তালিকা", group: "প্রকল্প তালিকা", date: "2026-08-12", type: "PDF" },
  { title: "২০২৫-২০২৬ অর্থ বছরের এডিপি বিশেষ বরাদ্দ-৯০.০০ লক্ষ টাকা-৮৮টি প্রকল্প তালিকা", group: "প্রকল্প তালিকা", date: "2026-08-12", type: "PDF" },
  { title: "২০২৫-২০২৬ অর্থ বছরের এডিপি বিশেষ বরাদ্দ-৫০০.০০ লক্ষ টাকা-৩৫৮টি প্রকল্প তালিকা", group: "প্রকল্প তালিকা", date: "2026-08-12", type: "PDF" },
  { title: "চলতি অর্থ বছরের বাজেটের বার্ষিক উন্নয়ন কর্মসূচিতে ” জেলা পরিষদ উন্নয়ন সহায়তা” ( কোড নং ২২১০০০৬০০ ) অধীনে ”বিশেষ বরাদ্দ ” শীর্ষক উপখাত হতে এককালীন অর্থ অবমুক্তি।", group: "প্রকল্প তালিকা", date: "2026-08-10", type: "PDF" },
  { title: "২০২১-২০২২ অর্থ বছরে এডিপি/নিজস্ব তহবিলের আওতায় গৃহীত উন্নয়ন প্রকল্প বাস্তবায়নের অগ্রগতি", group: "প্রকল্প তালিকা", date: "2024-04-11", type: "PDF" },
  // প্রতিবেদন (image-only pages under প্রকল্পসমূহ, কমিটি, সেবা প্রদান প্রতিশ্রুতি, শুদ্ধাচার)
  { title: "দ্বিমাসিক প্রতিবেদন", group: "প্রতিবেদন", date: "2026-10-15", type: "JPG", count: 8 },
  { title: "ত্রৈমাসিক প্রতিবেদন", group: "প্রতিবেদন", date: "2026-09-20", type: "JPG", count: 3 },
  { title: "জেলা উন্নয়ন সমন্বয় কমিটির সভা", group: "প্রতিবেদন", date: "2026-09-20", type: "JPG", count: 2 },
  { title: "এডিপি বাস্তবায়ন", group: "প্রতিবেদন", date: "2026-08-17", type: "JPG", count: 4 },
  { title: "অগ্রগতির বিবরণ", group: "প্রতিবেদন", date: "2026-02-22", type: "GIF", count: 11 },
  { title: "সেবা প্রদান প্রতিশ্রুতি: ত্রৈমাসিক/মূল্যায়ন প্রতিবেদন", group: "প্রতিবেদন", type: "GIF", count: 11 },
  { title: "শুদ্ধাচার কৌশল কর্মপরিকল্পনা: ত্রৈমাসিক প্রতিবেদন", group: "প্রতিবেদন", type: "GIF", count: 15 },
  // সভার কার্যবিবরণী (post 3450, page 3330)
  { title: "মাসিক সভার কার্যবিবরণীঃ ২৮.০২.২০২৪ইং", group: "সভার কার্যবিবরণী", date: "2024-04-18", type: "PDF" },
  { title: "রেজুলেশন ৩১.০৮.২০২৩", group: "সভার কার্যবিবরণী", type: "PDF" },
  { title: "রেজুলেশন ৩১.০৭.২০২৩", group: "সভার কার্যবিবরণী", type: "PDF" },
  { title: "রেজুলেশন ২০.০৬.২০২৩", group: "সভার কার্যবিবরণী", type: "PDF" },
  // আইন (page 2330)
  { title: "জেলা পরিষদ আইন ২০২২", group: "আইন", type: "PDF" },
  { title: "জেলা পরিষদ আইন ২০০০", group: "আইন", type: "PDF" },
  { title: "জেলা পরিষদ (সংশোধন ) আইন, ২০১৬", group: "আইন", type: "PDF" },
  { title: "স্থানীয় সরকার (জেলা পরিষদ) কর্মকর্তা ও কর্মচারী চাকুরী বিধিমালা, ১৯৯০", group: "আইন", type: "PDF" },
  // বিধিমালা (page 2330 "বিধিমালা ( জেলা পরিষদ )" and page 2338)
  { title: "জেলা পরিষদ (তহবিল ও বিশেষ তহবিল) বিধিমালা ২০১৯", group: "বিধিমালা", type: "PDF" },
  { title: "জেলা পরিষদের চেয়ারম্যান, সদস্য (অপসারণ) বিধিমালা, ২০১৯", group: "বিধিমালা", type: "PDF" },
  { title: "জেলা পরিষদ বাজেট বিধিমালা, ২০১৭", group: "বিধিমালা", type: "PDF" },
  { title: "জেলা পরিষদের সম্পত্তি (অর্জন, ব্যবস্থাপনা, সংরক্ষণ ও হস্তান্তর ) বিধিমালা, ২০১৭", group: "বিধিমালা", type: "PDF" },
  { title: "জেলা পরিষদের চেয়ারম্যান, সদস্য ও সংরক্ষিত আসনের মহিলা সদস্যগণের ছুটি বিধিমালা, ২০১৭", group: "বিধিমালা", type: "PDF" },
  { title: "জেলা পরিষদের সম্পত্তি (অর্জন, ব্যবস্থাপনা, সংরক্ষণ ও হস্তান্তর) বিধিমালা, ২০১৭", group: "বিধিমালা", type: "PDF" },
  { title: "জেলা পরিষদের চেয়ারম্যান, সদস্য ও সংরক্ষিত আসনের মহিলা সদস্যগণের দায়িত্ব ও কার্যাবলী বিধিমালা, ২০১৭", group: "বিধিমালা", type: "PDF" },
  { title: "জেলা পরিষদ (ওয়ার্ডের সীমা নির্ধারণ) বিধিমালা, ২০১৬", group: "বিধিমালা", type: "PDF" },
  { title: "জেলা পরিষদ কর্মচারী (ভবিষ্য তহবিল এবং আনুতোষিক ) বিধিমালা, ১৯৮৮", group: "বিধিমালা", type: "PDF" },
  { title: "স্থানীয় সরকার (জেলা পরিষদ) কর্মকর্তা ও কর্মচারী চাকুরী বিধিমালা, ১৯৯০", group: "বিধিমালা", type: "PDF" },
  { title: "নিবন্ধন পরিদপ্তর (স্থাবর সম্পত্তি হস্তান্তর কর আদায়কারীদের ভবিষ্য তহবিল ও আনুতোষিক) বিধিমালা, ১৯৯২", group: "বিধিমালা", type: "PDF" },
  { title: "নির্বাচিত পরিষদের দায়িত্ব ও কার্যাবলী বিধিমালা, ২০১৭", group: "বিধিমালা", type: "PDF" },
  // পরিপত্র ও অন্যান্য (page 2330 "অন্যান্য (জেলা পরিষদ)")
  { title: "এডিপি পরিপত্র ২০২২", group: "পরিপত্র ও অন্যান্য", type: "PDF" },
  { title: "রাজস্ব পরিপত্র ২০২২", group: "পরিপত্র ও অন্যান্য", type: "PDF" },
  { title: "ক্ষতিগ্রস্ত ইজারাদারকে ক্ষতিপূরণ প্রদান", group: "পরিপত্র ও অন্যান্য", type: "PDF" },
  { title: "আন্তঃজেলা ফেরী ও খেয়াঘাট ইজারা কমিটি", group: "পরিপত্র ও অন্যান্য", type: "PDF" },
  { title: "আন্তঃজেলা ফেরী ও খেয়াঘাট ইজারা কমিটি", group: "পরিপত্র ও অন্যান্য", type: "PDF" },
  { title: "জেলা পরিষদের শ্রেণিবিন্যাস", group: "পরিপত্র ও অন্যান্য", type: "PDF" },
  { title: "জেলা পরিষদের স্থাপনা নামকরণ সংক্রান্ত কমিটি", group: "পরিপত্র ও অন্যান্য", type: "PDF" },
  { title: "ডিডিএলজিকে অতিরিক্ত দায়িত্ব", group: "পরিপত্র ও অন্যান্য", type: "PDF" },
  { title: "নিয়োগ কমিটি", group: "পরিপত্র ও অন্যান্য", type: "PDF" },
  { title: "জেলা পরিষদ সার্কুলার", group: "পরিপত্র ও অন্যান্য", type: "লিংক" },
  // কমিটি ও স্বচ্ছতা (image-only pages under কমিটি and প্রশাসন)
  { title: "জেলা পরিষদ আওয়াতাধীন উন্নয়ন প্রকল্প গ্রহন, অনুমোদন ও বাস্তবায়ন সংত্রান্ত নির্দেশনা", group: "কমিটি ও স্বচ্ছতা", date: "2026-08-10", type: "JPG" },
  { title: "স্বচ্ছতা ও জবাবদিহিতা", group: "কমিটি ও স্বচ্ছতা", type: "GIF", count: 2 },
  { title: "নিয়োগ ও পদোন্নতি কমিটি", group: "কমিটি ও স্বচ্ছতা", date: "2026-12-10", type: "JPG" },
  { title: "দরপত্র মূল্যায়ন কমিটি", group: "কমিটি ও স্বচ্ছতা", type: "GIF" },
  { title: "টি ও সি", group: "কমিটি ও স্বচ্ছতা", type: "GIF" },
  { title: "সমন্বয় কমিটি", group: "কমিটি ও স্বচ্ছতা", type: "JPG" },
  { title: "সাংগঠনিক কাঠামো", group: "কমিটি ও স্বচ্ছতা", type: "GIF" },
  // সম্পদ (image-only pages under সম্পদ)
  { title: "জমি", group: "সম্পদ", type: "JPG", count: 5 },
  { title: "পুকুর", group: "সম্পদ", type: "JPG" },
  { title: "মার্কেট", group: "সম্পদ", type: "GIF" },
  // অন্যান্য (post 4168, uncategorised on the source)
  { title: "দায়িত্ত্বভার হস্তান্তর", group: "অন্যান্য", date: "2026-06-14", type: "JPG" },
]

/* ---------- কমিটি (pages 2377, 2386: the two with text; the rest are images, listed in DOCUMENTS) ---------- */

export type Committee = { slug: string; title: string; intro: string; members: { role: string; position: string }[]; note?: string }

export const COMMITTEES: Committee[] = [
  {
    slug: "tree-valuation",
    title: "গাছ মূল্যায়ন কমিটি",
    intro: "জেলা পরিষদের মালিকানাধীন বিভিন্ন স্থানে অবস্থিত মরা/ঝড়ে উপড়ে পড়া বিনষ্টযোগ্য, পরিপক্ক এবং উন্নয়নমূলক প্রকল্প বাস্তবায়নের জন্য কর্তনযোগ্য গাছ নিলামে বিক্রয়ের উদ্দেশ্যে গাছগুলোর কাঠের পরিমাণ ও মূল্য নির্ধারণ কমিটি:",
    members: [
      { role: "প্রধান নির্বাহী কর্মকর্তা/নির্বাহী কর্মকর্তা, জেলা পরিষদ", position: "সভাপতি" },
      { role: "জেলা প্রশাসনের একজন উপযুক্ত প্রতিনিধি", position: "সদস্য" },
      { role: "সংশ্লিষ্ট উপজেলা নির্বাহী কর্মকর্তা", position: "সদস্য" },
      { role: "বন বিভাগের সংশ্লিষ্ট কর্মকর্তা", position: "সদস্য" },
    ],
    note: "এই কমিটি উপরে বর্ণিত উদ্দেশ্যে জেলা পরিষদের মালিকানাধীন গাছগুলো নিলামে বিক্রয়ের জন্য বৈঠক করে গাছের কাঠের পরিমাণ ও মূল্য নির্ধারণ যথাযথ প্রক্রিয়ায় সম্পন্ন করবে। অতঃপর গাছ নিলামে বিক্রয়ের প্রস্তাব জেলা উন্নয়ন সমন্বয় কমিটির অনুমোদন গ্রহণপূর্বক স্থানীয় সরকার বিভাগে প্রেরণ করতে হবে। স্থানীয় সরকার বিভাগের অনুমোদন প্রাপ্তির পরে বিধি মোতাবেক বিজ্ঞপ্তি প্রকাশ করে গাছগুলোর নিলাম বিক্রির প্রয়োজনীয় ব্যবস্থা গ্রহণ করবে। উল্লেখ্য, জেলা পরিষদের মালিকানাধীন ঝড়ে উপড়ে পড়া বিনষ্টযোগ্য গাছ নিলাম বিক্রয়ের জন্য জেলা উন্নয়ন সমন্বয় কমিটির অনুমোদনই চূড়ান্ত।",
  },
  {
    slug: "recruitment-promotion",
    title: "নিয়োগ ও পদোন্নতি কমিটি",
    intro: "জেলা পরিষদের কর্মচারী নিয়োগ ও পদোন্নতি সংক্রান্ত যাচাই-বাছাই কমিটিঃ",
    members: [
      { role: "প্রধান নির্বাহী কর্মকর্তা, জেলা পরিষদ", position: "আহবায়ক" },
      { role: "নির্বাহী কর্মকর্তা, জেলা পরিষদ", position: "সদস্য" },
      { role: "জেলা সিভিল সার্জন", position: "সদস্য" },
      { role: "উপ-পরিচালক, স্থানীয় সরকার", position: "সদস্য" },
      { role: "জেলা হিসাব রক্ষণ অফিসার", position: "সদস্য" },
      { role: "সহকারী প্রকৌশলী, জেলা পরিষদ", position: "সদস্য" },
    ],
  },
]

/* ---------- Transparency dashboard: figures read from the published document titles only ---------- */

export const ADP_2025_26_SPECIAL = [
  { label: "৫০০.০০ লক্ষ টাকা", amountLakh: 500, projects: 358 },
  { label: "৯০.০০ লক্ষ টাকা", amountLakh: 90, projects: 88 },
  { label: "৪৫.০০ লক্ষ টাকা", amountLakh: 45, projects: 15 },
]
