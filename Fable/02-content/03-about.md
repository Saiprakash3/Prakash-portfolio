# /about copy

Route: `/about`, reached from "Read the long version" on the home scroll. This is
the equivalent of the reference's "More about me" page.

Six sections, ordered by how much real material exists. Cut from the bottom.

| # | Section | Status |
|---|---|---|
| 1 | Opening | needs your words |
| 2 | How I work | drafted, needs verification |
| 3 | What I have built | drafted |
| 4 | Beyond the screen | needs your words |
| 5 | Resume | blocked, see the conflict note |
| 6 | Closing | needs a decision |

The reference runs nine sections against a decade at Netflix, Google, LinkedIn,
Apple and eBay. There is not nine sections of true material here yet. Write only
what is true and let the page be short. A six-section about page that is entirely
true beats a nine-section one padded to match a reference.

## 1. Opening

```
[NEEDS: who you are and what you do, in your own words, 3 to 5 sentences.]
```

Facts now available from the resume, for use here:

- B.Tech in Computer Science and Engineering, MVGR College of Engineering,
  Vizianagaram, August 2021 to May 2025
- Google UX Design Professional Certificate, Coursera
- Based in Visakhapatnam, Andhra Pradesh

A CS graduate who designs is a real position and worth stating plainly. It explains
why both case studies ship running code, which most design portfolios cannot claim.

Constraints from `01-voice.md`: first person, plain verbs, no "passionate about",
no "I'm a designer who".

Do not reuse the resume's profile paragraph. "Intuitive, user-centred digital
products" and "visually engaging interfaces" are resume boilerplate and break rule
3 on selling verbs.

## 2. How I work

The strongest section on the page. It should come second rather than last.

Drafted from the source files, for editing:

```
I write down what I do not know.

Every finding in both projects is tagged for what is actually behind it:
EVIDENCE, TESTIMONY, INFERENCE, or ASSUMPTION. It started as a way to keep
myself honest during research with no access to real users, and it turned
into the thing I now do by default.

It has a cost. Both case studies are more careful and less impressive than
they would be if I let the inferences read as findings. I think that is the
right trade, and it is the reason the work below is worth reading rather
than skimming.
```

`[VERIFY: that the origin story is accurate. I inferred it from the confidence
notes rather than being told.]`

Second half, if the section needs more:

```
The other habit is that I build what I design. Not because a designer has
to write code, but because it is the fastest way to find out which parts of
a design were wishful thinking.
```

`[VERIFY: whether that is true of how you actually work, or whether building came
from the projects being solo.]`

## 3. What I have built

```
Two products, both solo, both taken further than a portfolio project usually
goes: research, information architecture, flows, a design system, a full
prototype, and a working implementation.

The timetable generator runs against a live Postgres database. RouteXplore
runs on a physical Android phone against fixtures. Neither has been used by
anyone but me.
```

The last sentence is the most important line on the page. Do not soften it.

**This section conflicts with the resume.** See the note at the end of this file
before publishing either.

## 4. Beyond the screen

```
[NEEDS: material. Specific beats category. Not "reading" but what you are
reading. Not "travel" but where and how.]
```

One thread worth checking: RouteXplore's README names "weekend explorers,
motorcycle travellers, and the people who document the routes" as its audience, and
`case-02` says the need was found "through personal observation". If you ride, or
if those roads are ones you have actually been on, that belongs here and it also
explains why the project exists. Neither the case study nor the about page says it
at the moment.

If there is no real material, cut the section. The reference has an equivalent and
it works there because a decade of context sits around it.

## 5. Resume

A download, matching `DeckLink` in `01-system/05-components.md`.

```
Download my resume
PDF · 1 page · [NEEDS: size]
```

`[NEEDS: filename. Suggested /prakash-gaddangi-resume.pdf. Decide whether it
carries a date or version, since an undated resume goes stale silently.]`

Blocked by the conflict note below.

**Privacy check before publishing.** The current PDF contains a phone number. A
resume linked from a public site is scraped, so decide deliberately whether the
number goes public or comes out of the hosted copy. Email and LinkedIn are already
on the contact block and are enough for anyone who wants to reach you.

## 6. Closing

```
[NEEDS: what you want to happen next. A role, freelance work, or nothing.
This is gap 12 in 05-gaps.md.]
```

Then the same three exits as the home page: email, LinkedIn, resume.

## Testimonials

Cut. Both projects are solo, so there is nobody to quote, and soliciting a quote for
a solo project would undercut the thing the site is built on. Recorded here so it is
not added back later.

## Page title and description

```
title        About · Gaddangi Sai Prakash
description  [NEEDS: one sentence, after section 1 is written]
```

## The resume conflicts with the case studies

Raised 2026-08-09. **Nothing on this page ships until this is settled.**

Three claims in `Prakash_Resume.pdf` contradict the confidence notes in
`03-cases/*/01-meta.json`:

| Resume | Case file |
|---|---|
| "Conducted structured user interviews with 10+ faculty members" | `case-01`: "no access to real Faculty, Students, Admin, HOD or Lab Coordinators" |
| "personal observation and peer interviews" | `case-02`: "TESTIMONY does not appear anywhere in this case... no user was interviewed" |
| RouteXplore: "Firebase", "real-time map updates" | `case-02`: backend is "Node, Express, MongoDB... Not implemented"; map rendering not wired |

This is a bigger problem here than it would be on an ordinary portfolio. The site
grades every claim by the evidence behind it, and this page would host a download
button for a document that denies its own case studies. The reader most likely to
be impressed by the honesty is the same reader who opens both files.

One reconciliation is plausible: the faculty interviews belonged to the original
college project between 2021 and 2025, and the 2026 redesign had no access to those
people. If that is what happened, both documents are true and `case-01` should say
so explicitly.

Whatever the answer, one of the two documents changes. They cannot both stand.
