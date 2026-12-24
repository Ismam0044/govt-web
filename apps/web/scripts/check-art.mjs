// Checks the background sketch art (packages/content/src/art.ts) before every build, so a
// file that breaks the public-website rules can never ship. Runs as `prebuild` and as
// `npm run check:art`. Empty slots pass.
//
// Rules (BD National Web Accessibility Guideline 2022 / WCAG 2.1, DESIGN.md):
//   - The file lives in public/art/ and is a PNG or SVG with transparency (it is used as a
//     mask; an opaque image would cover the page as a solid block).
//   - Decoration only (WCAG 1.4.5 images of text, F3): an SVG may not contain <text>.
//   - Safe: an SVG may not contain scripts, event handlers, <foreignObject> or remote links.
//   - Weight budget, for visitors on slow mobile connections.
//   - Credit and licence are recorded (copyright; never images from the old website).
import { Buffer } from "node:buffer"
import process from "node:process"
import { readFileSync, existsSync, statSync } from "node:fs"
import { fileURLToPath } from "node:url"
import path from "node:path"

const here = path.dirname(fileURLToPath(import.meta.url))
const publicDir = path.join(here, "..", "public")
const { ART, ART_SLOTS } = await import(new URL("../../../packages/content/src/art.ts", import.meta.url).href)

const BUDGET_KB = { village: 200, villageFooter: 200, cart: 200, birds: 40 }
const errors = []

for (const [id, slot] of Object.entries(ART)) {
  if (!slot) continue
  const where = `art.ts → ${id} (${ART_SLOTS[id]?.label ?? id})`
  if (!slot.credit?.trim() || !slot.licence?.trim()) errors.push(`${where}: credit and licence are required.`)
  if (slot.temporary)
    errors.push(`${where}: marked temporary (অস্থায়ী). Record the artist and their permission in credit/licence, then remove "temporary".`)
  if (!slot.src.startsWith("/art/")) {
    errors.push(`${where}: src must start with /art/ (file in apps/web/public/art/).`)
    continue
  }
  const file = path.join(publicDir, slot.src)
  if (!existsSync(file)) {
    errors.push(`${where}: file not found: apps/web/public${slot.src}`)
    continue
  }
  const kb = statSync(file).size / 1024
  const budget = BUDGET_KB[id] ?? 250
  if (kb > budget) errors.push(`${where}: ${kb.toFixed(0)} KB is over the ${budget} KB budget. Compress it (for example with TinyPNG or SVGO).`)

  const ext = path.extname(file).toLowerCase()
  const buf = readFileSync(file)
  if (ext === ".png") {
    const isPng = buf.subarray(1, 4).toString("latin1") === "PNG"
    const colourType = buf[25] // IHDR colour type: 4 grey+alpha, 6 RGBA, 3 palette (needs tRNS)
    const hasAlpha = colourType === 4 || colourType === 6 || (colourType === 3 && buf.includes(Buffer.from("tRNS")))
    if (!isPng) errors.push(`${where}: not a real PNG file.`)
    else if (!hasAlpha) errors.push(`${where}: the PNG has no transparency. Export lines on a transparent background (no white box).`)
  } else if (ext === ".svg") {
    const svg = buf.toString("utf8")
    if (/<text[\s>]/i.test(svg)) errors.push(`${where}: the SVG contains <text>. Decorative art may not carry words (WCAG 1.4.5).`)
    if (/<script|\son\w+\s*=|<foreignObject/i.test(svg)) errors.push(`${where}: the SVG contains scripts, event handlers or <foreignObject>.`)
    if (/(?:href|src)\s*=\s*["']\s*(?:https?:)?\/\//i.test(svg)) errors.push(`${where}: the SVG links to remote files. Embed everything in the file.`)
  } else {
    errors.push(`${where}: use a transparent .png or .svg (got ${ext || "no extension"}).`)
  }
}

if (errors.length) {
  console.error("Background art check failed (পটভূমির ছবি নিয়মে মেলেনি):\n- " + errors.join("\n- "))
  process.exit(1)
}
console.log("Background art check passed.")
