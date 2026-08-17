# The case study page

Build priority 1. Written 2026-08-09 for Fable.

Both routes already exist and render the header, status, confidence, hero image,
Problem/Move/Result and the next-case loop. This document specifies what replaces
the pending placeholder: the long-form body, the proof carousels, and the deck.

## Section order

**Problem first**, by the author's instruction. This departs from the reference,
which opens on outcome, and it matches the shape your own `02-summary.md` files
already use: Problem, Move, Result.

| # | Section | Heading is a sentence | Source |
|---|---|---|---|
| 1 | The problem | already written, `entry.problem` | `02-summary.md` |
| 2 | What the tool is and who touches it | `03-narrative.md` | |
| 3 | What I could actually confirm | `03-narrative.md`, `RESEARCH_SYNTHESIS.md` | |
| 4 | Where I was wrong | `05-exploration.yaml`, `10-testing.md`, `11-ai-log.md` | |
| 5 | The decision that changed it | `06-interactions.md` | |
| 6 | What I built | `04-flow.yaml`, `06-interactions.md` + **proof carousel** | |
| 7 | Under the hood | `01-meta.json` implementation block | |
| 8 | States and edges | `07-states.csv`, `09-responsive.md` | |
| 9 | Accessibility | `08-accessibility.md` | |
| 10 | What a checker enforces | `10-testing.md` | |
| 11 | What is not done | `01-meta.json` confidence note | |
| 12 | What I learned | `12-outcome.md` | |

Sections 3, 4, 10 and 11 have no equivalent on the reference site. They exist
because the material exists, and together they are the portfolio's actual
argument.

Every heading is a sentence. No `Problem`, `Process`, `Solution`, `Research`,
`Outcome`. See `02-content/01-voice.md`.

## Section 4: where I was wrong

The author asked for failures explicitly. Do not soften them and do not bury them
at the end. A designer who names a wrong turn before showing the fix is the whole
credibility mechanism, and it is the section most portfolios omit.

Real material, already written:

**Case 1, timetable**
- The backend deviates from `PROJECT_BRIEF.md`, which locked the stack as React,
  Node and SQL and said it was not to be revisited without critical reason. The
  backend is FastAPI in Python. No decision record explains the change. The meta
  file records it as "an unexplained deviation rather than presented as the plan".
- A naming collision in the sample data: the lab coordinator and a faculty member
  share an initial and surname despite being different people from different pools.
- Copy templates in three documents name a faculty member who does not match the
  record in the file. Templates rather than data, but a reader cannot tell.

**Case 2, RouteXplore**
- The Figma plugin that generated all 85 screens went uncommitted for the length of
  the project and disappeared from disk on 2026-08-05, recovered and committed the
  next day. The meta file says it best: "the near miss is the useful part: the tool
  generating 85 screens was refined for days and backed up never."
- A research finding about a hybrid email approval flow still stands, but the
  design stopped accommodating it. `RESEARCH_SYNTHESIS.md` keeps the finding and
  marks the change, because "a later design decision cannot make a past observation
  untrue".

That last one is the strongest item in either case. It is a designer keeping a
record honest against their own later decision.

Grade these `EVIDENCE` where an artifact exists, and never `ASSUMPTION`. A recorded
mistake is a fact.

## The proof carousel

Measured from the reference, which runs five of these on one page. Numbers below
are its actual values.

### Container

```
display: flex
scroll-snap-type: x mandatory
overflow-x: auto
scrollbar hidden
gap: 8px, 12px at sm
scroll-behavior: smooth
padding-block: 16px with -16px margin, so focus rings are not clipped
```

Full bleed. The reference breaks the carousel out of its container with
`left-1/2 w-screen -translate-x-1/2`, so the strip runs edge to edge while the
prose around it stays at measure.

### Slides

```
flex-shrink: 0
scroll-snap-align: start
basis: calc(100% - 24px) → 88% sm → 80% md → 72% lg → 66% xl
```

**The next slide always peeks.** That is the whole reason the widths stop at 66%
rather than filling. A slide at 100% looks like a static image and nobody scrolls
it. Do not change these to full width.

### Captions

Two parts, and this pattern is worth copying exactly:

```
<bold lead, a complete sentence, ending in a full stop>
<muted continuation, what you are actually looking at>
```

From the reference:

> **One home for every script.** Development, production, and marketing all read,
> search, and analyze from the same source.

The lead makes a claim. The continuation is the evidence for it. That is the same
move the apparatus makes, in a caption, so the two systems reinforce each other
rather than competing.

Write yours the same way:

> **A blocking conflict cannot be saved.** The dialog offers a fix or a cancel, and
> there is no third option that writes the conflict to the database.

### Controls

| Control | Reference spec |
|---|---|
| Prev / next | 44x44 (`h-11 w-11`), 40x40 at md, `touch-manipulation`, rounded-full, 1px border, `active:scale-90`, **`disabled` at the ends** |
| Dots | 32x32 hit area, inner bar `h-2.5`. Active dot widens to `26px` and takes the accent colour. `aria-current="true"` on the active one. |

The carousel does **not** loop. Prev is disabled on the first slide, next on the
last. Looping a proof strip hides where the evidence ends.

Name the controls after their contents. The reference uses "Previous feature"
where the carousel holds features rather than screens, and that reads better than
"slide" every time. `aria-label="Go to slide 3"` on dots.

### Zoom

The whole slide is a `<button>` that opens a lightbox. `cursor-zoom-in`. The
button carries the full description, not the filename:
`aria-label="View full screen: ..."`.

Lightbox traps focus, closes on `Escape`, returns focus to the slide that opened it.

### Which carousels each case gets

One per evidence category that has material worth showing:

| Carousel | Case 1 | Case 2 |
|---|---|---|
| Final screens | 24 available | 5 available |
| Explorations, alternates rejected | 18 | 15 |
| State captures | 18 | 5 |
| Flow diagrams | 3 SVG | 2 SVG |
| Wireframes | 12 | 7 |

Do not ship all of them. Pick the strongest four to six slides per carousel. The
explorations carousel is the most valuable and the one the reference has no
equivalent for: label the rejected alternates as rejected, since that is the point
of showing them.

## The deck

`DeckLink`, specified in `05-components.md`. Twice per page: under the header and
again before the next-case link.

The reference has no deck. Its only PDF is the CV on the home page. This is an
addition, not a copy.

Both PDFs are still unexported, gap 21. Until they exist the component renders its
pending state rather than a dead link.

## Motion

Everything from `04-motion.md` applies unchanged. Specific to this page:

- Carousels use native scroll-snap with `scroll-behavior: smooth`, and fall back to
  `auto` under reduced motion. Do not animate the scroll in JavaScript.
- Slides reveal at the media tier as the carousel enters the viewport, once.
- Dot transitions are 300ms, matching the reference.
- The next-case link's arrow translates 4px on hover, 300ms, matching the work rows.

## Data

Extend `src/lib/cases.ts` rather than introducing a CMS. The long-form content is
two fixed cases and will not change often, and a typed object keeps the copy in
version control next to everything else.

Suggested shape:

```ts
sections: {
  id: string;
  heading: string;          // a sentence
  body: string[];           // paragraphs
  grade?: { grade: Grade; detail: string };
  carousel?: {
    label: string;          // "feature", "screen", "exploration"
    slides: { src: string; alt: string; lead: string; rest: string;
              rejected?: boolean }[];
  };
}[]
```

Copy for these sections is not yet written. Render the section shells with their
headings and leave the bodies as visible `Pending` slots naming the source file, so
Opus can fill them without touching the components.
