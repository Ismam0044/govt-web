"use client"
// যোগাযোগ form: the old site's page-255 form (name, email, subject, message, send),
// rebuilt with the shared form parts: server validation, error summary, honeypot, consent.

import Link from "next/link"
import { useActionState } from "react"
import { CheckCircle, PaperPlaneTilt } from "@phosphor-icons/react"
import { CONSENT_VERSION } from "@workspace/content/schemas"
import { submitContact, type FormResult } from "@/app/actions"
import { ErrorSummary, Field, Honeypot, inputCls } from "@/components/forms/form-bits"
import { pill } from "@/components/site/kit"

const LABELS: Record<string, string> = {
  name: "নাম",
  email: "ই-মেইল",
  subject: "বিষয়",
  message: "বার্তা",
  consent: "সম্মতি",
}

export function ContactForm() {
  const [state, action, pending] = useActionState<FormResult, FormData>(submitContact, { status: "idle" })

  if (state.status === "ok") {
    return (
      <div role="status">
        <CheckCircle aria-hidden weight="fill" className="size-10 text-green" />
        <p className="mt-3 font-display text-h3 font-semibold">বার্তা পাঠানো হয়েছে</p>
        <p className="mt-2 text-ink-muted">আপনার দেওয়া ই-মেইল ঠিকানায় উত্তর দেওয়া হবে।</p>
      </div>
    )
  }

  const errors = state.status === "error" ? state.errors : undefined
  const v = state.status === "error" ? state.values : {}

  return (
    <form action={action} noValidate className="relative space-y-6">
      <ErrorSummary message={state.status === "error" ? state.message : undefined} errors={errors} labels={LABELS} />
      <Honeypot />
      <div className="grid gap-6 md:grid-cols-2">
        <Field name="name" label={LABELS.name!} errors={errors}>
          {(a) => <input {...a} name="name" defaultValue={v.name} autoComplete="name" maxLength={80} required className={inputCls} />}
        </Field>
        <Field name="email" label={LABELS.email!} errors={errors}>
          {(a) => <input {...a} name="email" defaultValue={v.email} type="email" autoComplete="email" maxLength={120} required lang="en" className={inputCls} />}
        </Field>
      </div>
      <Field name="subject" label={LABELS.subject!} optional errors={errors}>
        {(a) => <input {...a} name="subject" defaultValue={v.subject} maxLength={120} className={inputCls} />}
      </Field>
      <Field name="message" label={LABELS.message!} optional errors={errors}>
        {(a) => <textarea {...a} name="message" defaultValue={v.message} rows={6} maxLength={2000} className={inputCls + " py-3"} />}
      </Field>
      <div id="f-consent" className={errors?.consent ? "border-l-4 border-red pl-4" : ""}>
        {errors?.consent ? <p className="mb-2 text-small font-medium text-red">{errors.consent[0]}</p> : null}
        <label className="flex items-start gap-3">
          <input type="checkbox" name="consent" value={CONSENT_VERSION} className="mt-1 size-6 shrink-0 accent-[var(--green)]" />
          <span>
            আমি সম্মতি দিচ্ছি যে উত্তর দেওয়ার জন্য জেলা পরিষদ আমার দেওয়া তথ্য ব্যবহার করবে।{" "}
            <Link href="/privacy" className="text-green underline">গোপনীয়তা নীতি</Link>
          </span>
        </label>
      </div>
      <button type="submit" disabled={pending} className={`${pill.primary} w-full disabled:opacity-60 sm:w-auto`}>
        <PaperPlaneTilt aria-hidden /> {pending ? "পাঠানো হচ্ছে…" : "পাঠান"}
      </button>
    </form>
  )
}
