# Design principles

Status: proposed, not built. Last updated 2026-08-09.
Depends on `00-brief/ia.md`.

## The subject

A portfolio for an interaction designer whose two case studies are solo,
self-directed, and explicitly untested with users. Both `01-meta.json` confidence
notes say so in their own words.

Audience: hiring managers and design leads deciding whether this person exercises
judgment. The page has one job: make that case in the absence of shipped-at-scale
credentials.

## The position

The recurring subject of both case studies is not scheduling or travel. It is
epistemic status: how do we know, how fresh is it, what is missing, and what
did we assume?

The evidence is in the source material:

- Findings tagged `EVIDENCE` / `TESTIMONY` / `INFERENCE` / `ASSUMPTION` throughout
- The timetable tool exists because the original "gave nobody a way to tell whether
  what they were looking at was live"
- RouteXplore refuses a score out of ten; thin routes are labelled `Limited`,
  "derived from what is actually missing, never from a score"
- Conditions carry an age, because information decays
- An unexplained backend deviation "recorded here rather than presented as the plan"

## The theme

**A case file.** The designer as investigator, each project a case, each claim
carrying the grade of evidence behind it.

This is not a costume laid over unrelated work. The vocabulary was already there. A
designer who tags findings `EVIDENCE` and `INFERENCE` is already working like an
investigator, and the theme only names what the method already is. That is the test
this theme passes and most themed portfolios fail: remove the theme and the
structure still stands, because the structure came first.

### What the theme is

- Cases, not "projects"
- Evidence, graded and dated, with the grade visible
- Open threads named rather than quietly dropped
- A reader who can audit the reasoning rather than take a conclusion on trust

### What the theme is not

Recorded as prohibitions because this is the failure mode, and it is a bad one.

**No crime-scene set dressing.** No blood, no chalk outlines, no police tape, no
evidence-bag textures, no magnifying glasses, no fingerprints, no red string on
corkboard, no typewriter or stencil display faces, no manila-folder skeuomorphism.

**No mystery-novel copy.** No "The Case of the Missing Conflict Detection". No
narrator voice, no suspense, no reveal. The copy register set in
`02-content/01-voice.md` does not change: plain, specific, first person.

**Nothing hidden to be "solved".** A hiring manager is evaluating work, not playing
a game. Every piece of information stays one scroll and one click from where it is
needed. Interaction cost is never spent on atmosphere.

The theme lives in **structure and vocabulary only**. If it ever reaches the
decoration layer, it has failed.

## The signature

**The evidence apparatus.** Every substantive claim carries its grade in a margin,
in Google Sans Code, using the vocabulary already in the source files:

| Grade | Means |
|---|---|
| `EVIDENCE` | Counted or verified. A number or an artifact exists behind it. |
| `TESTIMONY` | Someone said it. Only appears where a person was actually asked. |
| `INFERENCE` | Reasoned from evidence, with the reasoning stated. |
| `ASSUMPTION` | Nothing behind it. Recorded so it is not mistaken for a finding. |

These replace the earlier `MEASURED` / `REASONED` / `ASSUMED`. The change restores
the exact tags used in `03-cases/*/01-meta.json`, so the site and the source
material now speak one vocabulary.

`TESTIMONY` will be rare and may not appear at all. Case 2 notes its absence is
"the honest result rather than an oversight". Do not manufacture a use for it.

Applied with restraint: on case claims and work cards. Never on navigation, never
on marketing copy, never as a badge for its own sake.

## Colour marks what is known

**Reversed from the previous version of this document, deliberately.**

The earlier system put its single accent on uncertainty only, so colour marked what
was doubtful, and confident material was plain. That was wrong for two reasons.
It made the brand colour a marker of weakness, and it read as self-deprecating on a
portfolio, which is the opposite of what the work deserves.

Under the case-file theme the mapping inverts and improves:

| Grade | Treatment |
|---|---|
| `EVIDENCE` | Full signal blue, solid rule |
| `TESTIMONY` | Full signal blue, solid rule |
| `INFERENCE` | Dimmed blue, solid rule |
| `ASSUMPTION` | No colour. Muted text, **dashed** rule |

Solid means settled. Dashed means open. That is a real investigation-board
convention, and because it is a shape difference rather than a colour difference it
also satisfies the rule that colour is never the only signal. See
`06-accessibility.md`.

The page is therefore mostly quiet, and blue appears exactly where something is
known. Colour becomes a claim rather than a decoration.

## Single mode

**Dark only.** There is no light theme.

Nightwing is a night palette; a light variant would be a different identity wearing
the same tokens. Building one would double the contrast verification work for a
version nobody asked for.

Consequences, all of them good:

- One set of colour pairings to verify instead of two
- No `.dark` class plumbing, since the tokens live on `:root`
- The shadcn scaffold's light and dark blocks in `src/app/globals.css` both get
  replaced by a single palette

Respect `prefers-color-scheme` only to the extent of declaring
`color-scheme: dark` so form controls and scrollbars match.

## The risk

The chosen direction, near-black ground with one bright accent, is one of the three
looks that AI-generated design currently defaults to. That is a real hazard and
pretending otherwise would be dishonest.

The difference has to come from everything except the palette:

1. **The apparatus.** A margin of graded evidence is not something a default
   produces.
2. **Bricolage Grotesque at `h1` scale**, with its irregular detailing, against a
   neutral body face. Defaults reach for a uniform geometric sans.
3. **An empty hero**, with no ornament substituted for it. The one 3D element on
   the page is an interface exhibit in the systems section, specified in
   `07-light-surface-and-specimen.md`, and it is subject to a recognisability
   test: if it cannot be read as an interface, it does not ship.
4. **Blue that is specific.** Nightwing's electric azure, not a generic acid cyan
   picked for contrast against black.

If the page could be mistaken for a generic dark landing page, the fault is in the
execution of those four, not in the palette.

## Directions rejected

| Rejected | Why |
|---|---|
| Warm cream ground, display serif, terracotta accent | A current default of AI-generated design. Also wrong for a night palette. |
| Broadsheet: hairline rules, zero radius, dense columns | A stock look rather than a decision, and it says nothing about evidence. |
| Two-mode light and dark | Nightwing is a night identity. A light twin would be a second brand. The light band in the work section is a surface, not a mode. See `07-light-surface-and-specimen.md`. |
| Any literal crime-scene imagery | See *What the theme is not*. |
| Impact metrics on cards | No user has used either product. Inventing a percentage would break the one thing the portfolio is selling. |
| Screenshotting the design systems | Everyone does this. These systems were built in code and can be rendered live. |

## Working rules

1. **Structure encodes content.** Devices appear only where they carry real
   information. If a device is decorative, cut it.
2. **The apparatus is the accent.** Boldness is spent in one place.
3. **Theme in structure, never in decoration.** The moment it becomes set dressing
   it is kitsch.
4. **Plain before clever.** The copy register is set by the source files. The theme
   does not license a narrator.
5. **Say the limitation once, in place.** On the claim it qualifies, as an
   `ASSUMPTION`, not as a headline and not as an apology.
6. **Cut one thing.** Before any section ships, remove the least load-bearing
   element and check whether it was missed.
