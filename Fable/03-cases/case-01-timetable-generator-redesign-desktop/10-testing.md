# Testing

## No usability testing was done

Zero participants. No admin, faculty member, student, HOD or lab coordinator has used the prototype or the build. Nobody outside this project has seen either one in operation.

This is not a scheduling accident, it is the shape of the project: the brief states that no real access to any of those roles was available for research, and that constraint held from the first day to the last. Everything in this case study that describes how someone will experience the product is a claim, not a finding.

The prototype's own review brief closes with the same admission in its own words: the prototype was built and audited entirely by script, structure is provably sound, and nobody has yet walked it in Present mode as a first-time user.

What follows is what verification did happen. Each kind of verification is paired with what it can and cannot prove, because that pairing is the only thing that makes this section worth reading.

---

## What was actually run

### 1. Structural audit of the prototype, by script

**Method:** every frame, link and transition on the prototype page enumerated and checked programmatically.

**Result:** 52 screens, 343 links, 20 flow starting points, zero dead ends, zero broken links, every transition on a motion token at either 200ms or 300ms.

**Proves:** a reviewer clicking through will not hit a broken link or a screen with no way out, and timing is consistent with the design system rather than arbitrary.

**Does not prove:** that any next click is obvious, that a 300ms drawer open feels right, or that the flow makes sense to someone who did not build it. A graph with no dead ends can still be incomprehensible.

### 2. AI design review, then line-by-line verification of the review

**Method:** an AI review of the Figma file against the seven design system documents, followed by checking every claim it made against the source documents and the live file.

**Result:** four findings stood. Seven were factually wrong.

This is the single most useful piece of verification in the project, and not for the reason it was commissioned. Its stated top-priority finding was that typography had drifted into a two-font system, reversing a documented Inter-only decision. There is no Inter-only decision anywhere in the project. The two-font system is the documented decision, stated in two separate documents. Acting on the review as written would have reversed a correct decision on the strength of a confident paragraph.

The other six incorrect claims followed the same pattern: variables described as missing that existed by the hundred, a text style count described as short that was deliberately six, a field label described as off-spec that matched its spec exactly, a shell described as having no desktop breakpoint where the reviewer had counted only the secondary size.

**Proves:** that a review is a set of hypotheses, and that the verification pass is the work.

**Does not prove:** anything about usability. It is a specification-conformance check.

### 3. Documentation against build, repeated passes

**Method:** each design system claim checked against what the Figma file and the code actually contained.

This is where most real defects came from. Selected findings:

| Found | Why it mattered |
|---|---|
| The Approved review note variant was documented as confirmed and built. It was hand-drawn on the screen, not a component instance. The variant did not exist | The document asserted something the file did not contain, so anyone building from it would have assumed a component they could reuse |
| The reversible confirmation dialog contradicted its own spec: an info circle with a primary-blue confirm, where the spec requires a warning triangle and a destructive confirm | It had zero instances, so it was fixed rather than worked around |
| The Dialog component had no component properties at all and hardcoded Send-for-approval content, so nothing could instance it. It was also 520px wide, matching none of the four documented sizes, and redrew its own footer buttons instead of instancing Button | Two modals could not be converted until the Dialog was rebuilt as a real parameterised component |
| Input and Textarea were documented but never built, and two modals specify a textarea | The modals could not be completed correctly without building it first |
| Two documents disagreed on whether submitting for approval locks the timetable | Resolved by the product owner. The dialog copy that said "You can keep editing until they respond" was therefore wrong and was corrected |
| The edit grid had four days, Monday to Thursday. The read-only grid had five | The same timetable had a different week length depending on whether you were editing it, and it made an HOD's Friday change request impossible to act on |
| Success-500 on success-100 measures 2.05:1, below the 3:1 floor for a meaning-carrying icon | The specification's own rule could not be met by one of its variants. Built at the 700 stop instead, and the spec recorded as defective |

**Proves:** internal consistency between what is written, what is drawn, and what is built.

**Does not prove:** that the specification is right. A system can be perfectly self-consistent and wrong about its users.

### 4. Automated tests on the backend

Unit tests for conflict detection and security, integration tests for the auth and setup flows, and a regression test for the admin timetable workflow.

**Proves:** the conflict rules behave as written and the main workflow does not regress silently.

**Does not prove:** that the rules are the right rules.

### 5. Defects found by building it

The largest defects were not found by any review. They were found by running the thing.

| Found during implementation | Consequence if it had shipped |
|---|---|
| The server-side conflict service existed, was fully written, and was never called from anywhere. It had no call sites | The taxonomy was completely specified and the browser was the only thing enforcing any of it. The API would have accepted a double-booked room from a stale tab or any other client. This is the one that mattered most: the feature looked finished from every angle except the one that counts |
| The timetable screen selected the first record with no defined ordering | A different timetable could load on each visit |
| The conflict adapter for the edit endpoint passed snake_case data to a checker that reads camelCase | Every check would have silently passed. Caught before it was claimed as working |
| A design token was missing and the class merger was discarding the class as a colour | A text size silently emitted no CSS at all |
| Error screens were built inside the admin shell | The 403 rendered admin navigation while telling the user they were signed in as Faculty, so the page contradicted itself |
| The login error message did not distinguish a wrong password from an unreachable server | A user would have been told their credentials were wrong when the backend was simply down |

---

## Observed issues and changes made

"Observed" here means observed in the artifact, not observed in a user. Every row above that names a defect was fixed, with three exceptions carried forward deliberately:

- **Setup screens show a Draft status pill on a first-ever setup pass**, where no draft exists yet and it should read "No timetable yet". It is uniform across the screens, so it reads as intentional, which is what makes it worth fixing rather than leaving.
- **A naming collision in the sample data**, where the lab coordinator and a faculty member share an initial and surname despite being different people from different pools.
- **Copy templates in three documents name a faculty member who does not match the record in the file.** They are templates rather than data, but a reader has no way to know that.

---

## Assumptions this testing rests on

- That specification conformance is a proxy for quality. It is a weak one.
- That an admin will read a post-generation summary before scanning the grid. Never observed.
- That a blocking conflict which refuses to save will be understood as a rule rather than a bug. This is the assumption I am least comfortable with: a control that will not let you proceed and a control that is broken look identical until you read the message.
- That the status pill in shell chrome is noticed at all. Placement solves availability, not attention.
- That nine setup categories with completion states is less daunting than ten flat menu items. Plausible, unverified, and it is the entire basis of PS-03.

---

## Remaining risks

**High.** Nobody knows whether the severity model is legible in use. The distinction between cannot-save and can-save-with-a-mark is the core of the product, and it is communicated by icon, colour and message. If a user reads all three tiers as "error", the model collapses into the binary it replaced.

**High.** The conflict badge has no live region, so a screen reader user gets no announcement of the feedback the feature exists to deliver. See `08-accessibility.md`.

**Medium.** Seven of the twenty conflict rules are not enforced, each blocked on a data model that does not exist. A user cannot tell which rules are live, so the system's silence on an unenforced rule is indistinguishable from approval.

**Medium.** Republish still has no undo. This was the audit's most repeated complaint and the redesign only partly answers it.

**Medium.** The 1280 admin minimum, where the drawer begins overlapping the grid, is specified and drawn but never verified in the built product.

**Low.** The prototype's publish dialog shows type-to-confirm without enforcing it, which a reviewer could mistake for the intended behaviour if it is not disclosed. It is disclosed in the review brief.

---

## Confidence

**High** on internal consistency. The documents, the design file and the code agree, and where they disagreed the disagreement was found and recorded rather than smoothed over.

**Moderate** on the problem framing. The three problem statements trace back to audit findings the product owner confirmed directly, which is the strongest evidence available here.

**Low** on every claim about ease of use, learnability, or whether the redesign is better for the people who will use it. There is no evidence for any of that, and this case study does not claim it.

The next thing this project needs is not more design. It is one admin, one term of real data, and someone watching where they stop.
