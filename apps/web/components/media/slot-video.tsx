"use client"
// Background video for a slot (PLAN §6.0): muted, looping, with a visible pause button
// (WCAG 2.2.2 Pause, Stop, Hide). Reduced motion or Save-Data shows the poster and
// waits for the visitor to press play. Self-hosted only (CSP media-src 'self').

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "@phosphor-icons/react"
import { cx } from "@workspace/ui/lib/cx"
import type { MediaAsset } from "@workspace/content/media-manifest"

export function SlotVideo({ video, className }: { video: Extract<MediaAsset, { type: "video" }>; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (reduce || saveData) return
    el.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
  }, [])

  const toggle = () => {
    const el = ref.current
    if (!el) return
    if (el.paused) el.play().then(() => setPlaying(true)).catch(() => {})
    else {
      el.pause()
      setPlaying(false)
    }
  }

  return (
    <div className={cx("absolute inset-0", className)}>
      <video
        ref={ref}
        className="size-full object-cover"
        src={video.src}
        poster={video.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={video.alt || undefined}
        aria-hidden={video.alt ? undefined : true}
      />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={!playing}
        className="absolute right-4 bottom-4 z-10 inline-flex items-center gap-2 rounded-md border border-white/40 bg-black/60 px-3 py-2 text-sm text-white"
      >
        {playing ? <Pause weight="fill" aria-hidden /> : <Play weight="fill" aria-hidden />}
        {playing ? "ভিডিও থামান" : "ভিডিও চালান"}
      </button>
    </div>
  )
}
