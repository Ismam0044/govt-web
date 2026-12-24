// schemas.ts — one Zod schema per form, shared by the browser and the server
// (shadcn Field + Zod pattern, PLAN §18). The server ALWAYS re-validates; the client
// check is only for fast feedback. Messages are in Bangla.
//
// Security rules applied (GRC skill / mcp-for-blender guard patterns):
// - every string has a max length (no unbounded input)
// - phone numbers are normalised from Bangla or Latin digits, then pattern-checked
// - a honeypot field ("website") must stay empty
// - consent is explicit and versioned

import { z } from "zod"

const BN = "০১২৩৪৫৬৭৮৯"
const latin = (s: string) => s.replace(/[০-৯]/g, (d) => String(BN.indexOf(d)))

export const bdMobile = z
  .string()
  .trim()
  .transform((s) => latin(s).replace(/[\s-]/g, "").replace(/^\+?88/, ""))
  .pipe(z.string().regex(/^01[3-9]\d{8}$/, "সঠিক মোবাইল নম্বর দিন (যেমন ০১৭১২-৩৪৫৬৭৮)"))

const text = (min: number, max: number, label: string) =>
  z
    .string()
    .trim()
    .min(min, `${label} লিখুন`)
    .max(max, `${label} সর্বোচ্চ ${max.toLocaleString("bn-BD")} অক্ষর`)

export const CONSENT_VERSION = "2026-12-v1"

const honeypot = z.string().max(0).optional()

export const complaintSchema = z.object({
  category: z.enum(["service-delay", "harassment", "corruption", "infrastructure", "bungalow", "other"], {
    error: "অভিযোগের ধরন বেছে নিন",
  }),
  service: z.string().max(60).optional(),
  subject: text(5, 120, "বিষয়"),
  details: text(20, 3000, "বিস্তারিত"),
  name: text(2, 80, "নাম"),
  mobile: bdMobile,
  email: z.union([z.literal(""), z.email("সঠিক ই-মেইল দিন").max(120)]).optional(),
  anonymousToPublic: z.boolean().default(true),
  consent: z.literal(CONSENT_VERSION, { error: "তথ্য ব্যবহারের সম্মতি দিন" }),
  website: honeypot,
})
export type ComplaintInput = z.infer<typeof complaintSchema>

export const bungalowRequestSchema = z
  .object({
    bungalow: z.string().max(40),
    checkIn: z.iso.date("তারিখ দিন"),
    checkOut: z.iso.date("তারিখ দিন"),
    guests: z.coerce.number().int().min(1, "অন্তত ১ জন").max(12, "সর্বোচ্চ ১২ জন"),
    purpose: z.enum(["official", "private"], { error: "উদ্দেশ্য বেছে নিন" }),
    name: text(2, 80, "নাম"),
    mobile: bdMobile,
    note: z.string().trim().max(500).optional(),
    consent: z.literal(CONSENT_VERSION, { error: "তথ্য ব্যবহারের সম্মতি দিন" }),
    website: honeypot,
  })
  .refine((v) => v.checkOut > v.checkIn, { path: ["checkOut"], message: "চলে যাওয়ার তারিখ আসার তারিখের পরে হবে" })
export type BungalowRequestInput = z.infer<typeof bungalowRequestSchema>

/** Contact form: the same four fields as the old site's form on page 255 (Contact Form 7:
 *  name and email required, subject optional, message optional up to 2000 characters). */
export const contactSchema = z.object({
  name: text(2, 80, "নাম"),
  email: z.email("সঠিক ই-মেইল দিন").max(120, "ই-মেইল সর্বোচ্চ ১২০ অক্ষর"),
  subject: z.string().trim().max(120, "বিষয় সর্বোচ্চ ১২০ অক্ষর").optional(),
  message: z.string().trim().max(2000, "বার্তা সর্বোচ্চ ২,০০০ অক্ষর").optional(),
  consent: z.literal(CONSENT_VERSION, { error: "তথ্য ব্যবহারের সম্মতি দিন" }),
  website: honeypot,
})
export type ContactInput = z.infer<typeof contactSchema>

/** Tracking numbers: ZPT-YYYY-NNNNNN (Latin digits, also accepted in Bangla). */
export const trackingSchema = z.object({
  code: z
    .string()
    .trim()
    .transform((s) => latin(s).toUpperCase().replace(/\s/g, ""))
    .pipe(z.string().regex(/^ZPT-\d{4}-\d{6}$/, "ট্র্যাকিং নম্বরটি ZPT-২০২৬-০০০১২৩ ধরনের হবে")),
  mobileLast4: z
    .string()
    .trim()
    .transform(latin)
    .pipe(z.string().regex(/^\d{4}$/, "মোবাইল নম্বরের শেষ ৪ অঙ্ক দিন")),
})
