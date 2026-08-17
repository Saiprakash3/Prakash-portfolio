# Information architecture

Status: proposed, not built. Last updated 2026-08-09.

Reference: [michaeltsirakis.com](https://michaeltsirakis.com). Structural moves are
adapted from it; content, voice, sections and proportions are not. Where this
document departs from the reference, the reason is recorded. The departures are
the parts that matter, because his structure is load-bearing on volume and
credentials this portfolio does not have.

## Route map

Four routes and a PDF. The reference has six routes; the reduction is deliberate.

```
/                                     one scroll, four anchor sections
/work/timetable-generator-redesign     slug from 03-cases/case-01/01-meta.json
/work/routexplore-mobile               slug from 03-cases/case-02/01-meta.json
/about                                 long-form
/prakash-cv.pdf                        filename not yet decided

static, in /public (not routes):
/decks/timetable-generator-redesign.pdf
/decks/routexplore-mobile.pdf
```

## Case decks

Decided 2026-08-09. Each case has a presentation deck, delivered as a
**self-hosted PDF** rather than a Figma embed or an outbound link.

Sources, for re-export when the slides change:

| Case | Figma Slides |
|---|---|
| Timetable | `https://www.figma.com/slides/7TodoUauSFOMznykAr5jnf` |
| RouteXplore | `https://www.figma.com/slides/Fi4UVJOgA66fIqYL9yAAFm` |

Both files are private as of this date. The Figma embed endpoint redirects to
a permission interstitial. That does not matter for PDFs, and it is one of the
reasons PDF won: the site does not depend on a third party's sharing settings
staying as they are.

### Why not embed

A Figma iframe loads Figma's entire viewer, is effectively unreadable to screen
readers, renders Figma's own light chrome inside a dark page, and fails silently to
a permission wall if sharing is ever revoked. A portfolio built around a fast
text-first page should not carry that.

### Where the link goes

**Case study pages only**, at the top and repeated at the end. Not on the home
work rows, because a deck link there pulls a reader off the page before they have read
anything, and the home page is deliberately minimal.

Top placement matters: someone who wants the deck should not have to scroll fifteen
sections to find it.

### The page is canonical, the deck is a convenience

The case study page is the accessible, linkable, indexable version of the argument.
The PDF is a second format for people who want to skim or present it. If the two
ever disagree, the page is right.

Anchors on `/`: `#work`, `#systems`, `#about`, `#contact`. The nav links to these,
not to routes. Only case studies and the long-form about earn a URL.

## Home page, in order

| Section | Anchor | Leaves the page? |
|---|---|---|
| Hero | none | no |
| Selected work | `#work` | to `/work/{slug}` |
| Systems | `#systems` | no |
| About, short | `#about` | to `/about` |
| Contact | `#contact` | to mail, LinkedIn, CV |

## Flows

Taken from the reference. The Lab section is the only structural departure, and it
is replaced by Systems. Everything else follows the same movement.

### Entering

A visitor lands on `/` and meets the hero. Two actions, matching the reference's
"View my work" and "About me":

```
See the work           →  #work     scrolls, stays on the page
Read the long version  →  /about    leaves, nav still available
```

Neither is a dead end. The nav stays fixed at the top of the home page throughout.

### Through the work

```
#work  →  a row  →  Read the case  →  /work/{slug}
```

The case study page **drops the nav entirely**, which is the reference's move and
the one worth keeping. Three exits exist and no more:

```
← All work           →  /#work
Next case study  →   →  the other case
Email me             →  mailto
```

With two cases the forward link is a loop rather than a queue. Finishing one lands
you in the other, so there is no cheap escape and the only forward motion is more
of the work.

### Into the person

The reference discloses progressively, and this is the flow to copy most exactly.
A short paragraph and four stat chips on the home scroll, then three actions:

```
More about me     →  /about
Download resume   →  /prakash-gaddangi-resume.pdf
Say hello         →  #contact
```

Three actions rather than one. That is the reference's arrangement and it works
because it splits three different intents: someone browsing, someone screening, and
someone ready to make contact. Sending all three to the same place wastes the
distinction.

`/about` keeps the nav, unlike case study pages, so a visitor can get back into the
work without using the browser's back button.

### Out

Contact is the last section on the home scroll and repeats at the end of `/about`.
Three exits, matching the reference: email, LinkedIn, resume.

### The one rule that holds all of it together

Every page has an obvious next thing. The home scroll ends in contact, a case study
ends in another case study, `/about` ends in contact. Nothing terminates on a dead
end, and nothing requires the back button.

## Home page sections

### Hero

Name, role, positioning line, two actions. The reference pairs a discipline claim
with a credential: "Designer for AI & products / Lead Interaction Designer for AI
at Netflix". There is no equivalent credential here, so the second line has to do
different work.

Both cases are solo, self-directed and explicitly untested with users. Both
`01-meta.json` confidence notes say so directly. A visitor works this out by the
second scroll, so it reads better stated once, in the hero's neighbourhood, without
apology. What these are, that no user has touched them, and why the documented
decision trail is the point.

The register already exists in the source files: "Not a usability test, and not
presented as one." "Its absence is the honest result rather than an oversight."
The hero should sound like that.

Open: the exact line, and how to name the discipline. See Open decisions.

### Selected work

Image-led work rows, with the frame matched to each project's real platform. Only
the hero is text-only. See Media below.

Full-width alternating rows, media on alternating sides, separated by hairline
rules. Not the reference's 2-up grid, which fills at his four cases and looks
under-filled at two.

Holds two now, reads as deliberate at four. Past four it becomes his 2-up grid, and
that is the single breakpoint where markup changes. The row should be built so the
swap is a container change rather than a rewrite.

Each screenshot sits in a device frame matched to the project's real platform: a
desktop browser frame for the timetable at 1440, a portrait phone frame for
RouteXplore at 390x844. Both are documented in the case meta files, so the frame
carries information rather than decorating. See `01-system/05-components.md`.

Card anatomy follows the reference, with the metric slot refilled:

```
<domain tags> · <year>          from meta.tags and meta.date
<title, one line, sentence>     shortened from meta.title
<scope figures>                 not impact figures, see below
```

#### Metric substitution

The reference puts an outcome metric on every card: "response rate up 185%",
"coverage 12× faster". Those cannot be honestly written here, and should not be
invented. Scope and rigour figures are available and are already exact:

| Case | Figures |
|---|---|
| Timetable generator | 59 prototype screens · 343 links · 20 entry points · 0 dead ends |
| RouteXplore | 85 screens with dark twins · 49 component sets · 514 reactions · 8 verification gates · 70 colour pairings at AA/AAA |

The card structure survives the swap intact. He proves outcome because he has
users; this portfolio proves method, because it has a decision trail he does not
show at all.

### Systems

This replaces the reference's Lab section, and is the one place the site map
diverges structurally rather than cosmetically.

His Lab is six shipped apps linking straight out to the App Store, proof of
shipping that costs nothing to maintain. There is no equivalent here and no
external destination to point at, so this section stays on the scroll as content.

Two systems exist: the timetable generator's foundations and the RouteXplore
system, with 49 component sets, token architecture, and 70 colour pairings verified at
WCAG AA and AAA in both modes.

Render them live rather than screenshotting them. Real components, real tokens,
computed contrast ratios in the browser. A designer who screenshots their design
system looks like every other portfolio; one who renders it, and lets you inspect
it, is making a different claim. This portfolio can, because the systems were
built in code.

Each specimen links into the relevant section of its case study. No separate
`/systems/{slug}` routes in v1: the system is already part of the case, and
duplicating it would create thin pages.

### About, short

Short paragraph plus stat chips, mirroring the reference's progressive disclosure.
"More about me" opens `/about`.

### Contact

Email, LinkedIn, CV. Three exits, matching the reference.

## `/about`

The long version. The reference runs nine sections against a decade of work at
Netflix, Google, LinkedIn, Apple and eBay. There is not nine sections of true
material here yet. Write only what is true and let the page be shorter.

## Case study page template

Taken from the reference largely unchanged, because none of it depends on his
résumé.

**The navigation is removed entirely.** No header, no menu. Three exits exist:
the logo home, the next case study, and an email address.

The forward link is *next case*, not *back to work*. With two cases this is a loop
rather than a queue, so finishing one lands you in the other. It stops the page
having a cheap escape, and the only forward motion is more of the work.

### Section spine

The reference's Netflix study runs 15 sections. Mapped against the files already
in `03-cases/`:

| # | Section | Source |
|---|---|---|
| 1 | Outcome first | `12-outcome.md` |
| 2 | Context | `03-narrative.md` |
| 3 | Users | `03-narrative.md` |
| 4 | Stakes | `02-summary.md` |
| 5 | Problem | `03-narrative.md` |
| 6 | The wrong turn | `05-exploration.yaml`, `11-ai-log.md` |
| 7 | Turning point | `05-exploration.yaml` |
| 8 | Reframe | `06-interactions.md` |
| 9 | Solution | `04-flow.yaml`, `06-interactions.md` |
| 10 | Under the hood | `01-meta.json` implementation block |
| 11 | States and edges | `07-states.csv`, `09-responsive.md` |
| 12 | Accessibility | `08-accessibility.md` |
| 13 | Verification | `10-testing.md` |
| 14 | What is not done | `01-meta.json` confidence note |
| 15 | What I learned | `12-outcome.md` |

Two rules taken from the reference, both about voice rather than structure:

- Every heading is a **sentence**, never a label. No "Problem", "Process",
  "Solution" section words anywhere.
- Section 6 admits a wrong turn before showing the fix. This is what makes the
  rest credible, and it is the section most portfolios omit.

Sections 11 to 14 have no equivalent on the reference site. They exist here
because the material exists, and because "what is not done" is this portfolio's
strongest differentiator.

## Media

Decided 2026-08-09.

Revised 2026-08-09. The no-images decision applies to the **hero**, not the page.

| Surface | Media |
|---|---|
| Hero | **None.** The reference's animated figure does not transfer. |
| Work rows | Device-frame screenshots, frame matched to the real platform |
| Systems | Live-rendered specimens |
| Case studies | Evidence images, in carousels |
| Video | **None anywhere yet.** No loops produced. |

The hero rests on type, two actions and whitespace. No illustration, abstract
graphic or 3D scene may be added to fill it. If it looks thin, the fix is spacing
and type.

### When media returns

The reference's case study is 31,177px tall and carries 31 videos, all
`autoplay loop muted playsInline`, all `preload="none"`, all paused until scrolled
to, with no poster images, because the reveal animation covers the first-frame gap.

Worth copying outright when loops exist. Deciding which artifacts become loops is a
content task, tracked in `02-content/05-gaps.md`. `WorkRow` should be built so that
adding media later is an addition to the right of the text column, not a
restructure.

## Motion

Full analysis of the reference's motion system is separate. In summary, and
relevant to IA only:

- One library. The reference uses framer-motion alone: no GSAP, no scroll library.
  Native CSS `scroll-behavior: smooth`.
- Reveals fire `once: true` and never replay.
- Graduated reveal tiers, blur roughly one fifth of travel distance:
  body copy `blur 6px / y 12px / 0.45s`, section headers `blur 8px / y 28px / 0.8s`,
  media `blur 12px / y 70px / scale 0.97 / 0.8s`.
- Primary easing `cubic-bezier(.22, 1, .36, 1)`.

Do not copy the reference's accessibility handling. It has none:
`useReducedMotion` appears nowhere in its application code and
`prefers-reduced-motion` appears zero times in its stylesheet, on a page with 31
autoplaying videos and blur transitions throughout. Reduced-motion gating is
required here.

## Open decisions

| # | Decision | Blocks |
|---|---|---|
| ~~1~~ | ~~Hero positioning line and discipline.~~ **Resolved 2026-08-09:** Draft A, interaction designer. See `02-content/02-home.md`. | done |
| 2 | Target case count, which sizes the work grid's end state | work section markup |
| ~~3~~ | ~~CV filename.~~ Still open, but does not block. The contact block can ship with the CV link added last. | done |
| ~~4~~ | ~~Which evidence artifacts become video loops.~~ **Deferred 2026-08-09:** no video anywhere for now. | done |
| 5 | Whether systems get their own routes once a third case lands | nothing yet |

**Nothing blocks starting.** Decision 2 shapes the work grid but a 2-row layout that
scales is already specified, so it can be settled during the build.
