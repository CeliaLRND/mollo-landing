---
name: mollo landing
description: Pathway, the marketing and guide site for mollo, the turtle that helps you drink less, at your pace.
colors:
  sand: "#F6EBD3"
  cream: "#FFF8EA"
  sage: "#E4E8D2"
  sage-deep: "#D3DABB"
  forest: "#26331F"
  forest-btn: "#2F4A2A"
  forest-soft: "#4A5641"
  night: "#1C3022"
  moss: "#8FAE5E"
  moss-l: "#C9D7A6"
  moss-deep: "#5E7A36"
  butter: "#F7D98A"
  sky: "#CFE0E8"
  peach: "#F2C3A0"
  sun: "#F0B33C"
  cobalt: "#355C9E"
  cobalt-on-dark: "#A9C4F2"
  ink-warm: "#3A3A1E"
typography:
  display:
    fontFamily: "Caprasimo, Georgia, serif"
    fontSize: "clamp(44px, 6.2vw, 84px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  display-article:
    fontFamily: "Caprasimo, Georgia, serif"
    fontSize: "clamp(38px, 5.6vw, 68px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Caprasimo, Georgia, serif"
    fontSize: "clamp(36px, 5vw, 62px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  headline-prose:
    fontFamily: "Caprasimo, Georgia, serif"
    fontSize: "clamp(27px, 3vw, 36px)"
    fontWeight: 400
    lineHeight: 1.05
  title:
    fontFamily: "Caprasimo, Georgia, serif"
    fontSize: "clamp(22px, 2.2vw, 27px)"
    fontWeight: 400
    lineHeight: 1.15
  title-sm:
    fontFamily: "Caprasimo, Georgia, serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.1
  body:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  body-prose:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.72
  lede:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "clamp(17px, 1.5vw, 19.5px)"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.6
  subhead-sans:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "17.5px"
    fontWeight: 700
    lineHeight: 1.3
  label:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.2
  label-time:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.02em"
    fontFeature: "tnum"
  caption:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  peb: "30px 38px 32px 26px / 28px 30px 38px 34px"
  peb-2: "36px 26px 34px 30px / 32px 38px 26px 30px"
  peb-s: "18px 22px 16px 20px / 20px 16px 22px 18px"
  store: "20px 24px 22px 18px / 22px 18px 24px 20px"
  notif: "22px 18px 24px 20px / 20px 24px 18px 22px"
  bubble: "20px 22px 20px 6px"
  pill: "999px"
  phone: "50px"
  phone-screen: "42px"
  icon: "10px"
spacing:
  gutter: "clamp(20px, 4vw, 40px)"
  wrap: "1180px"
  section: "clamp(72px, 10vw, 136px)"
  stack-sm: "12px"
  stack-md: "18px"
  stack-lg: "34px"
components:
  store-label:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.cream}"
    rounded: "{rounded.store}"
    padding: "12px 22px 12px 16px"
  store-label-hover:
    backgroundColor: "{colors.forest-btn}"
  store-label-on-forest:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.forest}"
    rounded: "{rounded.store}"
    padding: "10px 16px 10px 12px"
  nav-link:
    textColor: "{colors.forest}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 12px"
  nav-link-current:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.forest}"
    rounded: "{rounded.pill}"
  stone:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.forest}"
    rounded: "{rounded.peb-s}"
    padding: "14px 16px 15px"
  stone-reduce-checked:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink-warm}"
  stone-pause-checked:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.ink-warm}"
  stone-mindful-checked:
    backgroundColor: "{colors.moss-l}"
    textColor: "{colors.ink-warm}"
  stone-hover:
    backgroundColor: "{colors.sage}"
  time-chip:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.forest}"
    typography: "{typography.label-time}"
    rounded: "{rounded.pill}"
    padding: "7px 12px"
  phone:
    backgroundColor: "{colors.forest}"
    rounded: "{rounded.phone}"
    padding: "9px"
    width: "300px"
  sheet:
    backgroundColor: "{colors.cream}"
    rounded: "{rounded.peb}"
    width: "min(240px, 64vw)"
  grow-row:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.forest}"
    rounded: "{rounded.peb-s}"
    padding: "10px 16px 10px 10px"
  faq-item:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.forest}"
    rounded: "{rounded.peb-s}"
    padding: "18px 56px 18px 22px"
  help-box:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.ink-warm}"
    rounded: "{rounded.peb-2}"
    padding: "22px 26px"
  callout:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink-warm}"
    rounded: "{rounded.peb-2}"
    padding: "20px 24px"
  toc:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.forest}"
    rounded: "{rounded.peb-s}"
    padding: "18px 20px"
  app-box:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.cream}"
    rounded: "{rounded.peb}"
    padding: "20px"
  more-card:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.forest}"
    rounded: "{rounded.peb-s}"
    padding: "16px 18px"
  more-card-hover:
    backgroundColor: "{colors.sage}"
  guides-footer:
    backgroundColor: "{colors.night}"
    textColor: "{colors.cream}"
    padding: "30px 0 6px"
  legal-bar:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.sage}"
    padding: "22px 0"
  short-summary:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.forest}"
    rounded: "{rounded.peb}"
    padding: "24px 28px"
---

# Design System: mollo landing

Source of truth: `assets/style.css` (tokens in `:root`, components in page order, motion block last) and `assets/main.js`. Every page (FR at the root, EN twins in `en/`) links the same two files. Change a token there, not inline.

## Overview

**Creative North Star: "Pathway"**

The site is a walk with a slow turtle. Whole-width bands of sand and sage are the ground; forest ink draws everything with one 2 px line, like the outlines on the mollo art; content sits on hand-cut pebbles whose radii are never symmetrical. Colour arrives as soft tiles (butter, sky, peach, moss) set on those pebbles, each one a small stepping stone. One night-green band carries the quiet, practical promises; one cobalt line in each big title echoes the wordmark.

Density is relaxed and warm: generous section padding, short lines, few elements per band, real app screens in forest phone frames, and an outlined kawaii mollo appearing at the edges of the composition rather than in its centre. Nothing is glossy, nothing is gamified, and nothing pulses for attention; the only authored motion is the hero settling in, then things move when you touch them or scroll to them.

Two templates share the world. **Persuade** (home): banded sections, tilted phones, the path fork in the hero. **Read** (guides, legal, support): a sage article head over a long sand page with a sticky summary, or a single 760 px column for legal text. Both use the same nav, footer, pebbles and line.

**Key Characteristics:**
- Bands, not cards: sand, sage and night fill the full width; sections change ground rather than float boxes.
- One line weight: 2 px solid forest (`--line`) outlines every pebble, tile, chip and the trail.
- Lopsided pebble radii (`--peb`, `--peb-2`, `--peb-s`), alternated between siblings.
- Small rotations (-3° to +5°) on phones, tags, the sheet and the pebble highlight; never on text blocks.
- Real simulator screenshots only, in a forest phone frame.
- Motion borrowed from the app's own curves; one authored entrance, everything else is response.

## Colors

A warm, low-chroma outdoor palette: two pale grounds, one deep green ink, four soft tile colours and a single cobalt accent.

### Primary
- **Forest Ink** (`forest`): all body text, every 2 px outline, the phone frame, the store label fill, the legal bar, the app box. The structural colour of the site.
- **Forest Pressed** (`forest-btn`): hover state of the forest store label only.

### Secondary
- **Wordmark Cobalt** (`cobalt`): the wordmark in the nav (mask PNG tinted with `currentColor`), the second line of the hero H1 and night-band H2 (`.soft`), and the 3 px focus ring. Nowhere else; it is the brand's voice, not a link colour.
- **Cobalt on Night** (`cobalt-on-dark`): the same role on the night band, guides footer and legal bar (`.soft` and focus ring there).

### Tertiary (tiles)
- **Butter** (`butter`): the default pebble highlight, the checked "Réduire" stone, the article callout, the contact card, the `.tag` "Aucun compte", text selection, ledger icons and the "Guides" heading on night.
- **Sky** (`sky`): the checked "Faire une pause" stone, the January aside, the helpline box.
- **Peach** (`peach`): the second hero tag and pebble highlights.
- **Moss Light** (`moss-l`): the checked "En conscience" stone.
- **Moss** (`moss`): link underline colour (decoration only, never text), scrollbar thumb, a pebble highlight fill.
- **Moss Deep** (`moss-deep`): list markers in prose and legal pages.
- **Sun** (`sun`): declared but not used in the current stylesheet; reserved, do not spread it.

### Neutral
- **Sand** (`sand`): page ground, `theme-color`, the alternate band, the "more guides" strip.
- **Sage** (`sage`): the primary band, the hero trail and fork ribbon, the article head, the footer CTA, nav current/hover pill, legal table header, "En bref" box.
- **Sage Deep** (`sage-deep`): the giant footer wordmark and legal table row rules; never text.
- **Cream** (`cream`): the inside of every pebble on sand or sage (stones, FAQ, grow rows, TOC, more cards, tags, chips), text on forest and night.
- **Forest Soft** (`forest-soft`): secondary text (lede, sub, answers, captions, crumbs, notes).
- **Warm Ink** (`ink-warm`): secondary text on coloured tiles (butter, sky, peach, moss-l), where forest-soft would turn grey.
- **Night** (`night`): the one dark band per page (home "what stays with you") and the guides footer strip.

### Named Rules
**The Ground Rule.** Bands alternate sage and sand, with a 2 px forest rule on top of a sand band that follows sage (`.band.sand`). At most one night band per page, plus the guides strip in the footer.

**The Tile Text Rule.** Text on a coloured tile is forest for titles and warm ink for body; never forest-soft, never white. Measured: warm ink on butter 8.5:1, sky 8.6:1, peach 7.3:1, moss-l 7.6:1; forest-soft on sand 6.6:1, on sage 6.2:1; cobalt on sand 5.6:1.

**The One Cobalt Rule.** Cobalt is the wordmark's colour. Use it for the second line of a display title and the focus ring only; links stay forest with a moss underline.

## Typography

**Display Font:** Caprasimo (with Georgia, serif), self-hosted TTF, weight 400 only.
**Body Font:** Sora (with system-ui, sans-serif), self-hosted 400 / 600 / 700.
**Wordmark:** not a font on the site; `assets/img/wordmark.png` used as a CSS mask (`.wm`) so it takes any colour.

**Character:** Caprasimo is soft, round and a little cartoon-heavy, the voice of the turtle; Sora is clean and slightly wide, the voice of the app's practical side. Caprasimo never goes below about 16px and is never bolded.

### Hierarchy
- **Display** (Caprasimo 400, `display` / `display-article`, line-height 1.05, tracking -0.02em): one H1 per page; hero H1 may split with a cobalt second line on its own block.
- **Headline** (Caprasimo 400, `headline`): home section H2s; footer CTA at `clamp(34px, 4.6vw, 56px)`; prose H2 `headline-prose`; legal H2 `clamp(24px, 2.6vw, 30px)`.
- **Title** (Caprasimo 400, 19-34px): moment H3s (`clamp(26px, 2.6vw, 34px)`), ledger H3s, stone names, the fork legend (21px), tags, bubbles, help/app-box/figcaption heads (21-22px), more-card titles (20px).
- **Body** (Sora 400, 17px / 1.6; prose 17px / 1.72; legal 16.5px / 1.7): lines held to 68ch in prose, 40-52ch for ledes and subs.
- **Sans subhead** (Sora 700, 17-17.5px): H3 inside prose and legal pages; Caprasimo is not used at that size inside running text.
- **Label** (Sora 600, 15px nav; 14px tabular time chips; store label small 12.5px / strong 17px 700).
- **Caption** (Sora 400, 13-14.5px): notes, crumbs, TOC, sources, stone sublines.

### Named Rules
**The Two Voices Rule.** Caprasimo for anything mollo would say or name (titles, stones, tags, bubbles, card heads); Sora for everything you read or operate. Headings get `text-wrap: balance`, paragraphs `text-wrap: pretty`.

**The French Spacing Rule.** In French visible text, a narrow no-break space (U+202F) goes before `? ! : ;` and inside « ». It is typed as the literal character in the HTML (no entity, no CSS). English twins use none.

## Layout

- **Container:** `.wrap` = `min(1180px, 100% - 2 × gutter)`, gutter `clamp(20px, 4vw, 40px)`.
- **Sections:** `.pad` = `clamp(72px, 10vw, 136px)` top and bottom; full-bleed band backgrounds, content inside `.wrap`.
- **Persuade grids:** two-column splits with uneven fractions (hero 1.08 / .92; house 1.05 / .95; sunday .9 / 1.1; night .85 / 1.15) and gaps `clamp(32px, 6vw, 96px)`; three-column moments on a dashed 2 px path with the middle one dropped; all collapse to one column at 860-900px.
- **Read grid:** article `1fr 260px`, sticky aside at `top: 100px`; collapses at 900px (TOC hidden, aside static, more-cards one column). Legal `.doc` is a single 760px column.
- **Sticky nav:** 72px high; `scroll-padding-top: 90px`, prose H2 `scroll-margin-top: 100px`.
- **Breakpoints in use:** 900, 860, 720 (nav links hide, only EN stays), 640, 560 (stones compress, sublines and second tag hide), 480, 460.
- **Off-axis:** the hero stage, tags and mascot are absolutely placed around the phone; the hero closes on an SVG sage trail with a 2 px forest edge (`.trail`), which is how the hero hands off to the sage band.

## Elevation & Depth

Depth is mostly line and ground: pebbles sit flat on their band with a 2 px outline. Shadows are soft, forest-tinted and used for objects that stand on the page (phones, the store label, tags, notif, bubble), never for list rows or text containers.

### Shadow Vocabulary
- **Soft** (`--shadow`: `0 10px 30px -12px rgba(38,51,31,.28), 0 2px 6px -2px rgba(38,51,31,.12)`): store label, tags, notification, bubble.
- **Lifted** (`--shadow-lg`: `0 40px 80px -30px rgba(38,51,31,.45), 0 12px 24px -12px rgba(38,51,31,.2)`): phone frames and the sheet.
- **Stone rest / chosen** (`0 6px 14px -8px rgba(38,51,31,.35)` → `0 10px 18px -10px rgba(38,51,31,.45)` with `translateY(-4px)`): only the hero stones.
- **Art drop** (`filter: drop-shadow(0 14px 16px rgba(38,51,31,.2))`): mascot PNGs on light grounds; `rgba(0,0,0,.35)` on night.

### Named Rules
**The Outline Before Shadow Rule.** A container gets the 2 px line first. Add a shadow only if it is an object standing above the band (a device, a sticker-like tag, the CTA label).

## Shapes

- **Pebbles:** three asymmetric elliptical radii: `peb` (large: sheet, app box, "En bref", stone 3), `peb-2` (medium: help, callout, January aside, contact card, stone 2, even FAQ items, even grow rows), `peb-s` (small: stones, FAQ, grow rows, TOC, more cards, tags, pebble highlight). Siblings alternate radii (`:nth-child(even)`) so a list never looks stamped.
- **Pebble highlight (`.peb`):** a word or phrase inside a heading sits on a tile-coloured `peb-s` pebble with the 2 px line, rotated -1.6°, behind the text. Colour via `--pc` (default butter). One per heading, on the payoff words.
- **Pills:** nav links, the language switch (with the 2 px line) and time chips are full pills.
- **Phones:** 50px outer / 42px screen radius, forest bezel; `.phone.sm` (240px, 42/35), `.phone.crop` (553/640 aspect with a bottom fade mask), prose figure phone (200px, 36/30).
- **Icon tiles:** `.grow .ic` is a near-circle (`50% 46% 52% 48%`) with the 2 px line on a tile colour.
- **Speech bubble:** `20px 22px 20px 6px`, the small corner pointing at the speaker.
- **Line icons:** inline SVG `<symbol>` sprite in each page, 24px viewBox, 2px round strokes, `currentColor`.

## Components

### Navigation
Sticky, sand at 86% with a 10px blur and `view-transition-name: nav` so it stays put across page loads. Brand = 38px app icon (10px radius) + cobalt mask wordmark (26px high). Links are Sora 600 15px pills; hover and `aria-current="page"` both get a sage fill, current adds an inset 2px forest ring. Language switch is an outlined pill (13px, tracking .04em). Under 720px only the language pill remains.

### Store label (the CTA)
Forest pill-pebble with a phone line icon, small line "Bientôt sur l'App Store", strong line "mollo pour iPhone". While no App Store URL exists it is a `<p class="store">`: no hover change, no press. When the link exists, make it an `<a class="store">` and it gets the forest-btn hover and `scale(.97)` press automatically. In the app box (on forest) it inverts to cream with no shadow.

### Path stones (hero fork)
A `fieldset` of three radio `label.stone`s laid across an SVG sage ribbon with a forest edge (`.fork-path`). Stones are staggered vertically (0, +16px, -2px) and use the three different pebble radii. Checked: lifts 4px, deeper shadow, fills butter / sky / moss-l by path, subline to warm ink. Hover (unchecked): sage. Focus: 3px cobalt ring on the label via `:has(input:focus-visible)`. The selection drives everything else by `:has()` with no JS: the matching `.answer` paragraph, the phone screen, and the mascot's turn. `?chemin=` / `?path=` preselects a stone (main.js).

### Phone frame
The only way an app screen appears. Forest bezel, lifted shadow, slight tilt (±2-2.5°). Hero phone stacks three `<picture>`s in one frame and crossfades them.

### Sheet
For the daily card screenshot, which is a sheet, not a full screen: cream pebble (`peb`), 2px line, lifted shadow, 2.5° tilt, no bezel.

### Grow list
Rows on cream `peb-s` pebbles, every even row indented 22px and on `peb-2`, so the list wanders like a path. Each row: 46px outlined icon tile (tile colour set inline per row), bold Sora 600 line, forest-soft subline.

### Ledger (night band)
No cards: rows separated by 2px dashed cream-at-22% rules, a 32px butter line icon, Caprasimo H3, cream-at-80% body. Left column is sticky with the proud mollo.

### FAQ
`<details>` on cream pebbles (alternating radii), Sora 600 summary, a CSS chevron drawn from two 2.5px forest borders that rotates 45° → 225°. Height animates via `::details-content` where supported. `.faq-plain` reuses it inside guides.

### Help box
Sky `peb-2` tile with resting mollo, Caprasimo strong heading, warm-ink text, helpline number as a `tel:` link. Appears on the home FAQ band and at the end of every guide.

### Footer
Sage CTA band with a Caprasimo H2 and the store label, then the giant sage-deep wordmark with mollo's head peeking up from below and a cream speech bubble; then the **guides strip** on night (butter "Guides" heading, inline list of guide links with moss underlines), then the **legal bar** on forest (sage text, cream on hover). Guide and legal pages use only the guides strip and legal bar.

### Article template (guides, Read mode)
- `.article-head`: sage band with 2px bottom line; crumbs (`›` text separator), Caprasimo H1 max 16ch, an answer-first paragraph, mascot on the right (hidden under 900px).
- `.prose`: 68ch, Caprasimo H2 with ids for the TOC, Sora 700 H3, moss-deep markers, `.callout` butter pebble for key facts, `figure` = small tilted phone + Caprasimo figcaption head, `.src` 14px sources.
- `.aside-box`: sticky stack of `.toc` (cream pebble, numbered links, no underline until hover) and `.app-box` (forest `peb`, icon, Caprasimo title, inverted store label).
- `.more`: sand strip with 2px top line and three cream pebble cards (Caprasimo title + subline), sage on hover, `scale(.98)` press.

### Legal template (`.doc`)
760px column, header with H1 + "Dernière mise à jour" and a resting mollo, a sage `peb` "En bref" summary first, Sora 700 H3, tables in `.table-scroll` with sage header and sage-deep row rules, butter `.contact-card` with a Caprasimo mail link.

### Imagery
- App UI only as real simulator screenshots, named `<lang>-<screen>.jpg|png` with a `.webp` twin, served through `<picture>` (webp source, jpg/png fallback), explicit `width`/`height`, lazy except the hero's first screen (preloaded, `fetchpriority="high"`). Each language uses its own screenshots; alt text describes what the screen shows.
- mollo appears only as the outlined kawaii PNGs in `assets/img/mollo-*.png` (happy, sleepy, proud, rest, head), decorative (`alt=""`, `aria-hidden`), at the edge of a composition.
- No mock UI built in HTML/CSS. The one exception is the hero notification, which reproduces the app's real morning notification copy and is `aria-hidden`.

### Motion
Curves are the app's (`mollo/src/theme.ts`): ease-out `cubic-bezier(0.23, 1, 0.32, 1)`, ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)`, drawer `cubic-bezier(0.32, 0.72, 0, 1)`.
- **Press:** `scale(.97)` over 140ms ease-out on brand, nav links, stones, store link; `.98` on more-cards, `.99` on FAQ summaries.
- **Swap:** 240ms ease-out crossfade with 2px blur (answers also rise 4px; screens scale from .985). Hidden answers keep `visibility` delayed by the swap so they leave the accessibility tree.
- **Hero entrance (the one authored moment):** H1 and lede fade up (600ms, lede +60ms); stones land 520ms at 160 / 210 / 260ms; phone rises out of an 8px blur (900ms at 180ms); mascot 520ms, notif 620ms, tags 700 / 760ms.
- **Mascot bob:** 5.5s ease-in-out, 6px, animated on `translate` so the path turn on `transform` (pause: +6px, -3°; mindful: +12px, +3°; 420ms) composes with it. main.js adds `.still` when the hero is off screen to stop the bob.
- **Reveal:** `.reveal` fades up 12px over 520ms when 12% visible; inside `.moments`, `.ledger`, `.grow` siblings stagger 50ms (`--d`). Only active under `.js`. One-off reveals: card flip (900ms) on the house phone, mollo's head rising in the footer (800ms).
- **Page changes:** cross-document view transitions (`@view-transition { navigation: auto }`), 220ms root crossfade, nav pinned by name.
- **Reduced motion:** entrance becomes a 300ms opacity fade; swaps keep only opacity and colour (no transform, no blur); no bob, no reveals, no flip, no view-transition animation, no smooth scroll.

## Do's and Don'ts

### Do:
- **Do** draw every container with `--line` (2px solid forest) and a pebble radius from `--peb`, `--peb-2` or `--peb-s`, alternating radii between siblings.
- **Do** put secondary text on coloured tiles in warm ink and on sand/sage/cream in forest-soft.
- **Do** keep the focus ring 3px cobalt with 3px offset; on night and forest grounds switch it to cobalt-on-dark.
- **Do** use the app's easing tokens and `--press` / `--swap` durations for any new interaction; new reveals use `.reveal`.
- **Do** add every new app screen as a real simulator capture `<lang>-<screen>.jpg` plus `.webp`, inside a `.phone` (or `.sheet` for sheets).
- **Do** type U+202F before `? ! : ;` and inside « » in French visible text.
- **Do** bump the `?v=` query on both `assets/style.css` and `assets/main.js` in every HTML file (FR and `en/`) whenever either file changes; all pages carry the same value.
- **Do** build each FR page's English twin in `en/` with the same structure and classes.

### Don't:
- **Don't** invent app UI in HTML/CSS or retouch screenshots into features the app does not have.
- **Don't** redraw, recolour or restyle mollo; use the existing PNGs.
- **Don't** use cobalt for links, buttons or tiles.
- **Don't** add a second authored animation or any looping motion besides the hero bob.
- **Don't** put forest-soft or white text on butter, sky, peach or moss-l.
- **Don't** use symmetric `border-radius` on content containers; the pills (nav, chips) and phone frames are the only regular shapes.
- **Don't** turn the store label into a link or add hover/press to it until the App Store URL exists.
