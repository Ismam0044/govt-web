# BUILD-LOG

Decisions that differ from a skill default, and why (struq BUILD-LOG pattern).

## 2026-12-24 — Front-end plan, steps 1, 3 and 4 (client: "yes all")

- **Speed:**
  - GSAP removed; reveals and counters use IntersectionObserver plus CSS and requestAnimationFrame.
  - Font: one Noto Serif Bengali instance.
  - The hero heading animates transform only, so the LCP element is never invisible.
  - `defer-render` on the home sections below the fold.
- **Measured** (4× CPU, home):
  - style plus layout time dropped from about 1.84 s to 0.75–0.89 s;
  - long tasks dropped from 13 (up to 641 ms) to 10–12 (up to 421 ms).
- **Lighthouse mobile** (production build; scores before → after):

  | Page | Before | After |
  |---|---|---|
  | notices | 77 | 84 |
  | documents | 60 | 73–74 |
  | contact | 60 | 67 |
  | complaint | 58 | 68–70 |
  | services | 71 | 77 |

  Accessibility, best practices and SEO are 100 everywhere except best practices on contact and complaint (96).
  Lighthouse on this machine often aborts with NO_NAVSTART (always on the home page), so treat its numbers as noisy.
  The remaining cost is React hydration and Bangla text layout. Every route renders dynamically because of the per-request CSP nonce.
- **Accessibility toolbar:**
  - text size and high contrast, saved and applied before paint;
  - Puppeteer test passes (skip link first, `details` opens, ×1.25 root size, black ink, persists after reload, no mobile overflow);
  - at A++ the header switches to the menu button and keeps every accessible name;
  - label-in-name fixed (WCAG 2.5.3) for the size buttons and the home link.
- **Structure:**
  - জাতীয় তথ্য বাতায়ন link in the banner; ৯৯৯ / ৩৩৩ in the footer and on the contact page;
  - নথিপত্র is now a menu group.
- **Gram Bangla sketch art:**
  - A code-generated dashed sketch was tried; the client found it artificial, so it was removed.
  - Client choice: the art goes behind the whole page as a faint background (one slot), plus the horizon above the footer. The margin-only strips were dropped.
  - The slots stay empty until a real illustration arrives. The image is used as a mask, so one file serves light and dark mode.
  - Verified with throwaway test images (light, dark, mobile), which were then removed.
  - **Guideline pass** (client: "with the proper guideline for the public gov website"):
    - contrast was measured, not guessed: text over a line of the art at 0.07 keeps ≥ 4.89:1 (red, the weakest) in light mode, and red would fail at 0.15, hence the hard cap of 0.08;
    - the art hides for OS contrast, forced colours, data-saver and print;
    - a build gate checks every art file;
    - the footer credits the artist and licence; the accessibility statement now explains the display options.
    - Browser test with a temporary file: cap, all hide cases, kept out of the accessibility tree, credit and statement all correct.
  - **Demo installed** (client: "I will see the art demo, then I will give you pictures"): `tools/art/demo_sketch.py` draws a pencil-style sketch. Every line is traced twice with independent wobble, with overshoot, irregular dashes and varying weight, and there are no human figures. Output is `demo-background.svg` (182 KB) and `demo-horizon.svg` (88 KB). Both are marked temporary in `art.ts` and the footer credit; they will be replaced by the client's pictures.
  - **v8.2, art from the client's drawings, placed (2026-12-24).**
    - The demo was rejected as artificial. A web search found no free-licensed Bangladeshi village drawing (Commons, Pixabay, Unsplash and museum collections had none).
    - The client supplied two hand drawings: a bullock cart (pen) and a riverside village (pencil). `from_scan.py` cleans them into `tools/art/scenes/`. It gained `--paper` and `--crop`, and 8 ink levels applied after resizing.
    - Used first as a stacked page wallpaper. The client found it disorganised, so the wallpaper was removed.
    - `tools/art/trace.py` (vtracer, installed in `E:/dev-cache/pylibs`) traces four SVG pieces, each with one place:
      - horizon (village and cart) above the footer and in empty photo slots;
      - village in the inner title band (xl only, and only without a figure card or enlarged text);
      - cart on the 404 page and the "nothing found" states;
      - birds above "এক নজরে".
    - No art sits behind text any more. All four slots are `temporary`, and `check-art` stops the production build until the artists and their permission are recorded. `demo_sketch.py` and the demo files are deleted.
- **Gallery removed** (client request): the home ফটো / ভিডিও গ্যালারী section and its 8 media slots (gallery-1…5, video-1…3) are gone. The home page now ends with তথ্য কর্নার.
- **Found during that audit, pre-existing:** form field borders were 1.4:1 (WCAG 1.4.11 needs 3:1). Lighthouse doesn't test this. `--input` darkened to 3.7:1 (light) and 4.0:1 (dark).
- **Fix:** `packages/content` imports use `.js` extensions; the package's own `tsc` (node16 resolution) had been failing.

## 2026-12-23 — Content audit and design v5

- **Content audit against the old site.** Every text was cross-checked with the crawl in `_research/site/` (`pages.md`, `posts.md`).
  - Text is verbatim. The only changes fix Bijoy-conversion artefacts, missing spaces and trailing colons.
  - Where two old pages disagree, the newer page wins.
  - Long articles are generated by `_research/gen_articles.py`, which writes `packages/content/src/articles.ts`.
  - Invented copy was removed: taglines, office hours, hotlines, leads.
- **Left out on purpose:**
  - The panel chairman/member page, because it holds another district's data.
  - The DDM "web admin" leftovers.
  - Empty posts.
  - All old photos and videos, per the client's instruction.
- **Fact sheet conflict kept as published:** it says ০৬টি ডাকবাংলো, but seven are listed.
- **Font:** Noto Serif Bengali, at the client's request.
- **Design v5 finishing pass** (see DESIGN.md):
  - red title bar on every page header;
  - gov banner with the office phone and email;
  - bento gallery and video slots;
  - facts band and leaders section on the home page.
- **Contact form added.** The audit had missed the Contact Form 7 form on old page 255 (name and email required, subject, message up to 2000 characters). It's rebuilt as `app/contact/contact-form.tsx`:
  - `contactSchema` validation on the server;
  - an error summary and a honeypot;
  - versioned consent, added because the form collects personal data (GRC).
  - The labels are Bangla; the old placeholders were English.
  - No other old page had a form.
- **Design compliance audit** against the awesome-design-md sections:
  - removed 16 raw hex values and about 25 one-off text sizes;
  - one card radius (20px);
  - Bangla line height ≥ 1.35;
  - 44px touch targets.
  - DESIGN.md was rewritten to match the code.
- **Nakshi references** were removed from `/design`, `media-slots.ts`, `globals.css` and `utils.ts`.

## 2026-12-23 — Phase 0/1 (groundwork and design sample)

1. **Reserved media slots instead of "never an empty frame" (struq).** Client decision: no photos from the old site;
   the client will supply photos and drone video later (Pixabay). Every position is a named slot that renders a Nakshi
   kantha panel until filled. Labels with id, ratio and size show outside production only.
2. **Pixabay footage is mood only.** It is never captioned as Thakurgaon, the office or a bungalow. The source, author
   and licence are recorded in `media-manifest.ts`.
3. **`style-src-attr 'unsafe-inline'` in the CSP.** React `style` props (aspect ratios, chart bar widths, animation
   delays) are attributes. Script and `<style>` elements stay nonce-locked with `strict-dynamic`, so injection risk
   stays on the script side, where it is closed.
4. **Removed the scaffold's "d" theme hotkey.** Single-key shortcuts fail WCAG 2.1.4.
5. **SplitHeadline splits by lines only.** Splitting by characters breaks Bangla conjuncts and vowel signs.
   The mask room is widened to 0.3em above and 0.42em below for matra.
6. **No parallax in MediaFrame.** Calmer temperament for a public service site.
7. **`cn` configured with the Nakshi font-size roles.** Without it the merger read `text-lead` as a colour and dropped
   the button's label colour (found in screenshot QA).
8. **The admin sample is a static route (`/design/admin`).** The real admin is a separate Next app behind SSO + MFA
   (Phase 2).
9. **Forms are not stored yet.** The server functions validate fully and issue tracking numbers; persistence,
   rate limiting and SMS arrive in Phase 2/5/6.

## v8.3 — cross-check against the old site (2026-12-24)
- Two-way text comparison (new crawl of 59 pages vs saved old pages/posts/home, re-verified live).
- People, officer pages, RTI, citizen charter (page 2336), bungalows, contact: match the source.
- Removed figures the old site never states: bungalow totals (৩৩ কক্ষ / ৭ ডাকবাংলো, also the
  menu note), transparency sums (৬৩৫ লক্ষ ৳, ৪৬১ প্রকল্প).
- Hotlines: the nine numbers of the old "জরুরি হটলাইন" picture, as text, in its wording; the
  invented labels ("জাতীয় কল সেন্টার", "পুলিশ, ফায়ার সার্ভিস…") and the picture slot are gone.
- তথ্য কর্নার: the old home's six blocks, in order, every item; items whose old post is empty
  show "(এখনো প্রকাশিত হয়নি)" instead of linking to an empty page.
- RTI cards print the e-mail address; licence card "তালিকাভুক্তি/নবায়ন"; "আর্থিক সহায়তা".

## v8.8 side columns (2026-12-24)
- Client sent five more pencil drawings (user-batch2) for "tall column both side left right".
- from_scan.py: new `scene` mode keeps each drawing's proportions (no slot fit) and writes tools/art/scenes/.
- trace.py: five `side-*` pieces (63-207 KB each, within check-art budgets); `trace.py <names>` traces only those.
- art.ts: five `side*` slots, temporary (artist and permission still needed, so the production build stays blocked).
- SketchSideColumns in <main> (sticky, ends before the footer); CSS .sketch-side-wrap, >= 110rem only.

## High-contrast button removed (2026-12-24)
- Client: "remove it". The উচ্চ কনট্রাস্ট button, its saved preference and the html[data-contrast] token overrides are gone.
- Text size A / A+ / A++ stays. The OS contrast settings (prefers-contrast, forced colours) are still honoured.
- Accessibility page now points to the device's own contrast setting.

## v8.9 side sketches on laptops (2026-12-24)
- Client chose "narrow the content": from 80rem to 110rem the content column is 100vw - 22rem (globals.css --content-max), leaving an 11rem gutter each side for the sketches; from 110rem it is the full 80rem.
- Not narrowed (and no sketches) below 80rem, with A+/A++, OS increase-contrast or forced colours.
- Gov banner: portal link, phone and e-mail now from 110rem (they would wrap the bar; all are in the footer).
- Sketch columns z-index 1, above the positioned title bands (gutters only).
- Checked 1920, 1536, 1366, 1280 (shown), 1200 (hidden), 1440 / 390 overflow 0.

## v8.10 side sketches tidied (2026-12-24)
- Client: "look messy"; "remove one, the left upper scenary, and this should stop before hero section".
- Pots-woman scene removed (slot, budget, trace piece, files): two scenes per side.
- The columns start below the page's first band (hero / title band): side-art-top.tsx sets --side-top.

## Side sketches removed (2026-12-24)
- Client: "remove side scenary, it looks too bad". Side columns, their slots, budgets, trace pieces and files are gone;
  the content column is the full 80rem again on laptops and the gov banner shows portal/phone/e-mail from xl as before.
- from_scan.py keeps its generic `scene` mode (any drawing shape, for trace.py).

## Full guideline audit and clean-up (2026-12-25)
Client: "check every guideline meets 100%, remove unnecessary things, keep low time complexity, do not skip anything".

Audit method: axe-core (WCAG 2.0/2.1/2.2 A+AA + best practice) on all 59 sitemap pages + 404, at 1440 light,
390 mobile, 320 (reflow) and 1440 dark = 240 page views, against the production build; plus checks for
one h1, meta description, unique titles, heading order, alt text, lang, 24px targets, console/CSP errors,
keyboard focus ring on every tab stop, WCAG 1.4.12 text spacing, contrast on the grid-line band (manual).
Result after fixes: 0 violations, 0 page issues.

Fixed:
- 1.4.3 contrast: service page header text white/85 on green (3.89:1) -> white; dark-mode red text (2.71:1) -> the --red text token (6.9:1).
- 1.3.1/landmarks: info-corner nav names were the same as footer navs; every search form and scrolling table now has its own name.
- 2.1.1: side-scrolling tables (about, people, former, committees) are focusable named regions (Table takes `label`).
- 2.5.8 target size: banner links and consent/category checkboxes and radios are >= 24px.
- 2.4.2: 404 has its own title (and noindex); the two old notices that share a title carry their date in the page title.
- 2.4.7: search boxes show a 2px green focus ring (the field itself has no outline).
- 1.4.10 reflow at 320px: content-grid children get min-width 0; home hero grid has an explicit column; search fields start at width 0.

Removed (unused):
- UI components accordion, alert, checkbox, field, input, label, radio-group, select, separator, textarea.
- Packages lucide-react, shadcn, tw-animate-css and their stylesheet imports; empty hooks/ and lib/ folders.
- bnTaka, bnDateShort, parseBnNumber, cardHover.
- public/media/README.md (now apps/web/MEDIA.md) and the unused 225 KB seal original (moved to _research/client-supplied/).
- /design and /design/admin answer 404 in production (kept for development sign-off).

Speed / time complexity:
- Document filter: O(groups x documents) normalisations per keystroke -> each document normalised once, one O(n) pass per keystroke.
- Site search: match text built once at module load, not per request.
- Header scroll handler writes to the DOM only when the state flips.
- Browser components use the plain `cx` join instead of the class merger; Table is a server component.

## Responsive pass, every screen size (2026-12-25)
Client: "fix the mobile, tablet, desktop, others view in every side".

Checked 25 page types at 14 widths (320, 360, 390, 430, 600, 768, 834, 1024, 1180, 1280, 1366, 1536, 1920, 2560). Also checked landscape phone (844 x 390), the open mobile menu and the desktop dropdown. The test looked for:
- sideways overflow
- clipped or overlapping text
- tap targets
- header height

Result: 0 issues.

Fixes:
- Home: hero buttons are full width on phones; leader cards are one per row below 1024.
- Footer: the hotline grid is 3 x 3 below 1280; phone numbers wrap whole, never mid-number; the bottom bar stacks below 1024.
- Breadcrumbs: a long current page name truncates.
- Forms: the submit button is full width on phones.
- Officer profile: photo centred on phones; label above value on tablets, so the e-mail stays on one line.
- About: quick-link cards no longer stretch to the full sidebar height on phones; table padding scales.
- Former officers and committees: on phones the tables become stacked lists; the full table shows from 768.

## Docker container (2026-12-25)
Client: "implement docker container".
- `Dockerfile`: three stages (npm ci → next build with `output: "standalone"` → Node runtime only), on node:22-alpine, running as the non-root `node` user, with a health check on `/`.
- `compose.yaml` hardening:
  - read-only filesystem (tmpfs for /tmp and the image cache)
  - all capabilities dropped
  - no-new-privileges
  - 512 MB / 1 CPU limit
  - rotated logs
- `.dockerignore` keeps secrets, build output, design drafts and docs out of the build context.
- The release build still runs the art and media guards. `--build-arg PREVIEW=true` skips them for a local preview only; it shows up in the image label `bd.gov.zpthakurgaon.preview`.
- Verified:
  - preview image builds; container is healthy
  - pages, 404, sitemap and robots work
  - CSP nonce and security headers are present
  - image optimiser returns AVIF on the read-only filesystem
  - user is uid 1000; writing to /app is refused
  - about 60 MB RAM
  - a release build stops at the art guard, as intended
- Docker Desktop keeps its data on E: (`E:\Docker system\DockerDesktopWSL`).
