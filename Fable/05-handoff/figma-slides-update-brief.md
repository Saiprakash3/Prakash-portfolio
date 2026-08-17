# Figma Slides deck: reconciliation brief

Hand this to a Claude Code session that has Figma authorized. It is written to work
cold, with no prior conversation.

## The file

```
Case 1, timetable generator:  https://www.figma.com/slides/7TodoUauSFOMznykAr5jnf
Case 2, RouteXplore:          https://www.figma.com/slides/Fi4UVJOgA66fIqYL9yAAFm
```

Both are currently **private**. The Figma embed endpoint redirects to a permission
interstitial. That matters later, at export.

## Source of truth

For case 1:

```
D:\Automated Timetable generator\Project files\
D:\Portfolio\Fable\03-cases\case-01-timetable-generator-redesign-desktop\
```

For case 2:

```
D:\Portfolio\Fable\03-cases\case-02-routexplore-mobile\
```

Where the deck and these disagree, the documents win.

## The task

### 1. Research provenance

The same check as the FigJam brief, and the same answer.

`INSIGHTS.md` states in its own header that none of its content is validated with
real Faculty, Students, HOD or Lab Coordinators, and that nothing in it should be
quoted elsewhere as if it came from a real user. `RESEARCH_SYNTHESIS.md` lists only
Prakash's direct audit and his own answers as confirmed.

Case 2's `01-meta.json` is equally explicit:

> TESTIMONY does not appear anywhere in this case: there is no separate product
> owner and no user was interviewed.

A slide that says "user research", "we interviewed", "users told us", or shows a
persona presented as researched rather than assumed, contradicts the source
documents.

**Do not add claims about user interviews or user testing to either deck.** If a
slide already makes one, flag it and ask. That is a question about what happened,
not a formatting fix.

### 2. Match the case study spine

The portfolio's case study pages run the section order in
`D:\Portfolio\Fable\00-brief\ia.md`. The decks do not have to mirror it slide for
slide, but they must not contradict it, and both should carry the same three things:

- The outcome, stated first
- At least one decision with a rationale, ideally the wrong turn before the fix
- What is not done, stated plainly

That third one is where decks usually drift. A presentation wants to end on a high
note and quietly drops the limitation. Both case studies name theirs directly, so
the decks should too.

### 3. Figures must match

Every number in a deck has to match its `01-meta.json`. Check each one.

| Case 1 | Case 2 |
|---|---|
| 59 prototype screens | 85 screens, each with a dark twin |
| 343 links, 20 entry points, 0 dead ends | 49 component sets |
| 20-rule conflict model, 13 enforced in code | 206 navigation edges, 514 reactions |
| Runs against a live Neon Postgres database | 8 verification gates |
| Frontend React 19.2, Vite 8, TypeScript 6, Tailwind 4 | 70 colour pairings at AA and AAA, both modes |
| Backend FastAPI, SQLAlchemy, Alembic | Expo SDK 57, React Native 0.86, Reanimated 4 |

Two known traps:

- **Case 1's backend is FastAPI in Python**, not Node. An older Node mock backend is
  still in the repository, and `01-meta.json` records the switch as an unexplained
  deviation from `PROJECT_BRIEF.md`. If a slide says Node, fix it.
- **Case 2 has no Firebase and no live map rendering.** Its backend is specified but
  not built, and map rendering is listed as not wired. If a slide claims either,
  fix it.

### 4. State what is not done

Case 1: never tested with a real admin. Zero usability participants.
Case 2: no user has used it, and the backend does not exist.

Each deck needs one slide carrying its own limitation, near the end but before any
closing slide. Phrase it flatly, in the register the case summaries already use:
"Never tested with a real admin. That is the honest limit."

## Rules

1. Report disagreements before editing. Do not silently reconcile.
2. Never add a claim that no source document supports.
3. Never round a figure up. Every number here is exact because it was counted.
4. Do not delete a limitation slide to improve the ending.
5. Load the `figma-use` skill before any `use_figma` call, and
   `figma-use-slides` alongside it.

## After the edits

Both decks get exported to PDF and hosted in the portfolio at
`D:\Portfolio\public\decks\`, per `D:\Portfolio\Fable\00-brief\ia.md`.

| Requirement | Value |
|---|---|
| Filenames | `timetable-generator-redesign.pdf`, `routexplore-mobile.pdf` |
| Size | Under 5 MB each. Figma exports images at full resolution and decks routinely come out above 30 MB, so compress. |
| Document title | A real title in the PDF metadata, not `Untitled` or the Figma file key. |

Record the final slide count and file size for each. They go into the download
sublabel on the case pages, which reads `PDF · N slides · N MB`.

The decks staying private does not block this. The portfolio hosts PDFs rather than
embedding Figma, so sharing settings never enter into it.
