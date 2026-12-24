# DESIGN.md — Zila Parishad Thakurgaon portal (v8.3)

> **v8 (2026-12-24):** the WORLGOV-style square, flat design. Sections 4–8 below describe it. Where the older
> v6 notes conflict (rounded panels, the page-wide `.sketch-bg` art), v8 wins: the art is now placed vector
> pieces (see BUILD-LOG v8.2).

This file is in the awesome-design-md nine-section format. It describes the code as it is: every value below comes from
`packages/ui/src/styles/globals.css` (tokens) and `apps/web/components/site/kit.tsx` (component recipes).
The live sample is at `/design`.

**Sources (the client's references, all inside the learned skills):**
- Layout: Dribbble 27809506 (main reference), plus 13754501, 21970250, 26094088 and 18080516.
- Bangla rules: bangla-localization / bangla-typography-web.
- Tokens, scenes and the content grid: struq-design.
- Contrast, touch targets and states: ui-ux-pro-max.
- Motion: animation-styles.

---

> **v6 (2026-12-24), "clean and smooth" (reference 26094088):**
> - **Light chrome:** the header and gov banner are white or light, and inner-page headers are a light band (`bg-surface`, hairline).
> - **Night green** appears only in the home media panel and the footer.
> - **Home:** six sections, in this order:
>   1. centred hero, search and popular-topic chips;
>   2. one rounded media panel carrying the latest announcement and the এক নজরে figures, with the six categories floating over its lower edge;
>   3. notices beside the "ঘরে বসেই সেবা নিন" card;
>   4. online-apply services;
>   5. administration;
>   6. তথ্য কর্নার. (The photo/video gallery was removed at the client's request on 2026-12-24.)
> - **Empty media slots** show no technical label on public pages (only on `/design`).
> - **Motion:** one 200ms ease-out-quart colour transition on every control, smooth anchor scrolling (reduced motion respected), and a 300ms card lift.
> - **Motion engine (no GSAP):** `useReveal` (`packages/ui/src/lib/reveal.ts`) uses an IntersectionObserver plus CSS transitions on `data-reveal-state` / `data-curtain`. Only elements still below the fold are hidden first, so nothing on the first screen waits for JavaScript. `SplitHeadline` was removed, and §9's GSAP notes are superseded.
> - **Accessibility toolbar** (in the gov banner; BD National Web Accessibility Guideline 2022 §IV):
>   - text size A / A+ / A++ (`html[data-text="lg"|"xl"]`, root ×1.125 / ×1.25);
>   - (the high-contrast button was removed on 2026-12-24 at the client's request: all colour pairs meet AA, and OS contrast settings / forced colours are still honoured).
>   - The choice is saved in `localStorage` (`zpt-a11y`) and applied by an inline nonce script before first paint.
>   - With enlarged text the header always uses the menu button. On phones the site name and the "মেনু" word are visually hidden but remain the accessible names.
> - **Gov banner:** from xl it shows the জাতীয় তথ্য বাতায়ন link, phone and e-mail. Footer and contact page: the old home's nine "জরুরি হটলাইন" numbers as text (`NATIONAL_HOTLINES`).
> - **Gram Bangla sketch art slots** (client request 2026-12-24):
>   - **Status:** empty. Code-drawn art was tried and rejected as artificial; the client will supply a real hand-drawn illustration.
>   - **Page background** (`.sketch-bg`, every page and screen size): one wide scene spanning the page width, repeating downward, very faint (`--art-strength`: 0.07 light, 0.06 dark). It sits behind every section background (z-index -1, body positioned), so cards, header and footer cover it.
>   - **Horizon** (`.sketch-horizon`): a band standing on the footer's red edge over a paper fade.
>   - **Files:** transparent PNG or SVG in `apps/web/public/art/`, recorded in `packages/content/src/art.ts`. The image is a CSS mask painted in `--page-ink`, so any line colour works; a white box would show as a solid block.
>   - **Empty slots** render no markup and download nothing. `/design` lists the slots and the file rules.
>   - **Guideline compliance** (BD National Web Accessibility Guideline 2022 / WCAG 2.1):
>     - decorative only, so it's ignored by assistive technology (1.1.1, F38) and carries no information or text (F3, 1.4.5);
>     - strength hard-capped at 0.08 so all text over it keeps ≥ 4.5:1 (1.4.3; measured worst case ≥ 4.8:1 light, ≥ 6:1 dark);
>     - removed by OS "increase contrast", Windows high-contrast themes (forced colours), data-saver and print (1.4.8);
>     - static, never moves (2.3);
>     - the artist's credit and licence appear in the footer, and the accessibility statement explains the art and the display options.
>   - **Build gate:** `apps/web/scripts/check-art.mjs` runs before every build (`prebuild`, or `npm run check:art`). It fails on an opaque image, SVG `<text>`, scripts or remote links, a missing credit or licence, or a file over budget (background 300 KB, horizon 200 KB).
> - **Form field borders** (`--input`): #7b8781 light and #71847a dark, ≥ 3:1 against white, paper and paper with art (WCAG 1.4.11; the old #cdd7d2 was 1.4:1).
> - **Rendering budget:** below-the-fold home sections carry `defer-render` (`content-visibility: auto`); Bangla text shaping makes layout the main-thread cost. Never put it on dark-background blocks: automated contrast checkers can't see a skipped background (that is why the footer is excluded). Full-page screenshots need a scroll pass first.

## 1. Visual theme and atmosphere

- **Mood:** calm, trustworthy and modern public service. Not a brochure, not a news site.
- **Density:** medium. The page alternates generous night-green bands with a light canvas of white cards.
- **Philosophy:** "the flag, quietly":
  - Bangladesh green is the ground (night green) and the action colour (flag green).
  - Red is the single hot accent, about 10% of any screen.
  - There is no decorative motif layer. Photos and video carry the place, through named media slots.
- **Screen rhythm, top to bottom:**
  1. gov banner (night-deep);
  2. header and page title (night);
  3. canvas with cards;
  4. optional night facts band;
  5. canvas;
  6. footer (night, with a red top rule).

## 2. Colour palette and roles

The 60 / 30 / 10 split is canvas and cards / green / red.

| Token | Light | Dark | Role |
|---|---|---|---|
| `paper` | #F8FAF9 | #0C1813 | Page canvas (60%) |
| `surface` | #FFFFFF | #15251E | Cards, forms, menus |
| `surface-2` | #EEF2F0 | #1B2E26 | Quiet panels, empty media slots, hovers |
| `soft` | #EEF6F1 | #111F19 | Pale green section band (online services) |
| `ink` | #14201A | #ECF2ED | Text (16.9:1 on paper) |
| `ink-muted` | #55635B | #A9BDB1 | Secondary text (5.9:1) |
| `hairline` | #E3E9E6 | #26372F | Card borders, table rules |
| `night` | #0A2E22 | #071A13 | Header, page-header band, facts band, footer (30%) |
| `night-deep` | #081F17 | — | Gov banner only |
| `green` | #006A4E | #4FBF8F | Links, outline pills, active states (6.6:1) |
| `green-deep` | #00432F | #8FD9B6 | Hover on links, text on `green-tint` |
| `green-tint` | #E6F1EB | #15342A | Icon tiles, tags, date blocks |
| `brand-green` | #006A4E | same | Solid primary pills (fixed in both themes) |
| `red` | #C8102E | #FF7A86 | Error text, red tags (5.9:1) |
| `brand-red` | #C8102E | same | Title bar, footer rule, topic strip, complaint CTA, subhead dots (10%) |
| `red-tint` | #FBE9EC | #3A1A1F | Red tag and tile backgrounds |
| `mint` | #9FD9BD | same | Accent text and icons on night green (10.4:1) |
| `gold` / `gold-tint` / `gold-ink` | #E8B23A / #FBF3DF / #7A5A0E | — | Only "pending" and "নমুনা" (6.3:1) |
| `flag-red` | #F42A41 | same | The flag disc in the gov banner; never text |

- **Scenes** (struq): `.scene-night` turns the tokens inside a night band, with white ink, mint accents and gold focus rings. `.scene-inverse` is used for the admin rail.
- The browser's `theme-color` is set to night, so the phone browser bar continues the header.

## 3. Typography

- **Family:** Noto Serif Bengali (variable, self-hosted by next/font) for everything: display and body.
- **No faux styles:** `font-synthesis: none`, so there is no faux bold or italic.

| Role (class) | Size | Line height | Weight | Use |
|---|---|---|---|---|
| `text-hero` | clamp(36 → 60px) | 1.3 | 700 | Home h1 |
| `text-h1` | clamp(32 → 52px) | 1.3 | 700 | Page titles (PageHeader) |
| `text-h2` | clamp(28 → 40px) | 1.35 | 700 | Section titles (`SectionHead`) |
| `text-h3` | 22px | 1.45 | 700 | Card titles (`CardTitle`) |
| `text-h4` | 19px | 1.5 | 700 | Article subheads, header brand |
| `text-stat` | clamp(32 → 48px) | 1.15 | 700, tabular | Figures (one line of digits) |
| `text-lead` | clamp(18 → 21px) | 1.7 | 400 | Intros, card links |
| `text-body` | 17px | 1.75 | 400 | Body (measure 68ch) |
| `text-small` | 15px | 1.6 | 400 | Meta, table cells |
| `text-label` | 14px | 1.5 | 500 | Form labels |
| `text-micro` | 13px | 1.5 | 600 | Tags, gov banner, captions. This is the floor: nothing smaller. |

**Bangla rules** (bangla-typography-web):
- Wrapped Bangla never goes below 1.35 line height, because vowel signs above (ি ী ঁ) and below (ু ূ ্র) need room.
- No letter-spacing, no italics (`em` renders as semibold), no justify.
- Digits are Bangla in the UI and Latin ISO in attributes (`<time dateTime>`).
- `lang="bn-BD"`; English islands are marked `lang="en"`.
- Breaking: `overflow-wrap: break-word`, never `anywhere`. Headings use `text-wrap: balance` and paragraphs `pretty`.

## 4. Component stylings

v8 style (WORLGOV reference, 2026-12-24): **square, flat and line-drawn.** Recipes live in `kit.tsx`;
pages use the recipes, never their own variants.

| Component | At rest | Hover (pointer only) | Focus / active / disabled |
|---|---|---|---|
| **Card** (`card`), containers only | `rounded-card` 4px, 1px `hairline`, `surface`, no shadow | — | — |
| **Link card** (`linkCard`, v8.5 client's choice "A") | as card plus a 4px brand-green rail on the left; photo edge to edge; tall cards end with `CardAction` (border-top row: "বিস্তারিত দেখুন" + 40px square `ArrowBox`) | whole border turns green; `ArrowBox` fills green, arrow nudges 2px; photo zooms 4% | focus ring on the whole card |
| **Button** (`pill.*`) | 48px tall, `rounded-btn` 2px, 24px sides, semibold | colour step (`primary` → brand-green-hover; `outline` fills green; `quiet` border and text turn green) | 2px outline at 3px offset; disabled = 50% and no pointer |
| **Input** (`form-bits`) | 52px, 3px corners, `--input` border (≥ 3:1) | border darkens | border green + 4px `green-tint` halo; invalid = red border + linked message |
| **Tag** (`Tag`) | 2px corners, `text-micro` semibold, tint background | — | — |
| **Icon tile** (`IconTile`) | 56px square (44px `size="sm"`), solid brand green (red for complaint/PDF, ink for other files), white **filled** icon 28px (24px) | tile goes to brand-green-hover | — |

- **Button roles:** `primary` for the one main action of a block, `outline` for the second, `quiet` for filters and
  "সব দেখুন", `red` only for অভিযোগ (complaint) actions. Never two solid buttons side by side.
- **Tag colours are fixed:** টেন্ডার and এনওসি in green or neutral; red for urgent only; gold only for "pending" or "sample".
  "(এখনো প্রকাশিত হয়নি)" is plain muted text, never a link.
- **Navigation** (v8.6, client's choice "A"): gov banner → sticky two-tier header.
  - Row 1 (white, 80px; 72px on phones): emblem and name | search box (from lg; an icon link below) ·
    light/dark button · solid red "অভিযোগ করুন" (icon only on phones) · menu button (below lg).
  - Row 2 (from lg): full-width brand-green bar, white semibold items 48px tall; hover and the current
    section are brand-green-hover, the current one with a 3px white underline. Dropdowns are square
    level-2 cards with a green top edge; each item gets a 4px green left edge on hover or when current.
  - Below lg (and always with enlarged text) the bar becomes a full-height panel with a search box,
    the light/dark switch on phones, and every group listed.
- **Footer** (v8.4): night green with the red top rule, in four rows: (1) a hotline strip with all nine
  numbers as square tiles (3 per row on phones, 5 on tablets, 9 on desktop); (2) emblem, name and contact
  details beside the three link groups (each group opens and closes on phones and tablets); (3) গুরুত্বপূর্ণ
  লিংক; (4) © and last update beside the policy links, with the art credit in `text-micro` below.
- **Home hero** (v8.7, client's choice "A"): split on the `band-grid` ground. Left: "সর্বশেষ ঘোষণা" link,
  `text-hero` heading, one line, three buttons (সিটিজেন চার্টার `primary`, অভিযোগ করুন `red`, নোটিশ বোর্ড
  `quiet`) and the popular topics. Right: the single `home-hero` photo (4:3, 4px green left edge) with the
  newest notice as a floating level-2 card (red top edge). No search box (the header has it). The old
  10-photo mosaic and its slots are gone.
- **Page header** (`PageHeader`): `band-grid` tint with the faint 64px grid, breadcrumb, a 48×4px bar
  (green; red for complaint pages), the `text-h1` title, optional lead and aside card. With no aside, the village
  sketch sits at the right edge from 80rem.
- **Section head** (`SectionHead`): `text-h2` title, one muted line, and a `quiet`/`outline` "সব দেখুন →" on the right.
- **Tables:** a stacked list below md and a real `<table>` from md, with hairline rows and tabular digits. Every
  chart has its data table under it.
- **Icons (v8.4, client's choice):** one family, Phosphor. Two levels only: tiles use the **fill** weight,
  white on solid colour; icons inside text and buttons use the regular line weight at 16–20px. Pick the icon from
  what the thing is: hard hat = development projects, handshake = lease, scroll = contractor licence,
  house = dak bungalow, files = documents, hand with coins = security refund (no dollar signs).
- **Rail rule:** the green rail means "this card opens a page". Never put it on forms, info panels or a card that is not a link (for example a vacant post).
- **Round shapes:** only the national emblem, the flag dot and radio dots. Everything else is square.

## 5. Layout principles

- **Grid:** `content-grid` with three lanes (full / wide / content). Content is at most 80rem, with a 1rem minimum
  gutter. Inside, use 2, 3 or 4 equal columns; asymmetric splits are 3:2 (form + aside) or 5:7 (footer).
- **Spacing scale (use only these):** 4, 8, 12, 16, 24, 32, 40, 64, 96 px.
  - inside a component: 8 / 12 / 16 / 24;
  - card padding: 24 (p-6), 32 from md for forms and big panels;
  - card grids: gap-4 for lists, gap-6 for cards;
  - between sections: 80px, 96–112px from md;
  - page header to first block: 48px (64px from md).
- **Reading width:** long article text (district, history) at most about 68 Bangla characters (`max-w-prose`); tables and grids may use the full lane.
- **Whitespace philosophy:** one idea per section. Sections are separated by space and by alternating grounds
  (paper → `band-grid` tint → paper), never by divider lines. Inside a card, a hairline may separate groups.
- **Alignment:** every block in a section starts on the same left edge; numbers right-align in tables.
- **Media:** every photo or video position is a named `MediaSlot` with a fixed aspect ratio, so nothing shifts
  when media arrives.

## 6. Depth and elevation

Three levels. Depth is shown by borders first and by shadow only for things that float above the page.

| Level | What it is | How it looks |
|---|---|---|
| 0 | Page ground: paper, `band-grid` tint, footer night green | flat |
| 1 | Cards, panels, tables, inputs | 1px `hairline` border, `surface`, **no shadow** (`--shadow-card: none`) |
| 2 | Things above the page: dropdown menus, the scrolled header, the hero's latest-notice card, dialogs | `shadow-float`: 0 12px 32px −10px night/18% |

- **Hover is not a level:** a hovered card stays at level 1 and shows the green border plus the 3px top line.
- **Dark mode:** level 1 is a lighter surface with a hairline; level 2 adds a 1px white/6% ring and a deeper drop.
- **Surface order:** paper → surface → surface-2 (insets such as notes and empty states).
- No glow, no gradients, no blur. The only overlay is the hero media scrim (night/55).

## 7. Do's and don'ts

**Do**
- Use tokens and kit recipes only. No hex values and no arbitrary sizes in pages.
- Keep exactly one red moment per region (title bar, complaint button or a heading dot).
- Use the old site's wording and numbers as published. Corrections are limited to Bijoy conversion artefacts.
- Give every figure its source and date.
- Show an old item with no content as plain text with "(এখনো প্রকাশিত হয়নি)".
- Keep touch targets ≥ 44px, with ≥ 8px between neighbouring targets.
- Give every side-scrolling table a name and keyboard focus (`<Table label="…">`, or `tabIndex={0} role="region" aria-label`).
- Give every search form its own `aria-label`; search boxes show the focus ring on the form (`focus-within:outline-2`).
- Let content-grid children shrink (`min-width: 0` is built in); give single-column grids `grid-cols-1` so a long word or a field never widens the page at 320px.
- Keep the sketch art decorative: in `--art-ink`, behind content, hidden for OS increase-contrast, forced colours,
  reduced data and print.

**Don't**
- Rounded cards, pill buttons or round badges (square style since v8).
- Shadows on cards at rest, gradients, glow, glassmorphism, neon or purple.
- Totals, averages or counts the old site does not state (for example adding three lists into one figure).
- Invented labels, taglines, hours or descriptions, including for hotlines: use the source's own words.
- Links to empty pages.
- Eyebrow labels, emoji icons, or icons without text.
- Letter-spacing, italics or justified Bangla; line height under 1.35 on wrapping Bangla.
- Photos from the old site, or stock footage captioned as Thakurgaon.
- The removed Nakshi motif layer.

## 8. Responsive behaviour

Mobile first. Root size is fluid (16px on phones to 17px on wide screens); all heading roles use `clamp()`.

| Width | Header | Grids | Tables | Art |
|---|---|---|---|---|
| < 640 (phone) | emblem + menu and search buttons; site name visually hidden | 1 column (2 for small tiles) | stacked lists | footer: village and cart only, small |
| 640–767 (sm) | as phone, site name shown | 2 columns | stacked lists | as phone |
| 768–1023 (md) | as phone | 2 columns; forms 2 fields per row | real tables | footer pieces larger |
| 1024–1279 (lg) | full menu; gov banner without phone and e-mail | 3 columns; asides sit beside main | real tables | as md |
| ≥ 1280 (xl) | complaint link in header; banner phone and e-mail | 3–4 columns | real tables | from 80rem, the village in title bands |

- **Collapse order:** asides drop below the main content; card grids go 4 → 2 → 1; the hero card drops below
  the search box; the topic strip wraps into two columns.
- **Touch:** ≥ 44px targets, ≥ 8px apart; no information only on hover. Hover effects apply only to
  `(hover: hover)` pointers.
- **Enlarged text (A+ / A++):** the header always uses the menu button and the title-band sketch is hidden.
- **Never** horizontal scrolling of the page (checked in screenshots at 390 and 1440).

## 9. Agent prompt guide (motion included)

**Motion** (animation-styles, "weighted" temperament):
- Easing is `expo.out`; one entrance per block (`Reveal`).
- Section titles get a line rise (`SplitHeadline`, whole lines only; never split Bangla into characters).
- Figures count up (`CountUp`). The hero copy rises in CSS, so it paints with the HTML.
- `prefers-reduced-motion` shows the final state.

**Prompt for new pages:**
> Build with `PageHeader` → `content-grid` → `card` sections. Titles use `SectionHead` or `CardTitle`, actions use `pill.*`, labels use `Tag`, and icons go in an `IconTile` (Phosphor, regular weight). Colours come only from §2 tokens and type only from §3 roles. Bangla copy comes verbatim from `packages/content`.
