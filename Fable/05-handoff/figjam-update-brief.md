# FigJam board: reconciliation brief

Hand this to a Claude Code session that has Figma authorized. It is written to work
cold, with no prior conversation.

## The file

```
https://www.figma.com/board/Rv8z0ccrdAhUUT3UyCNzFY/Automated-timetable-generator?node-id=0-1
```

Described in `D:\Portfolio\Fable\03-cases\case-01-timetable-generator-redesign-desktop\01-meta.json`
as containing a service blueprint, a decision map, a conflict model, and an IA with
role access. Built after the fact from the project's own documents.

Its decision colour coding, per the same file:

| Colour | Meaning |
|---|---|
| Green | Prakash's decision |
| Blue | An AI recommendation, reviewed and confirmed |
| Yellow | A build-level choice AI made without explicit review |
| Red | Still open |

## Source of truth

```
D:\Automated Timetable generator\Project files\
```

Specifically `INSIGHTS.md`, `RESEARCH_SYNTHESIS.md`, `PROBLEM_STATEMENTS.md`,
`INFORMATION_ARCHITECTURE.md`, `USER_FLOWS.md`, `Existing website UX Audit.md`.

Where the board and these documents disagree, **the documents win.** The board was
built from them, not the other way round.

## The task

Read every node on the board and check its claims against the source documents.
Report what disagrees before changing anything.

### 1. Research provenance

This is the important one.

`INSIGHTS.md` declares its own evidence status in its header:

> Evidence status: Assumption-based (Category B). None of this is validated with
> real Faculty, Students, HOD, or Lab Coordinators. Every point below should be
> read as "likely, based on comparable systems and UX principles," not as confirmed
> user need.

> Nothing here should be quoted elsewhere as if it came from a real user.

`RESEARCH_SYNTHESIS.md` sorts evidence into two buckets. The **Confirmed** bucket
contains only Prakash's direct audit and his own answers. No interviews appear in
either document.

So: any node on the board that presents a pain point as a user finding, a research
result, or something users said, when its origin is `INSIGHTS.md`, is mislabelled.
Those nodes should read as hypotheses.

**Do not add claims about user interviews, user testing, or user validation to this
board.** No document in the project records any. If a node already makes such a
claim, flag it and ask before changing it, because that is a factual question about
what happened rather than a formatting one.

### 2. The three confirmed findings

These are directly confirmed in `RESEARCH_SYNTHESIS.md` and should be visible on
the board, marked green:

- The existing UI had no conflict detection whatsoever on manual edit. Not partial
  coverage. A complete absence.
- Version history and no-undo-on-republish was the most repeated complaint in the
  original audit, surfacing independently under Admin, Faculty and HoD.
- The approval flow had a real email step outside the app, making it hybrid rather
  than fully in-app.

If any of these is missing from the board or is not marked green, fix it. They are
the strongest material in the project.

### 3. The superseded email finding

`RESEARCH_SYNTHESIS.md` carries a warning worth honouring on the board:

> The product no longer models this (2026-07-17). The finding itself stands and is
> deliberately not rewritten. What changed is that the design stopped accommodating
> it.

If the board shows the hybrid email flow, it needs a marker saying the design
deliberately stopped supporting it, with the date. Do not delete the finding. A
research observation does not become untrue because a later decision ignored it.

### 4. Colour coding accuracy

Walk the decision map and confirm each node's colour still matches the table above.
Yellow nodes in particular are build-level choices AI made without explicit review,
which means each one is either still unreviewed or should have been promoted to
green or blue by now.

## Rules

1. Report disagreements before editing. Do not silently reconcile.
2. Never add a claim that no source document supports.
3. Never change a research finding's evidence tier to make it stronger.
4. Preserve the four-colour system. Do not introduce a fifth colour.
5. Load the `figma-use` skill before any `use_figma` call.

## Output

A list of what disagrees, grouped by section, each with the source document and line
that contradicts it. Then apply only the changes that are confirmed.
