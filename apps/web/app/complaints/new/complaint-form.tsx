"use client"

import Link from "next/link"
import { useActionState } from "react"
import { CheckCircle } from "@phosphor-icons/react"
import { Button } from "@workspace/ui/components/button"
import { toBnDigits } from "@workspace/ui/lib/bn"
import { CONSENT_VERSION } from "@workspace/content/schemas"
import { SERVICES } from "@workspace/content/data"
import { submitComplaint, type FormResult } from "@/app/actions"
import { ErrorSummary, Field, Honeypot, StepHeading, inputCls } from "@/components/forms/form-bits"

const CATEGORIES = [
  ["service-delay", "সেবা পেতে দেরি"],
  ["harassment", "হয়রানি বা অসৌজন্যমূলক আচরণ"],
  ["corruption", "ঘুষ বা দুর্নীতি"],
  ["infrastructure", "রাস্তা, সেতু বা ভবনের সমস্যা"],
  ["bungalow", "ডাকবাংলো সংক্রান্ত"],
  ["other", "অন্যান্য"],
] as const

const LABELS: Record<string, string> = {
  category: "অভিযোগের ধরন",
  subject: "বিষয়",
  details: "বিস্তারিত",
  name: "নাম",
  mobile: "মোবাইল নম্বর",
  email: "ই-মেইল",
  consent: "সম্মতি",
}

export function ComplaintForm({ service }: { service?: string }) {
  const [state, action, pending] = useActionState<FormResult, FormData>(submitComplaint, { status: "idle" })

  if (state.status === "ok") {
    return (
      <div role="status" className="relative">
        <CheckCircle aria-hidden weight="fill" className="size-10 text-green" />
        <h2 className="mt-3 font-display text-h2 font-semibold">অভিযোগ গৃহীত হয়েছে</h2>
        <p className="mt-2 text-lead">আপনার ট্র্যাকিং নম্বর:</p>
        <p className="mt-2 inline-block rounded-card bg-green-tint px-5 py-3 font-display text-h2 font-semibold text-green-deep" lang="en">{state.code}</p>
        <p className="mt-2 text-small text-ink-muted">({toBnDigits(state.code)}) — নম্বরটি লিখে রাখুন। মোবাইলে এসএমএস-ও পাঠানো হবে।</p>
        <p className="mt-4 measure">
          দায়িত্বপ্রাপ্ত কর্মকর্তা আপনার অভিযোগ দেখে যোগাযোগ করবেন। অবস্থা জানতে{" "}
          <Link href="/track" className="text-green underline">আবেদনের অবস্থা</Link> পাতায় নম্বরটি দিন।
        </p>
      </div>
    )
  }

  const errors = state.status === "error" ? state.errors : undefined
  const v = state.status === "error" ? state.values : {}

  return (
    <form action={action} noValidate className="relative space-y-10">
      <ErrorSummary message={state.status === "error" ? state.message : undefined} errors={errors} labels={LABELS} />
      <Honeypot />

      <fieldset className="space-y-6">
        <StepHeading n={1} total={3}>কী নিয়ে অভিযোগ?</StepHeading>
        <div id="f-category" role="radiogroup" aria-labelledby="cat-label" aria-describedby={errors?.category ? "cat-err" : undefined} className="space-y-2">
          <p id="cat-label" className="font-semibold">{LABELS.category}</p>
          {errors?.category ? <p id="cat-err" className="text-small font-medium text-red">{errors.category[0]}</p> : null}
          <div className="grid gap-2 sm:grid-cols-2">
            {CATEGORIES.map(([val, l]) => (
              <label key={val} className="flex min-h-[3.25rem] cursor-pointer items-center gap-3 rounded-xl border border-input bg-surface px-4 py-2 transition-colors hover:border-ink-muted/50 has-[:checked]:border-green has-[:checked]:bg-green-tint has-[:checked]:font-medium">
                <input type="radio" name="category" value={val} defaultChecked={v.category === val} className="size-6 shrink-0 accent-[var(--green)]" />
                {l}
              </label>
            ))}
          </div>
        </div>
        <Field name="service" label="কোন সেবা নিয়ে?" optional errors={errors}>
          {(a) => (
            <select {...a} name="service" defaultValue={v.service ?? service ?? ""} className={inputCls}>
              <option value="">— বেছে নিন —</option>
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.slug}>{s.title}</option>
              ))}
            </select>
          )}
        </Field>
      </fieldset>

      <hr className="border-hairline" />
      <fieldset className="space-y-6">
        <StepHeading n={2} total={3}>কী ঘটেছে?</StepHeading>
        <Field name="subject" label={LABELS.subject!} hint="এক লাইনে লিখুন" errors={errors}>
          {(a) => <input {...a} name="subject" defaultValue={v.subject} maxLength={120} className={inputCls} />}
        </Field>
        <Field name="details" label={LABELS.details!} hint="কবে, কোথায়, কার কাছে গিয়েছিলেন এবং কী হয়েছে। অন্তত ২০ অক্ষর।" errors={errors}>
          {(a) => <textarea {...a} name="details" defaultValue={v.details} rows={7} maxLength={3000} className={inputCls + " py-3"} />}
        </Field>
      </fieldset>

      <hr className="border-hairline" />
      <fieldset className="space-y-6">
        <StepHeading n={3} total={3}>আপনার পরিচয়</StepHeading>
                <Field name="name" label={LABELS.name!} errors={errors}>
          {(a) => <input {...a} name="name" defaultValue={v.name} autoComplete="name" maxLength={80} className={inputCls} />}
        </Field>
        <Field name="mobile" label={LABELS.mobile!} hint="বাংলা বা ইংরেজি অঙ্কে লিখতে পারেন" errors={errors}>
          {(a) => <input {...a} name="mobile" defaultValue={v.mobile} type="tel" inputMode="tel" autoComplete="tel" maxLength={16} className={inputCls + " max-w-xs"} />}
        </Field>
        <Field name="email" label={LABELS.email!} optional errors={errors}>
          {(a) => <input {...a} name="email" defaultValue={v.email} type="email" autoComplete="email" maxLength={120} lang="en" className={inputCls + " max-w-md"} />}
        </Field>
        <div id="f-consent" className={errors?.consent ? "border-l-4 border-red pl-4" : ""}>
          {errors?.consent ? <p className="mb-2 text-small font-medium text-red">{errors.consent[0]}</p> : null}
          <label className="flex items-start gap-3">
            <input type="checkbox" name="consent" value={CONSENT_VERSION} className="mt-1 size-6 shrink-0 accent-[var(--green)]" />
            <span>
              আমি সম্মতি দিচ্ছি যে আমার দেওয়া তথ্য এই অভিযোগ নিষ্পত্তির জন্য জেলা পরিষদ ব্যবহার করবে।{" "}
              <Link href="/privacy" className="text-green underline">গোপনীয়তা নীতি</Link>
            </span>
          </label>
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center gap-4 border-t border-hairline pt-8">
        <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto sm:min-w-56">
          {pending ? "জমা হচ্ছে…" : "অভিযোগ জমা দিন"}
        </Button>
        <p className="text-small text-ink-muted">জমা দেওয়ার পর একটি ট্র্যাকিং নম্বর পাবেন।</p>
      </div>
    </form>
  )
}
