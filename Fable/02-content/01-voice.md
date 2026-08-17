# Voice

Status: derived, not invented. Last updated 2026-08-09.

The register already exists. It is in `03-cases/*/02-summary.md` and in the
`confidence_note` field of both `01-meta.json` files. This document names what those
files are already doing, so the site copy does not drift away from it.

## The register, from the source

> Never tested with a real admin. That is the honest limit.

> No user has used it. The backend does not exist yet.

> Not a usability test, and not presented as one.

> Recorded here as an unexplained deviation rather than presented as the plan.

> Its absence is the honest result rather than an oversight.

Four things are true of every one of those lines. They are the rules.

## Rules

**1. State the limit flatly, in its own sentence.**
Not hedged, not buried in a clause, not apologised for. `No user has used it.` is a
complete sentence and it lands because it is one. Soften that into "while user
testing was outside the scope of this project" and the voice is gone.

**2. Be specific where a claim can be counted.**
`59 prototype screens, a 20-rule conflict taxonomy with 13 enforced in code.` Never
"a comprehensive conflict system". If a number exists, use it. If it does not, do
not reach for an adjective to fill the gap.

**3. No selling verbs.**
Nothing is seamless, robust, powerful, intuitive, delightful, or thoughtfully
crafted. The existing summaries contain none of these and the site should not
introduce them.

**4. Sentence case, active voice, plain verbs.**
`I framed three problems from the audit, then made status a fixed part of the
shell.` First person, past tense, ordinary words.

## Structure to reuse

Both case summaries run Problem, Move, Result, and the Result always ends on the
limit. That shape works and it should carry into the site:

- Problem: what was actually wrong, in the user's terms
- Move: what I did, first person
- Result: what exists now, counted, then what does not exist yet

## Headings are sentences

From `01-system/03-typography.md`, restated because it is a copy rule as much as a
type rule. No `Problem`, `Process`, `Solution`, `Overview`, `Background`,
`Challenge`, `Approach`, `Outcome` anywhere on the site.

A heading states something:

| Not this | This |
|---|---|
| The Problem | Nobody could tell a draft from the live one |
| Research | The audit found three things I could confirm myself |
| Outcome | It runs against a live database and no admin has touched it |

## Words with fixed meanings

These are load-bearing and must not be used loosely:

| Word | Means |
|---|---|
| `evidence` | Counted or verified. A number or artifact exists. |
| `testimony` | Someone said it. Only where a person was actually asked. |
| `inference` | Reasoned from evidence, with the reasoning stated. |
| `assumption` | Nothing behind it. |
| `tested` | A user did the thing. Never used for a walkthrough by the designer. |
| `shipped` | Real users can reach it. Neither project is shipped. |
| `complete` | Only ever qualified: "design complete", "frontend complete". Never bare. |

The first four are the grades the apparatus uses, taken from
`03-cases/*/01-meta.json` rather than invented for the site.

`tested` is the one that would do most damage if broken. Both projects were walked
by hand on a device. Neither was tested, and that distinction is the whole argument.

## No AI writing tells

The site copy has to read as though a person wrote it, because a designer's
portfolio is partly a writing sample. Machine-generated prose has a recognisable
shape and a reader who spots it discounts everything around it.

The specific patterns to keep out, drawn from the humanizer skill:

**No em dashes or en dashes.** This is the strongest single tell. Use a period, a
comma, a colon, or parentheses instead. Scan for `—` and `–` before anything ships.
(Those two characters are quoted here on purpose. They are the only ones allowed
to survive in this file, because this is the rule that names them.)

**No manufactured closers.** Not every paragraph needs a quotable last line. End on
the last real fact and move on. A run of short declaratives stacked for drama
("The old rules were gone.") reads as engineered.

**No aphorisms.** "Colour becomes a claim." "X is the language of Y." These sound
profound and say nothing. Write the ordinary claim they are gesturing at.

**No rule of three for its own sake.** Groups of three appear constantly in
machine writing because they sound comprehensive. If there are two real items, write
two.

**No inflated significance.** Nothing underscores, highlights, reflects a broader
trend, marks a turning point, or serves as a testament to anything.

**No participle padding.** Sentences that trail off into "...ensuring a smooth
experience" or "...reflecting the team's commitment" are adding fake depth to a
finished sentence.

**No signposting.** Do not announce what you are about to say. Say it.

**Vary sentence length.** Machine prose settles into an even mid-length rhythm.
Real writing alternates. Read it aloud, and if it drones, break something up.

**Watch the vocabulary.** delve, crucial, pivotal, vibrant, seamless, robust,
tapestry, landscape (figurative), leverage (verb), foster, underscore, showcase,
testament, intricate, align with, key (as an adjective). None of these belong here.

Some of these overlap with rules 1 to 4 above, which is a good sign. The plain,
counted, unapologetic register that the source files already use is also the
register that reads as human.

## The theme does not touch the copy

The site is themed as a case file, described in `01-system/01-principles.md`. That
theme lives in structure and vocabulary. It licenses nothing in the writing.

No narrator. No suspense. No "the case of the missing conflict detection". No
detective-novel register, no rhetorical questions, no reveal withheld for effect. A
reader should never have to play along to get information.

The words `evidence`, `inference` and `assumption` are already yours. They come
from your own research tagging rather than from the theme. Using them is accuracy.
Anything added around them is costume.

## Things not to write

- Any impact metric. There is no user data behind either project.
- "Passionate about", "I'm a designer who", "welcome to my portfolio"
- Availability language until it is decided. See `05-gaps.md`.
- Any claim about a company, client or team. Both projects are solo.
- Apology. Stating a limit is not an apology and must not read as one.
