# Foundations

Colour, space, radius. Typography is in `03-typography.md`.

Single mode, dark only. There is no light theme. See `01-principles.md`.

Hex is canonical. The project ships shadcn/ui with oklch values in
`src/app/globals.css`; these convert at implementation time, and the oklch figures
below are approximate and **must be verified in a converter before use**, not
trusted from this document.

## Palette

Nightwing. A blue-black ground, cool neutral text, and one electric azure that
carries the whole identity.

The ground is deliberately **blue-black, not neutral black**. Pure `#000` under a
blue accent reads as a generic dark theme; a ground with blue in it reads as one
colour family, which is what makes the palette feel chosen rather than defaulted.

| Token | Hex | oklch (verify) | Role |
|---|---|---|---|
| `night` | `#0A0F16` | ~`oklch(0.166 0.014 250)` | Page ground |
| `slate` | `#131B24` | ~`oklch(0.223 0.017 248)` | Raised surface, cards, specimens |
| `steel` | `#1E2A36` | ~`oklch(0.294 0.023 248)` | Rules, borders, dividers |
| `bone` | `#E6EDF3` | ~`oklch(0.933 0.008 240)` | Primary text |
| `ash` | `#8A9BA8` | ~`oklch(0.664 0.024 240)` | Secondary text |
| `signal` | `#2E9FFF` | ~`oklch(0.696 0.157 252)` | The accent. Evidence, links, focus. |
| `signal-dim` | `#1B6FB8` | ~`oklch(0.518 0.116 252)` | Inference. A quieter grade of the same blue. |

Seven tokens. No second accent: no red, no amber, no green. If a state needs
distinguishing, it uses shape, weight or position, not a new hue.

### What `signal` is for

`signal` marks **what is known**, plus the things a reader acts on:

- `EVIDENCE` and `TESTIMONY` grades in the apparatus
- Links and their focus rings
- The active nav item
- Live figures inside `SystemSpecimen`

`signal-dim` marks `INFERENCE` only.

`ASSUMPTION` takes no colour at all, just `ash` text with a dashed `steel` rule.
Solid is settled, dashed is open. The shape difference is the primary cue, which is
why the grade survives being read in greyscale.

This is reversed from an earlier version of this system, which put colour on
uncertainty. See `01-principles.md` for why it changed.

## Contrast

Estimated ratios against `night` (`#0A0F16`), pending verification:

| Pairing | Est. ratio | Target |
|---|---|---|
| `bone` on `night` | ~15:1 | AAA |
| `ash` on `night` | ~7:1 | AA, near AAA |
| `signal` on `night` | ~7.5:1 | AAA large, AA normal |
| `signal-dim` on `night` | ~4.0:1 | **Borderline.** Verify first. |
| `bone` on `slate` | ~12:1 | AAA |
| `steel` on `night` | ~1.5:1 | Non-text only |

Two things to act on:

**`signal-dim` is the risk.** At an estimated 4.0:1 it may fail AA for normal text.
If it does, either lighten it or set `INFERENCE` in `ash` and let the solid rule
carry the grade. Do not ship it unverified.

**`steel` is deliberately below every text threshold.** It is a hairline. Nothing
meaningful may be encoded in a rule's colour alone, which is exactly why the
solid/dashed distinction exists.

Single mode halves this work: one set of pairings, not two. RouteXplore verified 70
across two modes; this should be held to the same standard across one. Tracked in
`06-accessibility.md`.

## The site's mode is not the work's modes

Stated explicitly because it is easy to conflate, and conflating it would delete
evidence.

| | Modes |
|---|---|
| **This portfolio**, every page, case studies included | Dark only |
| **The work shown inside it**: RouteXplore's 85 screens, its design system, its evidence images | Light and dark, as built |

Single mode is a decision about the site's chrome. It is not a claim about the
work, and the work must not be recoloured, filtered, or shown dark-only to match
the page.

RouteXplore's strongest single figure is 70 colour pairings verified at AA and AAA
**in both modes**. Suppressing the light mode to keep the page tonally consistent
would hide the best evidence in the portfolio in order to protect a styling
preference. Never do that.

The presentation problem this creates, light-mode artifacts on a near-black
ground, is solved by framing rather than suppression. See `05-components.md`,
`Figure` and `SystemSpecimen`.

## Implementing over the scaffold

`src/app/globals.css` currently carries shadcn `base-nova` in oklch, with a `:root`
light block and a `.dark` block, both neutral (chroma 0).

Replace both with a single `:root`. Delete the `.dark` block and the
`@custom-variant dark` declaration. There is no second mode to switch to.

Set `color-scheme: dark` on `:root` so native form controls, scrollbars and
autofill match the palette instead of rendering light.

Map the tokens onto shadcn's names so its components inherit correctly rather than
needing per-component overrides:

| shadcn | Token |
|---|---|
| `--background` | `night` |
| `--card`, `--popover` | `slate` |
| `--foreground`, `--card-foreground` | `bone` |
| `--muted-foreground` | `ash` |
| `--border`, `--input` | `steel` |
| `--primary`, `--ring` | `signal` |
| `--primary-foreground` | `night` |

`--destructive` keeps its default. Nothing on the site uses it, and inventing a
themed error colour for a page with no error states would violate the no-second-accent
rule.

## Space

A 4px base, used as a restricted set rather than a continuous scale. Long-form
reading needs few large confident intervals rather than fourteen options.

| Token | Value | Use |
|---|---|---|
| `space-1` | 4px | Icon gaps, grade to rule |
| `space-2` | 8px | Inside small components |
| `space-3` | 16px | Paragraph rhythm, card padding |
| `space-4` | 24px | Between related blocks |
| `space-6` | 48px | Between subsections |
| `space-10` | 96px | Between major sections |
| `space-16` | 160px | Section to section on the home scroll |

Nothing between 96 and 160. If a gap seems to need one, the sections are probably a
single section.

## Measure and grid

A text column with an evidence margin. The apparatus sits beside the text, the
way an annotated case file does.

```
┌──────────────┬────────────────────────────────────┐
│  apparatus   │  text column                       │
│  200px       │  max 64ch                          │
│              │                                    │
│ │ EVIDENCE   │  Body sets here at a comfortable   │
│ │ 59 screens │  measure, running about sixty-     │
│ │ 343 links  │  four characters per line.         │
│              │                                    │
│ ┊ ASSUMPTION │  ┌──────────────────────────────┐  │
│ ┊ no users   │  │  media, full measure          │  │
│              │  └──────────────────────────────┘  │
└──────────────┴────────────────────────────────────┘
   solid rule = settled · dashed rule = open
```

The media block appears on **case study pages only**. The home page carries no
imagery, so there the text column is text throughout and the apparatus does the
structural work alone. See `05-components.md`, *Media scope*.

| Property | Value |
|---|---|
| Text measure | `64ch` maximum |
| Apparatus column | `200px` fixed |
| Gutter | `48px` |
| Total content width | `min(1120px, 100vw - 2 × page-margin)` |
| Page margin | `24px` mobile, `64px` desktop |

Below `900px` the apparatus collapses. Grades move inline, above the block they
annotate, on one line, rule to the left. They do not disappear, because the apparatus is
the signature, and it survives on mobile.

## Radius

The scaffold ships `--radius: 0.625rem` (10px). Override to **4px**.

Tighter than the 6px specified before the theme changed. A case file is squared off;
soft corners read as consumer-app friendliness, which is the wrong register for
graded evidence on a night ground.

| Token | Value | Use |
|---|---|---|
| `radius-none` | 0 | Grade rules, tags, dividers |
| `radius` | 4px | Cards, media, inputs, specimens |
| `radius-full` | 999px | Nothing. Do not introduce a pill. |

## Depth

**No shadows.** On a near-black ground a drop shadow is invisible or muddy.

Elevation is expressed by surface only: `night` for the page, `slate` for anything
raised, `steel` for the hairline between them. Three levels, no more. If something
needs to appear above `slate`, it needs a rule, not a fourth grey.

No glow effects on `signal`. A blue glow on a dark ground is the single fastest way
to make this palette look like a generic tech landing page.
