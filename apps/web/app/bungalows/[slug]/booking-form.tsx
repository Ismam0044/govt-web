"use client"

import Link from "next/link"
import { useActionState, useState } from "react"
import { CheckCircle } from "@phosphor-icons/react"
import { Button } from "@workspace/ui/components/button"
import { toBnDigits } from "@workspace/ui/lib/bn"
import { CONSENT_VERSION } from "@workspace/content/schemas"
import { submitBungalowRequest, type FormResult } from "@/app/actions"
import { DateInput, ErrorSummary, Field, Honeypot, inputCls } from "@/components/forms/form-bits"

const LABELS: Record<string, string> = {
  checkIn: "আসার তারিখ",
  checkOut: "চলে যাওয়ার তারিখ",
  guests: "অতিথির সংখ্যা",
  purpose: "উদ্দেশ্য",
  name: "নাম",
  mobile: "মোবাইল নম্বর",
  consent: "সম্মতি",
}

export function BookingForm({ bungalow, name }: { bungalow: string; name: string }) {
  const [state, action, pending] = useActionState<FormResult, FormData>(submitBungalowRequest, { status: "idle" })
  // The leaving date can never be before the arrival date (reduce input errors, WCAG 3.3.4).
  const [checkIn, setCheckIn] = useState("")

  if (state.status === "ok") {
    return (
      <div role="status" className="rounded-2xl bg-green-tint p-6">
        <CheckCircle aria-hidden weight="fill" className="size-8 text-green" />
        <h3 className="mt-2 text-h3">অনুরোধ পাঠানো হয়েছে</h3>
        <p className="mt-1">ট্র্যাকিং নম্বর: <strong lang="en">{state.code}</strong> ({toBnDigits(state.code)})</p>
        <p className="mt-2 text-small text-ink-muted">কক্ষ খালি থাকলে দপ্তর থেকে ফোনে নিশ্চিত করা হবে। অনুরোধ পাঠালেই কক্ষ সংরক্ষিত হয় না।</p>
        <Link href="/track" className="mt-3 inline-block text-green underline">অবস্থা দেখুন</Link>
      </div>
    )
  }

  const errors = state.status === "error" ? state.errors : undefined
  const v = state.status === "error" ? state.values : {}
  const today = new Date().toISOString().slice(0, 10)

  return (
    <form action={action} noValidate className="relative space-y-5">
      <ErrorSummary message={state.status === "error" ? state.message : undefined} errors={errors} labels={LABELS} />
      <Honeypot />
      <input type="hidden" name="bungalow" value={bungalow} />
      <p className="text-small text-ink-muted">{name}-এ থাকার অনুরোধ</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="checkIn" label={LABELS.checkIn!} errors={errors}>
          {(a) => <DateInput a={a} name="checkIn" min={today} defaultValue={v.checkIn} onValue={setCheckIn} />}
        </Field>
        <Field name="checkOut" label={LABELS.checkOut!} errors={errors}>
          {(a) => <DateInput a={a} name="checkOut" min={checkIn || v.checkIn || today} defaultValue={v.checkOut} />}
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="guests" label={LABELS.guests!} errors={errors}>
          {(a) => <input {...a} name="guests" type="number" min={1} max={12} inputMode="numeric" defaultValue={v.guests ?? "1"} className={inputCls} />}
        </Field>
        <Field name="purpose" label={LABELS.purpose!} errors={errors}>
          {(a) => (
            <select {...a} name="purpose" defaultValue={v.purpose ?? ""} className={inputCls}>
              <option value="">— বেছে নিন —</option>
              <option value="official">সরকারি কাজে</option>
              <option value="private">ব্যক্তিগত</option>
            </select>
          )}
        </Field>
      </div>
      <Field name="name" label={LABELS.name!} errors={errors}>
        {(a) => <input {...a} name="name" autoComplete="name" maxLength={80} defaultValue={v.name} className={inputCls} />}
      </Field>
      <Field name="mobile" label={LABELS.mobile!} errors={errors}>
        {(a) => <input {...a} name="mobile" type="tel" autoComplete="tel" maxLength={16} defaultValue={v.mobile} className={inputCls} />}
      </Field>
      <div id="f-consent">
        {errors?.consent ? <p className="mb-2 text-small font-medium text-red">{errors.consent[0]}</p> : null}
        <label className="flex items-start gap-3 text-small">
          <input type="checkbox" name="consent" value={CONSENT_VERSION} className="mt-0.5 size-6 shrink-0 accent-[var(--green)]" />
          <span>অনুরোধ নিষ্পত্তির জন্য আমার তথ্য ব্যবহারে সম্মতি দিচ্ছি। <Link href="/privacy" className="text-green underline">গোপনীয়তা নীতি</Link></span>
        </label>
      </div>
      <Button type="submit" size="lg" disabled={pending} className="w-full">{pending ? "পাঠানো হচ্ছে…" : "অনুরোধ পাঠান"}</Button>
    </form>
  )
}
