# The about page

Build priority 2, after the case study pages. Written 2026-08-09 for Fable.

**Build the components, leave the copy.** Every text slot renders as a visible
`Pending` naming its gap number, so Opus can fill them later without touching a
component. Do not invent biography.

The shell at `src/app/about/page.tsx` currently lists the sections flat. This
replaces it with the real components.

## Mapped against the reference

His page runs eight sections. Five transfer, three do not.

| Reference section | Here | Notes |
|---|---|---|
| Statement block, "Lead Interaction Designer at Netflix. / Systems thinker. / Optimist about AI." | **Opening** | Transfers exactly. The strongest device on his page. |
| "How I work." | **How I work** | 2x2 grid. Transfers. |
| "A working decade." | **What I have built** | Timeline. Adapted: no decade, but there is a real sequence. |
| "Also showing up elsewhere." | cut | No speaking engagements. Do not manufacture a section. |
| "Kind words from people I've worked with" | cut | Both projects are solo. Decided in `02-content/03-about.md`. |
| "Off the clock." | **Beyond the screen** | His eyebrow for that section is literally `BEYOND THE SCREEN`, which is where the author's name for it came from. Transfers. |
| "Let's make something good." | **Closing** | Centred CTA. Transfers. |
| CV download | **Resume** | Blocked on gap 24. |

## Components

### `StatementBlock`

The opening. His pattern, and it is worth copying precisely.

```
MICHAEL, LAS VEGAS, 2026        eyebrow, mono, uppercase, tracked

Lead Interaction Designer       h1, display face
at Netflix.
Systems thinker.                h2, display face, same block
Optimist about AI.

I thrive where there isn't an   body paragraph below
obvious answer...
```

Three short declaratives stacked as separate lines, each a complete sentence
ending in a full stop. First line is the `<h1>`, the rest are `<h2>`, all set at
the same visual scale so they read as one block.

It works because it is pure typography with no imagery, which suits Bricolage
Grotesque at `display` scale and suits a page with no photograph of the author.

Eyebrow here reads `GADDANGI SAI PRAKASH, VISAKHAPATNAM, 2026`.

The three lines are gap 5. Render the block with three pending lines rather than
placeholder sentences, so the structure is visible and the copy is obviously
absent.

Motion: each line uses the masked line reveal from `Reveal.tsx`, staggered 80ms,
same as the home hero. This is the second and last place that technique appears.
Do not use it a third time.

### `ApproachGrid`

"How I work." A 2x2 grid, `328px` columns on his page, four cards. Each card is a
short title and a paragraph:

> **Start with the hard question**
> Most briefs arrive half-formed. I get to the real problem first, usually by
> rewriting the brief itself.

Four cards here, all pending. The material exists in
`02-content/03-about.md` section 2 but two of its claims are unverified inferences
(gaps 18 and 19), so it does not ship until confirmed.

Eyebrow: `APPROACH`.

Cards get a hairline top rule rather than a border box. `01-principles.md` bans
boxes that do not carry information, and a four-up grid already reads as four
things without needing outlines.

### `Timeline`

"A working decade." His is a date-range spine with company, role and location per
entry.

There is no decade here, but there is a real sequence and it should be shown
rather than avoided:

| Range | Entry | Detail |
|---|---|---|
| 2021 – 2025 | B.Tech, Computer Science & Engineering | MVGR College of Engineering, Vizianagaram |
| 2026 | Google UX Design Professional Certificate | Coursera |
| 2026 | Automated timetable generator | Interaction design through to a running build |
| 2026 | RouteXplore | Product design through to a running build |

Four entries reads as a sequence rather than a thin decade. Do not pad it.

Left column is the range in mono, right column is the entry in the body face with
a muted detail line. Hairline rule between entries, no cards.

### `BeyondScreen`

His "Off the clock." A three-column grid, six items, each a label and a detail:

```
Las Vegas          3 iced coffees        On repeat
by way of Toronto  before noon, usually  reggaeton to metal to electronic
```

Label in the body face, detail in mono and muted. The pairing is what makes it
read as personal rather than as a stat block.

All six are gap 7 and may not exist. **Build the component to take two to six
items and lay out accordingly**, because the honest version of this section may be
three items, and a three-item grid must not look like a broken six-item one.

If the author has no material, the whole section is cut. That is written into
`02-content/03-about.md` and it still holds.

### `ResumeDownload`

Same shape as `DeckLink` in `05-components.md`: `slate` panel, `steel` hairline,
format and size stated.

**Blocked on gap 24.** The resume currently contradicts both case studies on user
interviews, on Firebase, and on real-time maps. Render the pending state naming
gap 24 rather than linking a file that disagrees with the pages around it.

### `ClosingCTA`

His is centred: a heading, "Say hi", "Download resume", and `← BACK TO WORK`.

Here:

```
                [heading, gap 12]

        Say hello        Download resume

              ← Back to work
```

The heading depends on gap 12, what the author wants to happen next, and the file
already notes that a portfolio aimed at a first role reads differently from one
aimed at clients. Pending until then.

`← Back to work` returns to `/#work`. It matters: `/about` keeps the nav, unlike
case study pages, but a reader who has scrolled the whole page should not have to
travel back up to leave.

## What this page does not get

- No photograph. There is none, and a stock portrait would be worse than nothing.
- No testimonials. Recorded twice now.
- No skills bars, no tool logo wall, no percentage proficiencies.
- No "Also showing up elsewhere" until there is somewhere else.

## Motion

From `04-motion.md`, unchanged. Section-tier reveals on each block, text-tier
inside grids, staggered 50ms across grid children so a four-up does not land as one
slab.

Reveals fire once. The masked line reveal appears in `StatementBlock` and nowhere
else on this page.
