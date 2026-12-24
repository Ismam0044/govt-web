// MediaSlot — every photo or video position on the site goes through this.
// Filled (an entry in media-manifest.ts): renders MediaFrame or SlotVideo.
// Empty (v7, "designed fallback"): a soft green wash with the traced Gram Bangla village once along
// the bottom and one icon that says what will be here (a person, a building, a bungalow…), so a
// page waiting for photos still looks finished instead of showing grey boxes.
// Decorative and silent to screen readers (WCAG 1.1.1: the slot carries no information; the
// card text around it does). No text sits on the sketch, so it never touches text contrast.
// On the /design sheet only (label prop), outside production or with SHOW_MEDIA_SLOTS=1, a small
// chip names the slot, its shape and recommended size for the photo brief. Public pages stay clean.

import type { CSSProperties } from "react"
import type { Icon } from "@phosphor-icons/react"
import { Buildings, House, ImageSquare, MapTrifold, Mountains, User, VideoCamera } from "@phosphor-icons/react/ssr"
import { cn } from "@workspace/ui/lib/utils"
import { MEDIA_SLOTS, type SlotId } from "@workspace/content/media-slots"
import { MEDIA } from "@workspace/content/media-manifest"
import { ART } from "@workspace/content/art"
import { MediaFrame } from "./media-frame"
import { SlotVideo } from "./slot-video"

const SHOW_LABELS = process.env.NODE_ENV !== "production" || process.env.SHOW_MEDIA_SLOTS === "1"

/** What the empty slot will hold, as an icon. */
function iconFor(id: string, kind: string): Icon {
  if (id.startsWith("leader-") || id.startsWith("person-")) return User
  if (id.startsWith("bungalow-") || id === "service-bungalow") return House
  if (id === "about-office" || id === "service-licence") return Buildings
  if (id === "district-article") return MapTrifold
  if (id === "home-hero") return Mountains
  return kind === "image" ? ImageSquare : VideoCamera
}

// The village drawn once, centred along the foot (v8.2: no repeating strip).
const horizon = ART.village ? ({ "--art": `url("${ART.village.src}")` } as CSSProperties) : undefined

/** The designed empty state on its own, for places that have no slot id (e.g. a vacant post). */
export function SlotFallback({ icon: I = ImageSquare, className }: { icon?: Icon; className?: string }) {
  return (
    <div aria-hidden className={cn("slot-fallback absolute inset-0", className)}>
      {horizon ? <span className="slot-fallback-art" style={horizon} /> : null}
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid size-14 place-items-center bg-brand-green text-white">
          <I weight="fill" className="size-7" />
        </span>
      </span>
    </div>
  )
}

export function MediaSlot({
  id,
  className,
  sizes,
  priority,
  fill = false,
  label = false,
  tone,
  quiet,
}: {
  id: SlotId
  className?: string
  sizes?: string
  priority?: boolean
  /** Fill the parent instead of keeping the slot's own ratio (e.g. a full-bleed hero). */
  fill?: boolean
  /** Show the design-review chip when empty (the /design sheet passes this). */
  label?: boolean
  tone?: "night"
  /** Mosaic tiles: an empty slot is a plain green tile (shade 0-3) instead of the icon panel. */
  quiet?: number
}) {
  const def = MEDIA_SLOTS[id]
  const asset = MEDIA[id]

  if (asset?.type === "image" && !fill) {
    return <MediaFrame image={asset} ratio={def.ratio} className={className} sizes={sizes} priority={priority} />
  }

  return (
    <div
      data-media-slot={id}
      className={cn("relative overflow-hidden", fill ? "absolute inset-0" : "rounded-card", className)}
      style={fill ? undefined : { aspectRatio: def.ratio }}
    >
      {asset?.type === "video" ? (
        <SlotVideo video={asset} />
      ) : asset?.type === "image" ? (
        // eslint-disable-next-line @next/next/no-img-element -- fill mode keeps the parent's box
        <img src={asset.src} alt={asset.alt} className="absolute inset-0 size-full object-cover" loading={priority ? "eager" : "lazy"} />
      ) : quiet !== undefined ? (
        <div aria-hidden className={`slot-quiet slot-quiet-${quiet % 4} absolute inset-0`} />
      ) : tone === "night" ? (
        // Hero panel waiting for the drone video: the horizon drawn in mint along its foot.
        horizon ? <span aria-hidden className="slot-night-art" style={horizon} /> : null
      ) : (
        <>
          <SlotFallback icon={iconFor(id, def.kind)} />
          {SHOW_LABELS && label ? (
            <div
              data-no-print
              className="absolute bottom-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-lg bg-white/90 px-2.5 py-1 text-micro text-night shadow-card"
            >
              {def.kind === "image" ? <ImageSquare aria-hidden className="shrink-0" /> : <VideoCamera aria-hidden className="shrink-0" />}
              <span className="truncate">
                <span className="font-semibold" lang="en">{id}</span> · {def.ratio.replace("/", ":")} · {def.size}
              </span>
            </div>
          ) : null}
        </>
      )}
    </div>
  )
}
