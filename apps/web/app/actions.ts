"use server"
// Server functions for the public forms (Next docs guides/forms.md: validate on the
// server with safeParse, return field errors to useActionState).
//
// PHASE 1 DESIGN SAMPLE: nothing is stored yet. Phase 2 wires these to the Express API
// (MongoDB, audit log, rate limit per IP and per mobile, SMS receipt). The shapes of the
// inputs and results below are final.

import { randomInt } from "node:crypto"
import { z } from "zod"
import { bungalowRequestSchema, complaintSchema, contactSchema, trackingSchema } from "@workspace/content/schemas"

export type FormResult =
  | { status: "idle" }
  | { status: "error"; errors: Record<string, string[] | undefined>; message: string; values: Record<string, string> }
  | { status: "ok"; code: string }

const trackingCode = () => `ZPT-${new Date().getFullYear()}-${String(randomInt(0, 1_000_000)).padStart(6, "0")}`

/** Echo back what the visitor typed (never the honeypot or consent) so a failed submit keeps their input. */
function echo(raw: Record<string, unknown>) {
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(raw)) if (typeof v === "string" && k !== "website" && k !== "consent") out[k] = v.slice(0, 3000)
  return out
}

function read(formData: FormData, keys: string[]) {
  const out: Record<string, unknown> = {}
  for (const k of keys) {
    const v = formData.get(k)
    out[k] = typeof v === "string" ? v : undefined
  }
  return out
}

export async function submitComplaint(_prev: FormResult, formData: FormData): Promise<FormResult> {
  const raw = read(formData, ["category", "service", "subject", "details", "name", "mobile", "email", "consent", "website"])
  // Honeypot filled: answer like a success so bots learn nothing; nothing is recorded.
  if (raw.website) return { status: "ok", code: trackingCode() }
  const parsed = complaintSchema.safeParse({ ...raw, anonymousToPublic: formData.get("anonymousToPublic") === "on" })
  if (!parsed.success) {
    return { status: "error", errors: z.flattenError(parsed.error).fieldErrors, message: "ফরমে কিছু ভুল আছে। নিচের লাল চিহ্নিত ঘরগুলো ঠিক করুন।", values: echo(raw) }
  }
  return { status: "ok", code: trackingCode() }
}

export async function submitBungalowRequest(_prev: FormResult, formData: FormData): Promise<FormResult> {
  if (formData.get("website")) return { status: "ok", code: trackingCode() }
  const raw = read(formData, ["bungalow", "checkIn", "checkOut", "guests", "purpose", "name", "mobile", "note", "consent", "website"])
  const parsed = bungalowRequestSchema.safeParse(raw)
  if (!parsed.success) {
    return { status: "error", errors: z.flattenError(parsed.error).fieldErrors, message: "ফরমে কিছু ভুল আছে। নিচের লাল চিহ্নিত ঘরগুলো ঠিক করুন।", values: echo(raw) }
  }
  return { status: "ok", code: trackingCode() }
}

/** Contact message: no tracking number (the old form had none); the office replies by e-mail. */
export async function submitContact(_prev: FormResult, formData: FormData): Promise<FormResult> {
  if (formData.get("website")) return { status: "ok", code: "" }
  const raw = read(formData, ["name", "email", "subject", "message", "consent", "website"])
  const parsed = contactSchema.safeParse(raw)
  if (!parsed.success) {
    return { status: "error", errors: z.flattenError(parsed.error).fieldErrors, message: "ফরমে কিছু ভুল আছে। নিচের লাল চিহ্নিত ঘরগুলো ঠিক করুন।", values: echo(raw) }
  }
  return { status: "ok", code: "" }
}

export type TrackStep = { label: string; date?: string; done: boolean; current?: boolean; note?: string }
export type TrackResult =
  | { status: "idle" }
  | { status: "error"; message: string; errors?: Record<string, string[] | undefined> }
  | { status: "found"; code: string; kind: string; subject: string; steps: TrackStep[] }

// One sample record so the tracker can be reviewed. Wrong code or wrong last-4 give the
// SAME message, so the form cannot be used to discover which codes exist.
const SAMPLE = {
  code: "ZPT-2026-000123",
  last4: "9911",
  kind: "অভিযোগ",
  subject: "ডাকবাংলো বুকিংয়ের উত্তর পাওয়া যায়নি",
  steps: [
    { label: "অভিযোগ গৃহীত", date: "2026-12-14", done: true },
    { label: "দায়িত্বপ্রাপ্ত কর্মকর্তার কাছে পাঠানো হয়েছে", date: "2026-12-15", done: true, note: "নির্বাহী কর্মকর্তা" },
    { label: "তদন্ত চলছে", date: "2026-12-18", done: false, current: true },
    { label: "নিষ্পত্তি ও জবাব", done: false },
  ] satisfies TrackStep[],
}

export async function lookupTracking(_prev: TrackResult, formData: FormData): Promise<TrackResult> {
  const parsed = trackingSchema.safeParse(read(formData, ["code", "mobileLast4"]))
  if (!parsed.success) {
    return { status: "error", message: "তথ্যগুলো ঠিকভাবে লিখুন।", errors: z.flattenError(parsed.error).fieldErrors }
  }
  const { code, mobileLast4 } = parsed.data
  if (code === SAMPLE.code && mobileLast4 === SAMPLE.last4) {
    return { status: "found", code, kind: SAMPLE.kind, subject: SAMPLE.subject, steps: SAMPLE.steps }
  }
  return { status: "error", message: "এই ট্র্যাকিং নম্বর ও মোবাইল নম্বরের মিল পাওয়া যায়নি। আবার দেখে লিখুন।" }
}
