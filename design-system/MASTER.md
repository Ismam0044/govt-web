# MASTER.md (ui-ux-pro-max pattern: one master, page overrides in pages/)

- Product: public government portal, Bangla only (bn-BD), citizens on low-end Android phones first.
- Style: flat, paper-warm, cultural motifs drawn in SVG. See ../DESIGN.md for tokens.
- Icons: Phosphor (regular weight; fill only for status).
- Forms: shadcn-style fields over native inputs, with Zod schemas shared by client and server.
- Motion: GSAP Reveal / SplitHeadline / MediaFrame; never more than one entrance per block.
- Accessibility: WCAG 2.2 AA, 44px targets, skip link, visible focus (2px, offset 3px).
- Performance: fonts self-hosted with the bengali subset; no third-party scripts; the map loads only on request.
- Pre-delivery checks: contrast of every text pair; keyboard-only pass; 360px width; dark mode; reduced motion; print.

Page overrides: `pages/home.md`, `pages/forms.md`.
