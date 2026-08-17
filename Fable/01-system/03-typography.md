# Typography

**Finalized.** Three families, assigned by role.

| Family | Role | Axes (from `next/font` font-data) |
|---|---|---|
| **Bricolage Grotesque** | Display headings, hero text, section titles | `opsz` · `wdth` · `wght` 200-800 |
| **Google Sans Flex** | Subheads, body, UI text | `wght` 100-1000 · `wdth` · `opsz` · `GRAD` · `ROND` · `slnt` |
| **Google Sans Code** | Tags, case IDs, data labels, epistemic badges | `wght` 300-800 · `MONO` |

Corrected 2026-08-09. An earlier version of this table listed fewer axes, taken
from CSS API probes that used wrong ranges. The list above comes from
`node_modules/next/dist/compiled/@next/font/dist/google/font-data.json`, which is
what `next/font/google` actually validates against.

**Only request the axes in use.** Each one costs bytes. In practice:

| Family | Axes requested |
|---|---|
| Bricolage Grotesque | `opsz`, `wdth` (plus `wght`, always included) |
| Google Sans Flex | none beyond `wght` |
| Google Sans Code | none beyond `wght` |

All three load through `next/font/google`. **Replace the scaffold's Geist and
Geist Mono**, which are the `create-next-app` defaults.

## The shape of it

Expressive at the top, invisible in the middle, technical in the margin.

Bricolage Grotesque carries all the personality. It is a deliberately irregular
grotesque, and the mixed-genre detailing is the point of it. It is the only place
on the site where the type is allowed to have an opinion.

Google Sans Flex is chosen to get out of the way. The case studies are long, and a
body face that competes with the display face makes them tiring.

Google Sans Code carries the epistemic badges, which are the signature described in
`01-principles.md`. It is doing structural work, not decorating captions.

## Three things this stack constrains

Recorded because they are consequences of the choice, not objections to it.

**1. No italic exists in any of the three.** None ships an `ital` axis.

Never set `font-style: italic`. The browser will synthesize an oblique by shearing
the glyphs, and on a grotesque with irregular detailing it looks broken. See
*Emphasis* below for what replaces it.

Google Sans Flex does carry a **`slnt`** axis, which is a designed slant rather
than a synthetic shear, so it is technically usable. It stays unused. A slant is
not an italic, it would apply to only one of the three families, and the emphasis
mechanisms below already cover every case. Recorded so it is not discovered later
and switched on as a fix for a problem that does not exist.

**2. Flex and Code share Google brand DNA**, so the contrast between body text and
the apparatus is lower than it would be across unrelated families. The apparatus is
the signature and it has to stay distinct, so it leans harder on case, tracking and
colour rather than on letterform difference. Check this early. If a badge reads as
body text at a glance, the signature is not working.

**3. Google Sans Flex is a UI and brand face doing long-form duty.** Faces built for
interface text can tire the eye across 15-section case studies. Compensated below
with a larger size, more leading, and a shorter measure than a text face would need.
If reading still feels heavy in testing, the lever is leading before size.

## Scale

`1.25` ratio from a `17px` body. Body is larger than the usual 16px because the
reading load is heavy.

| Token | Size / line-height | Family | Settings |
|---|---|---|---|
| `display` | 56 / 1.02 | Bricolage Grotesque | `wght 600` · `wdth 100` · `opsz 96` · track `-0.02em` |
| `h1` | 40 / 1.10 | Bricolage Grotesque | `wght 600` · `wdth 90` · `opsz 40` · track `-0.015em` |
| `h2` | 28 / 1.20 | Bricolage Grotesque | `wght 500` · `wdth 100` · `opsz 28` · track `-0.01em` |
| `h3` | 20 / 1.35 | Google Sans Flex | `wght 600` |
| `lead` | 20 / 1.55 | Google Sans Flex | `wght 400` |
| `body` | 17 / 1.70 | Google Sans Flex | `wght 400` |
| `body-sm` | 15 / 1.60 | Google Sans Flex | `wght 400` |
| `figure` | 15 / 1.30 | Google Sans Code | `wght 500` · tabular |
| `badge` | 12 / 1.20 | Google Sans Code | `wght 500` · track `0.08em` · uppercase |
| `meta` | 12 / 1.40 | Google Sans Code | `wght 400` |

**The display face stops at `h2`.** `h3` and below are Google Sans Flex. This is
the handoff rule. Bricolage at 20px loses its character and starts to look merely
odd, and a subhead is not a place for personality.

Mobile: `display` 36, `h1` 30, `h2` 23. Body does not shrink.

## Axis rules

**Bricolage `opsz` tracks the rendered size.** Set `font-optical-sizing: auto`, or
set `opsz` explicitly to match the px value. This is the axis that makes the face
work at both 56px and 28px; ignoring it is the most common way to make Bricolage
look wrong.

**Bricolage `wdth` narrows for length, not for style.** `h1` sits at 90 because case
study titles are long. "Redesigning a scheduling tool around state, safety, and
setup" needs the room. Display and `h2` stay at 100. Never go below 85; the face
gets cramped and the irregular details collide.

**Google Sans Flex `ROND` stays at 0.** The roundness axis is available and
deliberately unused, because rounder letterforms read friendlier, which is wrong for
material about conflict severity and unverified findings. Recorded so it is not
discovered later and switched on without a reason.

**Google Sans Flex `wdth` stays at 100** in running text. Available for UI labels in
tight spaces if genuinely needed.

## Emphasis, without italic

The old system used a serif italic to mark interpretation. That mechanism is gone
with the typeface, and it is not replaced with a fake one.

| Need | Mechanism |
|---|---|
| Stress in a sentence | Google Sans Flex `wght 600`. Sparingly. |
| Interpretation vs evidence | The `INFERENCE` badge already does this. It was always the better carrier. |
| Product, case or file names in running text | Google Sans Code at the same size, `wght 400`. Not quoted, not slanted. |
| A quoted line from source material | Blockquote with a left rule. No italic, no quotation marks in the type. |

If a sentence seems to need italics, it usually needs rewriting. That is the same
rule as before, now with no escape hatch.

## Setting rules

**Uppercase appears in exactly one place: Google Sans Code badges and eyebrows**,
tracked `0.08em`. Everything else on the site is sentence case, headings included.

**Figures are never tracked or uppercased.** `59 screens · 343 links` sets
lowercase at normal tracking, because it is data being read, not a label being
announced. Use `font-variant-numeric: tabular-nums` wherever numbers stack.

**Do not letterspace Google Sans Flex.** It is drawn correctly. Negative tracking
belongs to Bricolage at display sizes only.

**Headings are sentences.** From `02-content/01-voice.md`: no `Problem`, `Process`,
`Solution` section words. A heading states something.

## Weights in use

Restricted deliberately, despite the axes allowing far more.

| Family | Weights |
|---|---|
| Bricolage Grotesque | 500, 600 |
| Google Sans Flex | 400, 600 |
| Google Sans Code | 400, 500 |

Six instances across three families. Bricolage above 600 gets heavy enough to fight
the page; Flex at 600 is already doing the work italics used to.

## Measure

**64ch**, down from the 68ch in `02-foundations.md`, which assumed a serif. A sans
at 17px wants a shorter line. Foundations has been updated to match.

## Loading

Three variable families with six axes between them is real payload. Discipline:

- Subset to `latin` only
- `display: "swap"`
- Preload `Google Sans Flex` only, since it renders first and most
- Expose as CSS variables (`--font-display`, `--font-sans`, `--font-mono`) and wire
  them into the `@theme inline` block already in `src/app/globals.css`
- Bricolage is used in few places; check whether the `wdth` axis is worth its bytes
  once real page weight is measurable

## To verify before build

| Item | Why |
|---|---|
| Badge legibility at 12px against body text | Flex and Code share DNA. See constraint 2. |
| Bricolage `wdth 90` with the longest real case title | The `h1` setting is untested against real strings |
| Body reading comfort at 17/1.7/64ch | A UI face over a 31,000px page. See constraint 3. |
| Total font payload | Three variable families, six axes |
