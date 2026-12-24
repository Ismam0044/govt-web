"use client"
// Small form parts shared by every public form. Native inputs, so the forms work
// before JavaScript loads (progressive enhancement; Next forms guide). Each field
// wires its hint and error with aria-describedby and aria-invalid.

import { useEffect, useRef, useState } from "react"
import { WarningCircle } from "@phosphor-icons/react"
import { cx } from "@workspace/ui/lib/cx"

export type Errors = Record<string, string[] | undefined> | undefined

export function ErrorSummary({ message, errors, labels }: { message?: string; errors: Errors; labels: Record<string, string> }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (message) ref.current?.focus()
  }, [message, errors])
  if (!message) return null
  const keys = Object.keys(errors ?? {}).filter((k) => errors?.[k]?.length)
  return (
    <div ref={ref} tabIndex={-1} role="alert" className="mb-8 rounded-card border-2 border-red bg-red-tint/40 p-5">
      <p className="flex items-center gap-2 font-semibold text-red">
        <WarningCircle aria-hidden weight="fill" className="size-5" /> {message}
      </p>
      {keys.length ? (
        <ul className="mt-2 list-disc pl-6">
          {keys.map((k) => (
            <li key={k}>
              <a href={`#f-${k}`} className="text-red underline">
                {labels[k] ?? k}: {errors![k]![0]}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export function Field({
  name,
  label,
  hint,
  errors,
  children,
  optional,
}: {
  name: string
  label: string
  hint?: string
  errors: Errors
  optional?: boolean
  children: (a: { id: string; "aria-describedby"?: string; "aria-invalid"?: boolean }) => React.ReactNode
}) {
  const id = `f-${name}`
  const err = errors?.[name]?.[0]
  const describedBy = [hint ? `${id}-hint` : null, err ? `${id}-err` : null].filter(Boolean).join(" ") || undefined
  return (
    <div className={cx("space-y-2", err && "border-l-4 border-red pl-4")}>
      <label htmlFor={id} className="block font-semibold">
        {label} {optional ? <span className="font-normal text-ink-muted">(ঐচ্ছিক)</span> : null}
      </label>
      {hint ? <p id={`${id}-hint`} className="text-small text-ink-muted">{hint}</p> : null}
      {err ? (
        <p id={`${id}-err`} className="flex items-center gap-1.5 text-small font-medium text-red">
          <WarningCircle aria-hidden weight="fill" /> {err}
        </p>
      ) : null}
      {children({ id, "aria-describedby": describedBy, "aria-invalid": err ? true : undefined })}
    </div>
  )
}

const BN_DAY = new Intl.DateTimeFormat("bn-BD", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" })

/** Native date picker plus a Bangla read-out (v7). The picker's own format follows the device
 *  language (often mm/dd/yyyy), so the chosen date is repeated in Bangla right under it and
 *  announced politely (WCAG 3.3.2 labels and instructions, 4.1.3 status messages). */
export function DateInput({
  a,
  name,
  min,
  defaultValue,
  onValue,
}: {
  a: { id: string; "aria-describedby"?: string; "aria-invalid"?: boolean }
  name: string
  min?: string
  defaultValue?: string
  onValue?: (v: string) => void
}) {
  const [v, setV] = useState(defaultValue ?? "")
  const outId = `${a.id}-bn`
  const read = v ? BN_DAY.format(new Date(v + "T00:00:00+06:00")) : ""
  return (
    <>
      <input
        {...a}
        aria-describedby={[a["aria-describedby"], outId].filter(Boolean).join(" ")}
        name={name}
        type="date"
        min={min}
        defaultValue={defaultValue}
        onChange={(e) => {
          setV(e.target.value)
          onValue?.(e.target.value)
        }}
        className={inputCls}
      />
      <p id={outId} aria-live="polite" className="text-small text-ink-muted">
        {read ? <>বেছে নেওয়া তারিখ: <strong className="font-semibold text-ink">{read}</strong></> : <>ক্যালেন্ডার থেকে তারিখ বেছে নিন (দিন/মাস/বছর)</>}
      </p>
    </>
  )
}

export const inputCls =
  "block min-h-[3.25rem] w-full rounded-xl border border-input bg-surface px-4 py-2 text-body text-ink shadow-[0_1px_2px_rgb(16_32_24/0.04)] transition-[border-color,box-shadow] placeholder:text-ink-muted/70 hover:border-ink-muted/50 focus-visible:border-green focus-visible:shadow-[0_0_0_4px_var(--green-tint)] focus-visible:outline-none aria-[invalid=true]:border-red"

/** Hidden from people and assistive tech; bots fill it. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        ওয়েবসাইট <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  )
}

export function StepHeading({ n, total, children }: { n: number; total: number; children: React.ReactNode }) {
  const f = new Intl.NumberFormat("bn-BD")
  return (
    <legend className="mb-6 flex items-center gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-btn bg-green-tint font-display text-h4 font-bold text-green-deep">{f.format(n)}</span>
      <span>
        <span className="block font-display text-h3 font-semibold">{children}</span>
        <span className="text-small text-ink-muted">ধাপ {f.format(n)} / {f.format(total)}</span>
      </span>
    </legend>
  )
}
