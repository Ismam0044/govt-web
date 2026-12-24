// bn.ts — Bangla numbers and dates (bangla-number-date-format skill, platform-apis.md).
// Rules kept from the skill:
// - bn-BD gives Bangla digits and lakh grouping; never localise values that go into
//   URLs, datetime attributes or JSON-LD (those stay ISO with Latin digits).
// - Dates are formatted in Asia/Dhaka so server and browser agree (no hydration flash,
//   Next "preventing-flash-before-hydration": a fixed time zone removes the mismatch).

const BN_DIGITS = "০১২৩৪৫৬৭৮৯"

export const toBnDigits = (s: string | number) =>
  String(s).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]!)

export const toLatinDigits = (s: string) =>
  s.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)))

const num = new Intl.NumberFormat("bn-BD")
export const bnNumber = (n: number) => num.format(n)

const dateLong = new Intl.DateTimeFormat("bn-BD", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Dhaka",
})
/** "2026-09-03" → "৩ সেপ্টেম্বর, ২০২৬" */
export const bnDate = (iso: string) => dateLong.format(new Date(iso + (iso.length === 10 ? "T00:00:00+06:00" : "")))

/** BD mobile to E.164 for tel: links ("০১৭১৫-১৭০৩৬৫" → "+8801715170365"). */
export const bdTel = (s: string) => {
  const d = toLatinDigits(s).replace(/\D/g, "")
  if (d.startsWith("880")) return "+" + d
  if (d.startsWith("0")) return "+88" + d
  return "+880" + d
}

/** True for a complete BD number (11-digit mobile 01…, or 0-prefixed land line of 10+ digits).
 *  Numbers printed incompletely on the source stay text, without a call link. */
export const isDialable = (s: string) => {
  const d = toLatinDigits(s).replace(/\D/g, "")
  return /^01\d{9}$/.test(d) || /^0[2-9]\d{8,9}$/.test(d)
}
