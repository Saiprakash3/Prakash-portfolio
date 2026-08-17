# Microcopy

Everything small. Sentence case throughout except the mono apparatus, which is
uppercase per `01-system/03-typography.md`.

## Navigation

Home page only. Case study pages carry no nav.

```
logo      Prakash.
          Work              →  #work
          Systems           →  #systems
          About             →  #about
          Say hello         →  #contact
```

The reference uses `Lab` for its third item and an emoji on the fourth. `Systems`
is the honest label here. Skip the emoji, which does not fit this voice.

## How the name is used

Decided 2026-08-09. Two forms, and the split is deliberate.

| Surface | Form |
|---|---|
| Nav wordmark | `Prakash.` |
| Hero introduction | `Gaddangi Sai Prakash` |
| Footer | `© 2026 Gaddangi Sai Prakash` |
| Page titles and metadata | `Gaddangi Sai Prakash` |

The nav mirrors the reference's `Michael.`, a short familiar form in the top left
where it works as a mark rather than an introduction. It also solves the mobile
width problem: three words beside four nav items crowds at 375px.

The hero does the opposite job. It is the first time a visitor meets you, so it
gets the full name.

`Prakash.` is also how the source material already refers to you. "Green is
Prakash's decision" appears in `case-01/01-meta.json`, so the short form is the
existing usage rather than an invention for the nav.

The period is part of the mark, not punctuation. It stays in every rendering.

## Case study page

Three exits only.

```
back       ← All work            [goes to /#work, not a work index]
forward    Next case study  →    [title of the other case]
contact    Email me             mailto:gaddangisaiprakash123@gmail.com
```

With two cases, `Next case study` loops. When a third lands it becomes a queue and
the label still works.

## The apparatus legend

Appears once per page near the first marker. Without it the markers are a private
code.

```
EVIDENCE     Counted or verified. A number or an artifact exists behind this.
INFERENCE    Reasoned from evidence, with the reasoning stated.
ASSUMPTION   Nothing behind this. Recorded so it is not mistaken for a finding.
```

The third line is the one that matters. It explains why a portfolio would mark its
own gaps at all.

A fourth grade, `TESTIMONY`, means someone said it. It exists in the source files
and appears only where a person was actually asked. It may never appear on the site.
Show it in the legend only on pages that use it.

These are the exact tags from `03-cases/*/01-meta.json`. The site does not invent a
vocabulary; it surfaces the one already in the work.

## Actions

| Context | Label |
|---|---|
| Case study card | `Read the case` |
| Case deck | `Download the deck` |
| System specimen | `Read how it was built` |
| About, from home | `Read the long version` |
| CV | `Download CV (PDF)` |
| Email | `Email me` |
| Evidence lightbox close | `Close` |

Never `Learn more`, `View project`, `Get in touch`, `Let's talk`.

### Download sublabels

Every download states format, length and size, from the real file:

```
PDF · 18 slides · 4.2 MB
```

`[NEEDS: actual slide counts and file sizes after export]`

Not `Click here to download` and not a bare `PDF`. Someone on a metered connection
decides from this line whether to tap it.

## Alt text rules

Not copy, but a content job that will otherwise be skipped. From
`01-system/06-accessibility.md`.

Describe what the screen shows, not the filename and not the artifact type.

| File | Not this | This |
|---|---|---|
| `10-admin-timetable-draft-review-and-edit.png` | "Admin timetable draft review and edit" | "A draft timetable grid with two cells flagged amber for a soft conflict and one flagged red, which cannot be saved" |
| `05-render-error-avatar-name-undefined.png` | "Render error" | "The app's error screen after a missing avatar name crashed the profile view" |

Around 150 files in `03-cases/*/evidence/` need this. Most will not appear on the
site, so decide which ones ship first, then write alt text for those.

## Video captions

Every loop needs a line saying what it demonstrates, because a silent 4-second loop
without one is decoration.

```
The conflict tier changing from soft to blocking as the second faculty
assignment is added.
```

Not `Conflict detection demo`.

## Metadata

```
site name    Gaddangi Sai Prakash
title        Gaddangi Sai Prakash · Interaction designer
description  I design for the moment someone has to trust what a screen is
             telling them. Interaction designer, working from research through
             to code that runs.

/work/timetable-generator-redesign
  title        A scheduling tool that never said what was live · Gaddangi Sai Prakash
  description  A scheduling tool where a blocking conflict cannot be saved at
               all. 59 screens, a 20-rule conflict model, 13 rules enforced in
               code.

/work/routexplore-mobile
  title        RouteXplore · Gaddangi Sai Prakash
  description  Access, conditions and offline survival above the photographs.
               85 screens, 49 component sets, 15 product rules enforced by a
               checker, not a style guide.
```

Snippets lead with the decision rather than the limit. An earlier version ended
each one on "Never tested with a real admin" or "No user has used it". That was the
confession framing, and it meant the last thing a recruiter read before deciding
whether to click was the weakest thing on offer.

The limits are not hidden. Each case page carries them in an `ASSUMPTION` badge, and
each `01-meta.json` confidence note states them in full. The layer rule from
`02-home.md` applies here too: the snippet is the hook, the page is the argument.

## 404

```
heading   This page does not exist
body      Nothing here. The work is at the link below.
action    Go home  →  /
```

## Reduced-motion video control

Required by `01-system/06-accessibility.md`. Needs a real label.

```
paused    Play this clip
playing   Pause this clip
```

## Focus and skip

```
skip link    Skip to content
```

## Empty states

There are none in v1: no search, no filtering, no dynamic content. Noted here so
that if any are added, they get written rather than defaulted.
