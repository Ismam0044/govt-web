// Stops the production build while a temporary (unlicensed) photo is still in the media
// manifest, so a stand-in can never be published by accident. Runs as part of `prebuild`.
import process from "node:process"
import { MEDIA } from "../../../packages/content/src/media-manifest.ts"

const temp = Object.entries(MEDIA).filter(([, a]) => a?.temporary)
if (temp.length) {
  console.error("\n✖ Temporary photos are still in use (packages/content/src/media-manifest.ts):")
  for (const [id, a] of temp) console.error(`   - ${id}: ${a.src} (${a.credit.source})`)
  console.error("  অস্থায়ী ছবি এখনো আছে। প্রকাশের আগে লাইসেন্সকৃত ছবি দিন (কমপক্ষে 1600 × 1000 px)।\n")
  process.exit(1)
}
console.log("Media check passed.")
