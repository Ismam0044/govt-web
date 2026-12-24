// JSON-LD (docs guides/json-ld.md): "<" is escaped so a string in the data can never
// close the script tag. Values stay ISO / Latin digits (bangla-number-date-format).
export function JsonLd({ data, nonce }: { data: Record<string, unknown>; nonce?: string }) {
  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
