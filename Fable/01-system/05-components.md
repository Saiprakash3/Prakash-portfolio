# Components

Inventory for the routes in `00-brief/ia.md`. Small on purpose, because four routes do not
need a component library, they need about a dozen well-made pieces.

shadcn/ui is initialised in the project (`base-nova`, neutral). Take from it only
what earns its place; most of this is bespoke because most of it is specific.

## The apparatus

The signature component. Everything else is ordinary.

### `Marker`

```
EVIDENCE          ← Google Sans Code 500, 12px, tracked 0.08em, uppercase
59 screens        ← Google Sans Code 400, 12px, normal tracking, lowercase
343 links
```

| Prop | Values |
|---|---|
| `grade` | `evidence` · `testimony` · `inference` · `assumption` |
| `children` | The supporting detail. One to three short lines. |

The grade vocabulary is taken from `03-cases/*/01-meta.json`, so the site and the
source material speak one language.

| Grade | Rule | Text |
|---|---|---|
| `evidence` | 2px solid `signal` | `bone` |
| `testimony` | 2px solid `signal` | `bone` |
| `inference` | 2px solid `signal-dim` | `ash` |
| `assumption` | 2px **dashed** `steel` | `ash` |

Solid means settled, dashed means open. The shape difference is the primary cue,
not the colour, because the grade must survive being read in greyscale.

No icons, no pills, no backgrounds. A left rule and the text beside it.

Radius `0`. Annotations are not rounded.

`testimony` will be rare and may never appear. Case 2 records its absence as "the
honest result rather than an oversight". Do not manufacture a use for it.

### `Apparatus`

The 200px margin column that holds markers. Sticky is not used, since the reference
has zero sticky elements and the discipline is worth keeping.

Below `900px` it collapses: markers render inline above the block they annotate,
on one line, rule on the left. They do not disappear.

### `Legend`

Appears once per page, near the first marker, in the same type as the markers
themselves. Without it the apparatus is a private code.

Shows only the grades used on that page: three rows on most, four if `testimony`
ever appears. A legend listing a grade the reader never encounters is noise.

## Layout

### `TextColumn`
`64ch` maximum measure. Every prose block on the site sits in one.

### `Sheet`
The apparatus + text two-column pairing from `02-foundations.md`. The page's
primary layout primitive.

### `Section`
Anchor target, `space-16` above, optional mono eyebrow. Takes an `id` matching the
IA anchors: `work`, `systems`, `about`, `contact`.

## Home

### `Hero`
Name, role, status line, two actions. The status line is where the site declares
its own footing. See `01-principles.md`. Copy is resolved in `02-content/02-home.md`.

### `WorkRow`

Image-led, following the reference's work cards. The **hero** is the text-only
surface, not the whole home page. See *Media scope*.

Full-width alternating rows, media on alternating sides, rather than the
reference's 2-up grid. He has four cases and the grid fills; two cases in a 4-slot
grid reads under-filled. Past four this becomes his 2-up grid and the row component
should be built so that swap is a container change.

```
┌─────────────────────────┬──────────────────────────────┐
│                         │ │ EVIDENCE   INTERNAL TOOLS,   │
│   ┌───────────────┐     │ │ 59 screens INTERACTION       │
│   │  device frame │     │ │ 343 links  DESIGN · 2026     │
│   │  screenshot   │     │                              │
│   │  (video on    │     │  Nobody could tell a draft   │
│   │   hover)      │     │  from the live one           │
│   └───────────────┘     │                              │
│                         │ ┊ ASSUMPTION                  │
│   4:3 panel, slate      │ ┊ never tested                │
│                         │                              │
│                         │  A department's scheduling…  │
│                         │  Read the case  →            │
└─────────────────────────┴──────────────────────────────┘
```

#### The device frame

The reference wraps every card screenshot in a tablet bezel: a rounded outer shell,
7px padding, a 16:10 screen area, and a small speaker notch. It reads as a product
rather than a screenshot.

**Match the frame to the real platform.** This is available here and is not on the
reference, because both of these projects have a documented target device:

| Case | Frame | Source |
|---|---|---|
| Timetable | Desktop browser, 16:10 | `01-meta.json`: "Desktop primary: 1440 for the Admin shell" |
| RouteXplore | Phone, portrait, 390×844 | `01-meta.json`: "390x844 reference frame, portrait locked" |

A phone frame around a desktop admin tool would be decoration. Matching the real
platform makes the frame carry information, which is the rule in
`01-principles.md`.

#### Hover

From the reference, unchanged:

- A poster image sits in the frame by default
- A `<video>` is present but hidden at 1px and zero opacity, and plays on hover
- On hover the panel dims behind a light backdrop blur and a pill button slides up

Pill label is `Read the case`, per `02-content/04-microcopy.md`.

**The hover video is optional and currently unused.** No loops exist yet, per
`04-motion.md`. Build the poster path first; the video slot slots in later without
a restructure.

On touch, where hover does not exist, the pill is always visible and the poster
never swaps. Do not make the card require two taps.

#### Layout

Row titles set at `h1` scale (40px) while remaining semantic `<h3>`. The apparatus
column keeps its position to the left of the text, with media on the outside.

A hairline `rule` separates rows, full width. Tags and year come from
`03-cases/*/01-meta.json`. Title is shortened from `meta.title` to one line.
Figures are scope, never impact.

```
├──────────────┬────────────────────────────────────────┤  rule, full width
│ │ EVIDENCE   │  INTERNAL TOOLS, INTERACTION DESIGN ·   │  meta, mono
│ │ 59 screens │  2026                                   │
│ │ 343 links  │                                         │
│ │ 0 dead ends│  Nobody could tell a draft              │  h1 scale, Bricolage
│              │  from the live one                      │
│ ┊ ASSUMPTION │                                         │
│ ┊ never      │  A department's scheduling tool let an  │  body
│ ┊ tested     │  admin edit with no conflict detection  │
│              │  and showed status nowhere…             │
│              │                                         │
│              │  Read the case  →                       │
├──────────────┴────────────────────────────────────────┤  rule, full width
```

`│` solid rule = settled · `┊` dashed rule = open

**Row titles set at `h1` scale (40px) while remaining semantic `<h3>`.** With no
imagery, the display type carries the page, and 28px is not enough weight. Visual
scale and heading level are decoupled deliberately. See `03-typography.md`.

A hairline `rule` separates rows, full width including the apparatus column. The
rules are what make the section read as an index rather than a list of orphans.

Past five cases this wants to become a 2-up grid. Build the row so that swap is a
container change rather than a rewrite, because the row owns no layout above itself.

Tags and year come from `03-cases/*/01-meta.json`: `meta.tags`, `meta.date`.
Title is shortened from `meta.title` to one line. Figures are scope, never impact.

When media is added later, it takes the space to the right of the text column and
the apparatus stays where it is. The row should be built so that is an addition,
not a restructure.

### `SystemSpecimen`
Renders a design system live: real components, real tokens, computed contrast
ratios in the browser. Not a screenshot.

Two instances: the timetable foundations and the RouteXplore system (49 component
sets, 70 pairings at AA/AAA). Each links into the relevant section of its case
study rather than to a separate route.

The contrast table is the strongest specimen available and should compute its
ratios at runtime rather than hardcode them. A design system that proves its own
numbers in front of you is the whole argument.

**A tension to resolve here.** RouteXplore's system has light and dark modes, and
its best figure is 70 pairings verified in both. This portfolio is dark only. So a
faithful specimen has to render light-mode swatches inside a dark page.

Do not suppress the light mode to keep the page consistent. That would hide the
strongest evidence in the section. Treat the specimen as a **framed inset**: a
`slate` panel with a `steel` border and a mono caption naming which mode is shown.
It reads as an exhibit rather than a styling failure, which is also the correct
metaphor.

### `AboutShort`
Paragraph plus stat chips. Chips are mono `meta`. Links to `/about`.

### `Contact`
Three exits: email, LinkedIn, CV. Mono throughout, no form.

## Case study

### `CaseHeader`
Title, meta row, and the case's own status, taken verbatim in spirit from
`meta.status` and `meta.confidence_note`. This is where a case says what it is
before it says what it did.

### `DeckLink`

A download affordance for the case's PDF deck. Appears twice on each case study
page: once directly under `CaseHeader`, once at the end before `CaseNav`.

```
┌──────────────────────────────────────────────┐
│  Download the deck                            │  h3, Google Sans Flex
│  PDF · 18 slides · 4.2 MB                     │  meta, Google Sans Code
└──────────────────────────────────────────────┘
```

`slate` panel, `steel` hairline, `radius` 4px. `signal` on the label and on focus.
Not a button. It is a link to a file and it should behave like one.

**Always state format, length and size.** A download link that does not say what it
is or how big it is fails both usability and WCAG 2.2's link-purpose expectations.
The numbers come from the actual exported file, not from an estimate.

`target="_blank"` with `rel="noopener"`, since leaving the case study to open a PDF
loses the reader's place in a long page.

Not on `WorkRow`. The home page is text-only and minimal, and a deck link there
pulls a reader away before they have read anything.

### `CaseNav`
**No site navigation on case study pages.** Three exits only: logo home, next case,
email. Taken from the reference unchanged.

With two cases, next-case is a loop rather than a queue. When a third lands, it
becomes a queue and nothing needs to change.

### `Figure`
Media plus caption plus optional grade. Handles image and video. Video defaults
per `04-motion.md`: `autoplay loop muted playsInline preload="none"`, no poster.

**Light-mode artifacts on a dark page.** The evidence folders contain screenshots
of light UI: most of case 1, and roughly half of case 2, which shipped light and
dark twins. On a `night` ground a full-bleed light screenshot glares and looks like
a rendering fault.

The site is dark; the work is not. Neither gets changed to suit the other. Frame
instead:

| Rule | Why |
|---|---|
| Mat every artifact in a `slate` panel with a `steel` hairline and `space-3` padding | The image reads as mounted, not pasted |
| Caption in `meta`, naming the mode where a light and dark pair exists | `03-destination-page-dark-device.png` has a light twin; say which is which |
| Never filter, dim, invert or recolour an artifact | It stops being evidence the moment it is altered |
| Never crop to hide chrome | Same reason |

A matted light screenshot on a dark page reads as an exhibit. That is the correct
metaphor for the theme and it happens to also be the correct engineering answer.

`prop mode` (`light`, `dark`, `none`) drives the caption suffix only. It
changes nothing about how the image is rendered.

### `StateTable`
`07-states.csv` rendered as a table. Mono, tabular figures, horizontally scrollable
inside its own container so the page body never scrolls sideways.

### `EvidenceCarousel`

Replaces the earlier `EvidenceGrid`. Measured from the reference's case study
pages, which run five of these.

One carousel per evidence category: wireframes, explorations, final screens, flow
diagrams, state captures. Your folders hold 12 to 24 images each, and a grid of 18
wireframes is a wall rather than a section.

```
scroll-snap-type: x mandatory
overflow-x: auto, scrollbar hidden
gap: space-2
each slide: scroll-snap-align: start
```

Controls, matching the reference:

| Control | Spec |
|---|---|
| Previous / next | 44×44, `touch-manipulation`, `aria-label="Previous slide"` |
| Dots | One per slide, 32×32 hit area, `aria-label="Go to slide 3"` |
| Zoom | Whole slide is `cursor-zoom-in`, opens the lightbox |

Name the controls after the contents. The reference uses "Previous feature" where
the carousel holds features rather than screens, and that reads better than a
generic "slide" every time.

**Every slide carries a real description.** The reference's are full sentences:
"Screen recording of Story Hub embedded inside Slate Manager, surfacing script
signals next to the production schedule." Not a filename, not "Screenshot 3". This
is the alt text job in `02-content/04-microcopy.md` and it is the part most likely
to be skipped.

Explorations are the most valuable carousel. They show alternates considered and
rejected, which the reference does not show at all. Label rejected alternates as
rejected, since that is the point of showing them.

Keyboard: arrow keys move between slides, `Home` and `End` jump to the ends, and
the scroll container is focusable. The lightbox traps focus and returns it to the
slide that opened it.

Under `prefers-reduced-motion: reduce`, snapping still works but the scroll is
instant rather than smooth.

## Taken from shadcn

Only these, and only if they are genuinely needed:

`Button` · `Separator` · `ScrollArea` · `Dialog` (lightbox only)

Everything else is bespoke. Restyle all four to the tokens in `02-foundations.md`
before use. The defaults ship neutral greys and a 10px radius, and both are wrong
for this system. Mapping the tokens onto shadcn's variable names, as
`02-foundations.md` specifies, does most of this automatically.

## Media scope

Decided 2026-08-09.

Revised 2026-08-09. The earlier "no images on the home page" decision was about
the **hero** specifically, not the whole page.

| Surface | Media |
|---|---|
| Hero | **None.** No imagery, no illustration, no figure. Type and the two actions only. |
| Work rows | Device-frame screenshots from `03-cases/*/evidence/03-final-screens/` |
| Systems | Live-rendered specimens, not images |
| Case studies | Evidence images, in carousels |
| Video | **None anywhere yet.** No loops have been produced. |

### The hero stays empty on purpose

The reference's hero carries an animated figure. That is a personal flourish tied
to his own material and it does not transfer.

With nothing to put there, the hero rests on Bricolage Grotesque at `display`
scale, the two actions, and whitespace. A minimal hero needs precision in spacing
and type rather than something dropped in to fill it. Do not add an illustration,
an abstract graphic, or a 3D scene to occupy the gap.

### Deferred, not deleted

The hover video on `WorkRow` and the video branch of `Figure` are both unused until
loops exist. The defaults in `04-motion.md` stay documented so they slot in without
a redesign.

The media reveal tier in `04-motion.md` still applies, to case study evidence and to
system specimens. It is simply absent from the home page.

## Not building

Recorded so they are not added later without a reason: search, filtering, tag
pages, a blog, a theme toggle (the site is dark only, see `01-principles.md`),
breadcrumbs, a contact form, testimonials, any decorative illustration or abstract
graphic used to fill space left by the missing imagery, and any crime-scene motif
whatsoever: no tape, no chalk, no red string, no evidence-bag textures.
