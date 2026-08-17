# AI log

AI was not an accessory on this project. It generated research hypotheses, built the entire Figma file, wrote most of the implementation, and drafted these case study documents. Presenting the work without saying so would misrepresent how it was made.

The useful part of this log is not the list of tasks. It is the pattern in the last column: where AI was confidently wrong, how it was caught, and what caught it. That pattern is the reason I stopped treating AI output as a draft to accept or reject, and started treating it as a claim to verify.

---

## 1. Research hypotheses

**Task.** Generate likely pain points for the six confirmed in-scope audit items, across Admin, Faculty, Student, HOD and Lab Coordinator.

**Tool.** Claude, used as a research assistant.

**Prompt summary.** Given the six confirmed items and the audit, reason about probable pain points for each role, naming comparable patterns from similar systems where they inform a point.

**Output kept.** All of it, with a hard constraint: every point is tagged Category B and the document's own header states that none of it is validated with real users and that nothing in it may be quoted elsewhere as if it came from one. The cross-cutting observation that items 1 to 3 are one theme and 4 to 6 are another is the most valuable thing it produced, and it directly shaped the collapse from six items into three problem statements.

**Output rejected.** Any framing that would have let a hypothesis read as a finding. The HOD rubber-stamping point was flagged as possible scope creep and marked optional rather than carried forward as a requirement.

**Verification.** None possible. That is the point of the tag.

**Final human decision.** Mine: keep it, label it, and never let it outrank a confirmed audit finding. Where a hypothesis and a confirmed finding covered the same ground, the confirmed finding is what the problem statement cites.

**Mistakes caught.** The real risk here was not a wrong hypothesis, it was laundering. AI-generated plausibility reads exactly like research if you let it into a document without a tag. The tagging convention exists because of this task.

---

## 2. Design system and Figma build

**Task.** Build the foundations, component library, three shells, all screens for all five roles, and the cross-cutting states.

**Tool.** Claude driving the Figma Plugin API by script.

**Output kept.** The build: 204 variables carrying web code syntax for handoff, the generic and domain component sets, and the screens covering flows F-01 through F-08.

**Output rejected.** Nothing wholesale. Individual components were rebuilt when verification found them defective, listed below.

**Verification.** Every design system claim checked against what the file actually contained.

**Final human decision.** Mine on every specification question the build surfaced, including the lock-on-submit contradiction between two documents, which the build could not resolve on its own.

**Mistakes caught.**

- The Dialog component had zero component properties and hardcoded content, so nothing could instance it. It was also 520px wide, matching none of its four documented sizes, and redrew its own footer buttons instead of instancing Button. The same defect it was supposed to fix in the modals, one level down.
- Input and Textarea were documented but never built, while two modals specify a textarea.
- The Approved review note variant was documented as confirmed and built. It was hand-drawn on the screen, not a component. The variant did not exist.
- The reversible confirmation dialog contradicted its own spec: an info circle and a primary-blue confirm where the spec requires a warning triangle and a destructive one.
- The edit grid had four days where the read-only grid had five.

None of these were caught by looking at the file. They were caught by checking claims against it.

---

## 3. AI design review, and verifying it

**Task.** Review the Figma build against the seven design system documents.

**Tool.** Claude, in a separate pass from the one that built it.

**Output kept.** Four findings. All four were real and all four were actioned.

**Output rejected.** Seven claims, verified false against the source documents and the live file.

**Verification.** Line by line. Each claim traced to the document it cited.

**Final human decision.** Mine: do not action section 1 of the review at all, and record the false claims in the same document as the true ones so nobody re-actions them later.

**Mistakes caught.** This is the entry that changed how I work.

The review's stated number one priority was that typography had drifted into a two-font system, reversing a documented Inter-only decision. There is no Inter-only decision anywhere in this project. Two documents state the two-font decision explicitly and the build matches them exactly. Had I trusted the review's own ranking, I would have spent the effort reversing a correct decision.

The other six followed the same shape. Variables described as missing that existed by the hundred. Six text styles described as possibly short when six is the deliberate number, because the seventh role is marked optional and was skipped. A field label described as off-spec that matches its spec word for word. A shell described as having no desktop breakpoint, where the reviewer had counted only the secondary size and missed that 1024 is the primary.

Two further findings were real but pointed at the wrong thing. The tabular-figures recommendation was sound but aimed at the desktop grid, where times are column headers and tabular figures do nothing. The actual ragged-column problem was on the mobile day list, and the better fix was a fixed-width time column, which is font and locale independent. And "convert two modals to Dialog instances" was impossible as written, because the Dialog could not be instanced at all until it was rebuilt.

A confident review with a ranked priority list is the most dangerous artifact AI produced on this project, precisely because it looks like the output of diligence.

---

## 4. Prototype wiring

**Task.** Wire every screen into clickable flows.

**Tool.** Claude driving the Figma Plugin API.

**Output kept.** 343 links across 20 flow starting points, with the HOD approval queue genuinely draining rather than faking a decrement.

**Verification.** By script: zero dead ends, zero broken links, every transition on a motion token.

**Final human decision.** Mine: disclose the shortcuts rather than let a reviewer read them as design. The publish dialog shows type-to-confirm without enforcing it, because a static prototype cannot validate typed text. The login role field cycles on click rather than opening a menu. Neither is a design decision and both are written down as such.

**Mistakes caught.** The prototype cannot click from the HOD's decision to the admin's returned draft, because those are two people's sessions. Left as two entries with an explanation, rather than wired into a fake continuity that would have implied the product does something it does not.

---

## 5. Frontend and backend implementation

**Task.** Build the React frontend and the FastAPI backend, connect them to a real database, and make generation work end to end.

**Tool.** Claude, writing most of the code.

**Output kept.** The working application.

**Verification.** Automated tests on the backend, browser checks on specific fixes, and reading the code rather than trusting the summary of it.

**Mistakes caught.** These are the ones that matter most, because the design was already signed off when they were found.

- **The conflict service was never called.** Fully written on the server, backed by real config, and it had no call sites anywhere. The taxonomy was completely specified and the browser was the only thing enforcing any of it. Any other client, or a stale tab, could have written a double-booked room straight through.
- **The conflict adapter would have silently passed everything.** The endpoint schema is snake_case and the checker reads camelCase, so every check would have returned clean. Caught before I described it as working, which is the only reason it is in this list rather than in the product.
- **The timetable screen selected the first record with no ordering**, so a different timetable could load on each visit.
- **A design token was missing and the class merger was discarding the class as a colour**, so a text size emitted no CSS at all. Two independent bugs stacked to produce one silent failure.
- **Error screens were built inside the admin shell.** The 403 rendered admin navigation while telling the user they were signed in as Faculty. Deleted and rebuilt outside every shell.
- **The login error did not distinguish bad credentials from an unreachable backend**, so a user would have been told their password was wrong when the server was simply down.

Two incidents during testing are worth recording because they were destructive rather than merely wrong. A delete test hit the server before the dependency guard had reloaded and removed two live records. A test write to the edit endpoint replaced the timetable wholesale and cut it from 21 entries to 1. Both were restored immediately and both were reported rather than quietly repaired. The lesson I took is that a test against a live database is a write against a live database.

---

## 6. Retrospective lo-fi wireframes

**Task.** Produce lo-fi wireframes after the fact, with two structurally different alternates per screen, on a detached page.

**Tool.** Claude driving the Figma Plugin API.

**Output kept.** 12 chosen frames, 18 alternates, 18 rationale blocks.

**Final human decision.** Mine, and it is the decision I am most willing to defend. For two screens the project records no alternative that was actually weighed. AI could have produced rejected options that sounded like they came from the decision logs, and they would have read as history. I ruled that out explicitly: those alternates are labelled Category B, they cite only constraints that can be checked in a document, and the losing argument is left marked as unwritten rather than filled in.

**Mistakes caught.**

- A first batch placed all content 56 pixels too high, because frame-relative measurements had the top bar subtracted from them. 21 nodes moved.
- A faculty grid was built at roughly 10 free cells against a real 22, which made the Faculty and Student screens look identical and erased the one distinction those two screens exist to show. Both grids rebuilt.
- Rationale blocks ran taller than the row gap and overlapped the frames below. All nine rows re-spaced.
- A student day list rendered one day and left half the frame empty, because the fold guard rejected any day that would not fit whole.
- Counts stated from memory were wrong twice: 24 alternates where there are 18, and 12 open items where there are 7. Both were corrected in the build log, and after the second one I stopped typing counts and started computing them.

That last one is a small thing that generalises. AI stating a number it did not just compute is the same failure as AI stating a fact it did not just check.

---

## 7. This case study

**Task.** Produce the thirteen documents and the evidence set.

**Tool.** Claude, with the repository, the design system, the Figma file and the design review as sources.

**Output kept.** The documents, after verification of the claims in them.

**Verification.** Structural, and it caught things:

- I asserted a skip link in the tab order of `06-interactions.md`. There is no skip link anywhere in the product. Caught by searching the codebase instead of trusting the sentence, and the file now names its absence as a defect.
- The flow YAML used unquoted `yes` and `no` keys, which parse as booleans, so half the branching was silently lost to any tool reading the file. Caught by parsing it rather than eyeballing it.
- A flow diagram routed a failure line straight through an unrelated warning box, so it read as though one caused the other. Caught by rendering the SVG and looking at it.
- One step in the flow graph was unreachable, because the handoff between the admin and the HOD had no outgoing link.
- The backend stack does not match the brief, which locks it as Node.js. It is FastAPI in Python and there is no decision record explaining the change. Recorded as an unexplained deviation rather than written up as though it were the plan.

**Final human decision.** Mine on framing throughout: what counts as evidence, what stays tagged as assumption, and that the case study leads with the absence of user testing rather than burying it near the end.

---

## What this log adds up to

Across seven tasks, AI produced most of the artifacts and almost none of the judgements. The recurring failure was not incompetence, it was confident wrongness in exactly the register that reads as diligence: a ranked priority list, a stated count, a plausible rejected option, a summary of code that does not match the code.

Every one of those was caught the same way. Not by reading the output more carefully, but by checking it against something that cannot argue back: the document it cited, the file it described, the parser, the browser, the database.
