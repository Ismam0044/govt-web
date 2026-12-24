# Media folder (apps/web/public/media/)

Put photos and videos in `public/media/`, then register each one in
`packages/content/src/media-manifest.ts` under its slot id. See `/design` for every slot's
id, shape, size and brief.

- Photos: WebP or AVIF at the recommended size. Strip EXIF/location data.
- Hero video: MP4 (H.264), muted, 15–20 s, at most 3 MB, plus a poster image (WebP).
- Pixabay files: record the author, the link and "Pixabay Content License" in `credit`. Use them as mood only.
- From Phase 2 the admin media library does this, with file-signature and virus checks.
