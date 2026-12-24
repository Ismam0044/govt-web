"use client"

import { useActionState } from "react"
import { Check, Circle, CircleNotch } from "@phosphor-icons/react"
import { Button } from "@workspace/ui/components/button"
import { bnDate } from "@workspace/ui/lib/bn"
import { cx } from "@workspace/ui/lib/cx"
import { lookupTracking, type TrackResult } from "@/app/actions"
import { Field, inputCls } from "@/components/forms/form-bits"

export function TrackForm() {
  const [state, action, pending] = useActionState<TrackResult, FormData>(lookupTracking, { status: "idle" })
  const errors = state.status === "error" ? state.errors : undefined

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <form action={action} noValidate className="space-y-5 self-start rounded-card border border-hairline bg-surface p-6 shadow-card md:p-8">
        <h2 className="font-display text-h3 font-semibold">নম্বর দিয়ে খুঁজুন</h2>
        <Field name="code" label="ট্র্যাকিং নম্বর" hint="যেমন: ZPT-২০২৬-০০০১২৩" errors={errors}>
          {(a) => <input {...a} name="code" autoComplete="off" maxLength={20} className={inputCls} />}
        </Field>
        <Field name="mobileLast4" label="মোবাইল নম্বরের শেষ ৪ অঙ্ক" hint="আবেদনে যে নম্বর দিয়েছিলেন" errors={errors}>
          {(a) => <input {...a} name="mobileLast4" inputMode="numeric" maxLength={4} className={inputCls + " max-w-[10rem]"} />}
        </Field>
        <Button type="submit" size="lg" disabled={pending} className="w-full">{pending ? "খোঁজা হচ্ছে…" : "অবস্থা দেখুন"}</Button>
        {state.status === "error" && !errors ? <p role="alert" className="font-medium text-red">{state.message}</p> : null}
        <p className="rounded-xl bg-surface-2 p-3 text-small text-ink-muted">নমুনা দেখতে: <span lang="en">ZPT-2026-000123</span>, শেষ ৪ অঙ্ক <span lang="en">9911</span></p>
      </form>

      <div aria-live="polite">
        {state.status === "found" ? (
          <section aria-labelledby="track-h" className="rounded-card border border-hairline bg-surface p-6 shadow-card md:p-8">
            <p className="inline-block rounded-btn bg-green-tint px-3 py-0.5 text-small font-semibold text-green-deep" lang="en">{state.code}</p>
            <h2 id="track-h" className="mt-3 font-display text-h3 font-semibold">{state.kind}: {state.subject}</h2>
            <ol className="mt-6">
              {state.steps.map((s, i) => (
                <li key={s.label} className="relative grid grid-cols-[2.25rem_1fr] gap-4 pb-7 last:pb-0">
                  {i < state.steps.length - 1 ? (
                    <span aria-hidden className={cx("absolute top-9 bottom-0 left-[1.0625rem] border-l-2", s.done ? "border-green" : "border-dashed border-hairline")} />
                  ) : null}
                  <span
                    className={cx(
                      "grid size-9 place-items-center rounded-btn",
                      s.done ? "bg-green text-on-green" : s.current ? "border-2 border-gold bg-gold-tint text-gold-ink" : "border-2 border-hairline text-ink-muted"
                    )}
                  >
                    {s.done ? <Check aria-hidden weight="bold" /> : s.current ? <CircleNotch aria-hidden weight="bold" /> : <Circle aria-hidden />}
                  </span>
                  <div className="pt-1">
                    <p className={cx("font-semibold", !s.done && !s.current && "text-ink-muted")}>
                      {s.label}
                      <span className="sr-only">{s.done ? " — সম্পন্ন" : s.current ? " — চলমান" : " — বাকি"}</span>
                    </p>
                    {s.date ? <p className="text-small text-ink-muted"><time dateTime={s.date}>{bnDate(s.date)}</time></p> : null}
                    {s.note ? <p className="text-small text-ink-muted">{s.note}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : (
          <div className="grid h-full min-h-64 place-items-center rounded-card border-2 border-dashed border-hairline p-8 text-center text-ink-muted">
            ট্র্যাকিং নম্বর দিলে এখানে আবেদন বা অভিযোগের প্রতিটি ধাপ দেখা যাবে।
          </div>
        )}
      </div>
    </div>
  )
}
