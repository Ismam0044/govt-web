"use client"
// MediaFrame (struq kit MediaFrame.tsx, trimmed to this portal's calm temperament):
// the frame opens bottom-up like a curtain as it enters and the photo settles from
// 1.08×. CSS transitions driven by the shared reveal hook (v6, no GSAP). Frames already on
// screen, reduced motion and no-JS show the final state.

import Image from "next/image"
import { useRef } from "react"
import { useReveal } from "@workspace/ui/lib/reveal"
import { cx } from "@workspace/ui/lib/cx"
import type { MediaAsset } from "@workspace/content/media-manifest"

export function MediaFrame({
  image,
  ratio,
  className,
  sizes = "100vw",
  priority = false,
  reveal = "scroll",
}: {
  image: Extract<MediaAsset, { type: "image" }>
  ratio: string
  className?: string
  sizes?: string
  priority?: boolean
  reveal?: "scroll" | "none"
}) {
  const frame = useRef<HTMLElement>(null)
  // "none" → never armed: the hook only runs its effect when a ref is attached below.
  useReveal(reveal === "none" ? { current: null } : frame, "curtain")

  return (
    <figure ref={frame} className={cx("relative overflow-hidden rounded-card bg-surface-2", className)} style={{ aspectRatio: ratio }}>
      <div data-curtain-inner className="absolute inset-0">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          // eager + high fetch priority ("priority" is deprecated in Next 16, docs image.md)
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="object-cover"
        />
      </div>
    </figure>
  )
}
