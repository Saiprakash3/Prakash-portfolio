# Outcome

Three categories, kept apart deliberately. Measured means counted or checked. Observed means seen working. Assumed means believed and unevidenced. Nothing moves up a category because it would read better there.

---

## Measured

Verifiable in the repository, the design file, or the source documents.

**Conflict taxonomy.** 20 rules. 13 are enforced client-side, 7 server-side, with overlap. 5 are blocked on data models that do not exist and are named individually rather than left as gaps.

One note on that arithmetic, because the source is imprecise and repeating it uncritically would be the wrong move. The implementation audit's headline reads "13 of 20 enforced". Counted per rule, 13 is the client-side figure; 15 of the 20 are enforced somewhere once the two coordinator-load rules that exist only on the server are included. 15 enforced plus 5 blocked reconciles to 20. The headline understates by two.

The 5 blocked, with the reason for each:

| Rule | Blocked on |
|---|---|
| Faculty marked unavailable for a slot | No availability model exists. It needs a per-faculty unavailable-slots field, which is a setup feature rather than a check |
| Lab unsuitable for the subject | Equipment is free text. Any match would be string-guessing dressed as a rule |
| Batch double-booking | There is no batch entity. Batch is a free-text label |
| HOD assigned to a lab | Unreachable. The HOD is not a faculty record, so cannot be assigned to anything. Implementing it would be dead code |
| HOD lecture count outside range | Same reason |

**Design system.** 204 Figma variables covering colour, spacing, radius, border width, motion duration, icon and container sizing, breakpoints, z-index and typography, all bound and all carrying web code syntax for handoff. Six text styles, which is the deliberate number: the seventh documented role is optional and was skipped.

**Prototype.** 59 screens on the prototype page. At the point it was audited: 52 screens, 343 links, 20 flow starting points, zero dead ends, zero broken links, every transition on a motion token at 200ms or 300ms.

**Coverage.** 5 roles, 3 shells, 9 setup categories, flows F-01 through F-08.

**Wireframes.** 12 chosen frames, 18 alternates, 18 rationale blocks. 11 alternates trace to a recorded rejection; 7 are reconstructions and are labelled as such.

**Design review.** 4 findings stood. 7 were false. 2 more were real but aimed at the wrong surface.

**Contrast.** Verified numerically against the confirmed palette. Success-500 on success-100 measures 2.05:1 against a 3:1 floor for meaning-carrying icons; warning and danger pass the same test at 3.58:1 and 3.62:1. Four semantic solid fills were moved to the 700 stop after the seeds tested between 2.71:1 and 4.18:1 as solid fills with white text.

**Tests.** Backend unit tests for conflict detection and security, integration tests for the auth and setup flows, and a regression test for the admin timetable workflow.

---

## Observed

Seen working. Not measured, not tested by anyone else.

The application runs end to end against a live Neon Postgres database. Sign in, work through setup, generate a timetable, edit cells with live conflict feedback, send for approval, approve as the HOD, and publish. Generation produces a real schedule from real setup data, respecting faculty and room occupancy and keeping two-period labs inside one half-day.

The redesign closed defects that would otherwise have shipped, and the substantive ones are listed in `10-testing.md`. The one worth repeating here is that the server-side conflict service was fully written and never called from anywhere, so the specified taxonomy was enforced only by the browser. Every review looked at that feature and saw it finished.

Status is visible everywhere a timetable is, in shell chrome that survives scrolling. Setup reports what is done and what is blocked, with the reason. Deletion is refused when other records depend on the target, and the dialog names them.

None of this is a usability outcome. It is the system doing what it was specified to do.

---

## Assumed

Believed, unevidenced, and load-bearing. If these are wrong, the redesign does not deliver.

- That a persistent status pill answers "is this the live one" for an admin who did not read any documentation.
- That a checklist with completion states is materially less daunting than ten flat menu items. This is the whole basis of PS-03 and it rests on comparable patterns rather than on this product's users.
- That the three severity tiers are legible as three things. If a user reads all of them as "error", the model collapses back into the binary it replaced and the design's central decision buys nothing.
- That a control refusing to save is understood as a rule rather than a bug. This is the assumption I trust least, because a blocked control and a broken control look identical until someone reads the message.
- That an admin reads the post-generation summary before scanning the grid.
- That in-app status is a sufficient replacement for the email that used to tell the HOD something was waiting. Removing the email closed a real defect; it also removed a push signal and replaced it with a pull one.

---

## Lessons learned

**A specified rule with no call site is not a rule.** The conflict service was written, correct, config-backed, and inert. Every artifact said the feature was done. Only running it revealed otherwise. I now check for the call site, not the implementation.

**Verification is the work; the review is the raw material.** The AI design review's top-ranked finding was false, and acting on the ranking would have reversed a correct decision. The value came from checking the review, not from having one. That reversed how I spend time on any review, human or otherwise.

**Confident output in the register of diligence is the dangerous kind.** A ranked priority list, a stated count, a plausible rejected option. Each of these was wrong at least once here, and each was wrong in a format that signals rigour. The fix was mechanical rather than attitudinal: stop stating numbers I did not just compute, stop describing files I did not just read.

**Naming why something is blocked beats marking it done.** Five conflict rules cannot be implemented. Writing "no batch entity exists, batch is a free-text label" is more useful to whoever picks this up than a partial check that appears to work.

**Tag research at the moment of creation or it launders itself.** AI-generated plausibility is indistinguishable from research findings once it has been quoted twice. The Category A, B and C convention was the single highest-leverage process decision in the project.

**Removing a step can close a defect.** The email hand-off looked like a process simplification. It was also the only thing standing between Draft and Pending, through an affordance that was never built, so the transition had no trigger at all. Simplifying the flow fixed a bug nobody had reported.

**A research finding and a design decision are different objects.** When the email was removed, the audit finding that recorded it stayed, with a note. A later decision cannot make a past observation untrue, and rewriting research to match the current design destroys the ability to ask why something changed.

---

## Future improvements

Ordered by what I would actually do next.

**1. Put it in front of one admin, for one term of real setup data.** Everything else on this list is speculation until that happens. The specific things to watch: whether they understand that a blocking conflict is a rule, whether they read the post-generation summary, and where they stop during setup.

**2. Fix the two accessibility defects that undercut the core feature.** The conflict badge and the post-generation summary need live regions, because right now the feedback PS-02 exists to deliver is silent to a screen reader user. Then add a skip link, so a keyboard user does not tab through eleven sidebar destinations on every page load.

**3. Answer republish properly.** Version history and the lack of undo on republish was the audit's most repeated complaint, arriving independently from three role reviews. Draft history exists, but there is still no undo after publishing. This is the largest piece of the original problem still open.

**4. Build the data models that unblock the five conflicts.** A per-faculty availability model, structured equipment tags instead of free text, and a real batch entity. Each is a setup feature, not a check.

**5. Run the verification that was specified and never done.** A screen reader pass over admin setup, admin timetable, HOD approvals and the read-only shell. A keyboard-only pass end to end. An automated scanner on every route. All three are named in the design system's own testing plan and none has happened.

**6. Verify 1280.** The admin minimum, where the drawer starts overlapping the grid, is specified and drawn and never checked in the built product. It is the width nobody develops at, which makes it the likeliest place for design and code to have quietly diverged.

**7. Reconcile the two documentation defects.** `DECISION_LOG.md` is cited as the record of confirmed decisions by two documents and does not exist, which means several decisions are traceable only to the documents mentioning them. And the backend is FastAPI where the brief locks Node.js, with no decision record explaining the change. Neither affects the product; both affect whether the next person can trust the paper trail.

---

## What I will not claim

That this is faster, clearer, or less error-prone than what it replaces. It is designed to be, the reasoning is written down and traceable, and the parts that can be checked have been. But no admin has used it, so the only honest summary is that the system now does what it was specified to do, and whether the specification was right is still an open question.
