# Build order

Written 2026-08-09 for a fresh session. Read this first, then build in the order
below. Everything you need is already written down; nothing has to be re-derived.

## Where the spec lives

| Question | File |
|---|---|
| What pages exist, and how a visitor moves between them | `Fable/00-brief/ia.md` |
| Why the design is the way it is, and what is forbidden | `Fable/01-system/01-principles.md` |
| Colour, space, radius, grid | `Fable/01-system/02-foundations.md` |
| Type scale and axis settings | `Fable/01-system/03-typography.md` |
| Every motion value | `Fable/01-system/04-motion.md` |
| Component specs | `Fable/01-system/05-components.md` |
| The accessibility floor | `Fable/01-system/06-accessibility.md` |
| The light work band and the 3D specimen | `Fable/01-system/07-light-surface-and-specimen.md` |
| The case study page, carousels, failures | `Fable/01-system/08-case-study-page.md` |
| The about page components | `Fable/01-system/09-about-page.md` |
| The two project design system pages | `Fable/01-system/10-systems-pages.md` |
| Final copy, word for word | `Fable/02-content/02-home.md` |
| Labels, alt text rules, metadata | `Fable/02-content/04-microcopy.md` |
| What is still unknown | `Fable/02-content/05-gaps.md` |

Copy is final where it appears in `02-content`. Do not rewrite it. Slots marked
`[NEEDS: …]` are waiting on the author and should be left as visible placeholders
rather than filled with invented text.

## Already done

| | |
|---|---|
| `src/app/layout.tsx` | Three fonts wired through `next/font`, Geist removed, metadata set |
| `src/app/globals.css` | Nightwing palette on a single dark `:root`, `.dark` deleted, radius 4px, type scale, reduced-motion scroll guard |
| `src/components/motion/Reveal.tsx` | Three reveal tiers and the masked line reveal, both reduced-motion aware |
| `src/lib/cases.ts` | Both cases as typed data: copy, figures, grades, images, frame type |
| `public/work/` | Both hero screenshots |

`npm run build` passes. Two warnings about missing font metrics for the Google Sans
faces are expected and not errors.

## Build in this order

Priority is set by what a recruiter sees first. Stop at any point and the site is
still coherent.

**Steps 1, 2 and 4 are built.** Home page, apparatus, light band, 3D specimen,
live contrast table, both case page shells and the `/about` shell all render.
`npm run build` passes on four routes.

Remaining work, in the author's stated priority order.

### 1. The case study body

**Top priority.** Full spec in `08-case-study-page.md`.

Twelve sections, **problem first** by the author's instruction, which departs from
the reference and matches your own `02-summary.md` shape. Section 4 is *Where I was
wrong* and the author asked for it explicitly: real failure material for both cases
is listed in the spec, already written, already sourced.

Then the proof carousels. Measured off the reference: full bleed, scroll-snap,
slides at 66 to 88 percent so the next one peeks, two-part captions, 44x44
controls that disable at the ends rather than looping.

Build the section shells and carousels with headings in place and bodies as
`Pending` slots naming their source file. The copy is Opus's job and does not block
the components.

### 2. The about page

Full spec in `09-about-page.md`. Five components mapped against the reference:
`StatementBlock`, `ApproachGrid`, `Timeline`, `BeyondScreen`, `ClosingCTA`, plus
`ResumeDownload`.

**Build the components, leave the copy.** Every text slot is a visible `Pending`
naming its gap. Do not invent biography: it is the one thing this portfolio cannot
afford to get wrong.

Three of the reference's sections are deliberately cut, with reasons in the spec.

### 3. The systems pages

Full spec in `10-systems-pages.md`. **Not blocked any more:** gap 14 is closed, the
counts were read out of the source documents.

Two new routes, `/systems/routexplore` and `/systems/timetable`, showing the two
project design systems in full. The home section shrinks to a teaser plus the
specimen plus two entry cards.

The current `ContrastTable` shows the *portfolio's own* tokens, which is
self-referential. Repoint it at project tokens.

Source is the design system markdown in each project repo, not Figma. Read the real
hex values; do not retype them.

## Interaction quality

The author's explicit requirement is that interaction feels smooth. That is not a
vague ask, so here is what it means concretely.

**Motion values are already decided.** `04-motion.md` has every duration, easing
curve and reveal tier, measured from a running reference site rather than guessed.
Use those numbers. Two easing curves exist and there is no reason to introduce a
third.

**Reveals fire once.** `viewport={{ once: true }}`. Scrolling back up must not
re-trigger anything. On a long page, replaying reveals is what makes a site feel
twitchy.

**Hover is 250 to 450ms, entrances are 800ms, nothing in between.** Entrances use
tweens, interactions use springs at `stiffness: 520, damping: 25`. Do not mix.

**No layout shift.** Images need explicit dimensions or an aspect-ratio container.
The font metric warnings above mean text will reflow slightly on font load; keep
everything else stable.

**60fps or fix that case.** `filter: blur()` on large media is GPU-expensive. Do not
add `will-change` prophylactically. If a specific reveal drops frames, fix that
reveal rather than the system.

**Reduced motion is not optional.** Every reveal degrades to opacity only. The
reference site ships none of this and it is its clearest failure. `Reveal.tsx`
already handles it; anything new must too.

**Restraint is the point.** The hero has no imagery by decision. Do not compensate
with extra animation. A page that moves too much to fill space reads as generated.

## Rules that are easy to break

1. **No em dashes anywhere**, in code comments or copy. 150 were removed from these
   documents. See `02-content/01-voice.md`.
2. **No second accent colour.** One blue. If a state needs distinguishing, use
   shape, weight or position.
3. **No crime-scene decoration.** The case-file theme lives in structure and
   vocabulary only. `01-principles.md` lists what is banned.
4. **Scope figures, never impact metrics.** No user has used either product.
5. **`gsap` is installed but unused.** Do not reach for it to solve something
   `motion` already solves. `three` and R3F are now used, but only by the specimen
   in the systems section and nowhere else.
6. **Delete `src/app/sandbox/` and `StackCheck.tsx`** once the real pages exist.
   Keep `src/components/r3f/SceneCanvas.tsx` as the reference pattern for
   `ssr: false` dynamic loading; the specimen needs it.
7. **Blue fails contrast on the light band.** `signal` computes at 2.36:1 and
   `signal-dim` at 4.43:1, both under AA. The band's accent is `signal-deep`
   (#1866A8, 5.07:1). Computed live in `ContrastTable.tsx`; estimates were
   wrong once already, so do not trust eyeballed blues on paper.

## Still open

16 gaps in `02-content/05-gaps.md`. None block steps 1 to 3. Gap 14 closed
2026-08-09: timetable is 22 generic plus 13 domain, 35 total; RouteXplore is 25
plus 23, 48 total.

**No naming decisions are open.** `Work` stays as the nav label and `/work/{slug}`
stays as the route, resolved by the author 2026-08-09. `Cases` was considered as
the on-theme alternative and declined. Do not raise it again mid-build; the theme
lives in the apparatus and the vocabulary, not in the nav label.
