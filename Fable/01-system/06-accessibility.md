# Accessibility

RouteXplore verified 70 colour pairings at WCAG AA and AAA in both modes, and shipped
a `check:a11y` gate that failed the build otherwise. This portfolio is the artifact
arguing that that work was real. It has to clear the same bar.

Target: **WCAG 2.2 AA**, with AAA on body text.

## Open, not done

Stated plainly because the design system this portfolio describes has a rule about
saying what is unverified.

| Item | Status |
|---|---|
| Contrast ratios in `02-foundations.md` | **Estimated, not measured.** Verify every pairing before build. Single mode, so one pass. |
| `signal-dim` on `night` | **Likely the failure.** Estimated ~4.0:1, which may miss AA for normal text. If it does, set `INFERENCE` in `ash` and let the solid rule carry the grade. |
| Google Sans Code badges at 12px in a 200px column | **Unverified.** Coupled to the apparatus width. See `03-typography.md`. |
| Badge distinguishable from body text at a glance | **Unverified.** Google Sans Flex and Google Sans Code share brand DNA, so letterform contrast is low. Case, tracking and colour carry the distinction instead. |
| Screen reader pass on the apparatus | **Not designed yet.** See below. |
| Keyboard path through `EvidenceGrid` | **Not designed yet.** |

## The apparatus needs a screen reader design

This is the hardest accessibility problem in the system and it is unsolved.

Visually, a marker sits in a margin beside the claim it annotates. For a screen
reader that spatial relationship does not exist, and the reading order matters:
a `EVIDENCE` announced before its paragraph is noise; announced after, it is
provenance.

Working direction, to be tested rather than assumed:

- The marker is associated with its block via `aria-describedby`, not read as a
  standalone list item
- Marker text expands for assistive tech, since `EVIDENCE` alone is jargon, so the
  accessible name reads closer to "evidence: 59 screens, 343 links"
- The `Legend` carries an `id` and is referenced, so the code is explained once
- The apparatus is not a `<nav>`, not a `<table>`, and not `aria-hidden`

Test with a real screen reader before shipping. If it does not work, the apparatus
changes. The signature is not worth an inaccessible page.

## Colour

Colour distinguishes the grades, so it cannot be the only signal. Two independent
cues carry it:

1. **Rule shape.** Solid for settled grades, dashed for `ASSUMPTION`. This is a
   shape difference, so it survives greyscale, colour blindness, and forced-colours
   mode.
2. **The text label is always present.** Grades are never reduced to a coloured dot
   or an icon.

Either cue alone is sufficient. That is the test.

`steel` at ~1.5:1 is below every text threshold. It is a hairline by design, and
nothing meaningful may be encoded in a rule's colour alone, which is exactly why
the solid/dashed distinction exists rather than a second accent hue.

**Single mode.** The site is dark only, so there is one set of pairings to verify
rather than two. It also means the palette cannot rely on a light fallback if a
pairing fails. Fix the token rather than the mode.

**Forced-colours mode.** Windows high-contrast overrides `signal` and `steel`
entirely. Verify the dashed/solid rules survive, since at that point they are the
only grade cue left.

## The deck PDFs

A PDF exported straight from Figma Slides is untagged: no heading structure,
no reading order, no alt text on images. It is close to unusable with a screen
reader, and that will not change without deliberate work.

The position, recorded so it is a decision rather than an oversight:

**The case study page is the accessible equivalent.** It carries the same argument
in real HTML with real headings, real alt text and a real reading order. The PDF is
a convenience format for skimming and presenting, not the only route to the
content. Nobody is shut out of the argument by an untagged PDF, because the
argument is on the page.

That holds only while the page and the deck actually say the same thing. If the
deck ever contains something the page does not, it stops being a convenience and
becomes an accessibility failure.

Minimums regardless:

- The link states format, slide count and file size. See `05-components.md`.
- The PDF has a real document title in its metadata, not `Untitled` or the Figma
  file key
- Target under **5 MB**. Figma exports images at full resolution and decks
  routinely come out at 30 MB+; compress before shipping
- If a deck is ever the only place something lives, tag the PDF properly or move
  that content onto the page

## Motion

Full spec in `04-motion.md`. The requirements, restated because this is where they
get skipped:

- Every reveal degrades to opacity-only or none under `prefers-reduced-motion: reduce`
- `scroll-behavior` falls back to `auto`
- **Autoplaying video pauses and gains a visible play control.** This is the one most
  often missed, and on a page built around video evidence it is the one that matters.

## Keyboard

- Visible focus on every interactive element. Do not remove the outline; restyle it
  to `signal` with a 2px offset. On a near-black ground the default browser outline
  is close to invisible, so this is required rather than cosmetic.
- Focus order follows reading order. The apparatus column comes after its text
  block in the DOM even though it renders to the left.
- Skip link to main content, first in tab order.
- `EvidenceGrid` lightbox traps focus while open, returns focus to the trigger on
  close, closes on `Escape`.

## Structure

- One `<h1>` per page. Case studies use the case title, not the site name.
- Headings do not skip levels. The 15-section case spine in `00-brief/ia.md` maps to
  `h2`, with `h3` beneath.
- Section anchors (`#work`, `#systems`, `#about`, `#contact`) target real landmarks.
- Images carry real alt text. Evidence screenshots describe **what the screen shows**,
  not the filename. `05-render-error-avatar-name-undefined.png` is not alt text.
- Decorative rules and markers' colour bars are `aria-hidden`.

## Targets and text

- Interactive targets 44×44 minimum, including the small mono links in `Contact`.
  Mono at 12px is easy to under-size, so check it.
- Text reflows to 320px with no horizontal scroll. `StateTable` scrolls inside its
  own container; the page body never does.
- Supports 200% zoom without loss of content.

## A gate, eventually

RouteXplore's `npm run verify` ran eight gates and blocked the build on failure.
The equivalent here is smaller but worth having before launch:

| Gate | Proves |
|---|---|
| `check:contrast` | Every token pairing meets its target |
| `check:motion` | No transition bypasses the reduced-motion guard |
| `check:alt` | No image ships without alt text |
| `check:grade` | No grade renders with colour as its only cue |

Not required to start building. Required before it goes public.
