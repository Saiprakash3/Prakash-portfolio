# Automated timetable generator

Confidence tags used throughout: **EVIDENCE** (verifiable in the audit, the repository, or the design file), **TESTIMONY** (stated directly by the product owner), **INFERENCE** (reasoned from documented behaviour), **ASSUMPTION** (unvalidated).

---

## The problem

A single department at MVGR College of Engineering builds its timetable by hand every term. Building it manually is slow, and the errors it produces are the kind that only show up when two classes turn up to the same room. A React frontend already existed to help: about twelve screens, all admin-facing, covering faculty, subjects, labs, mappings and a timetable view.

Two things were wrong with it.

The first is that the existing UI performed no conflict detection on manual edit. Not partial coverage, not a few missing rules. None. **(EVIDENCE, confirmed directly by the product owner in `RESEARCH_SYNTHESIS.md`.)** An admin could move a class into a slot where that faculty member was already teaching, save it, and the system would accept it without comment. The tool's whole purpose is producing a conflict-free schedule, and the one place a human touches it was the one place nothing was checked.

The second is that nothing anywhere told you what you were looking at. Version history and the absence of undo on republish was, by a wide margin, the most repeated complaint in the audit, and it surfaced independently under the Admin, Faculty and HOD sections **(EVIDENCE)**. When three separate role reviews arrive at the same complaint without referencing each other, that is worth more than any single loud finding.

Then the process changed underneath the product. An HOD approval step was added: the HOD now has to approve a timetable before it goes live. That introduced a distinction the interface had no way to express. A timetable could be a draft, awaiting approval, approved, or published, and the UI showed the same thing in all four cases.

Setup had its own problem. Ten operations sat in the sidebar as flat menu items with no order and no completion state, so a new or infrequent admin had no way to know what was already configured or what came next. Since admin usage spikes once a term, "infrequent" describes almost every admin, almost always.

---

## My role

Sole contributor. I ran the UX audit of the existing site, the research synthesis, the problem framing, the information architecture, the user flows, the interaction decisions, the design system, the Figma component library and prototype, and then the frontend and backend implementation.

A backend developer was scheduled to join after the frontend was finished. As of 2026-08-05 that had not happened, which is why the backend in the repository is mine.

I used AI heavily and it is not incidental to how this was made. Rather than fold that into the narrative, it is logged task by task in `11-ai-log.md`, including the places where I kept the output, the places where I threw it away, and the mistakes I caught in it.

---

## What the research said

The most important thing about this research is what it does not have. I had no access to any Faculty, Student, Admin, HOD or Lab Coordinator. Not one interview, not one observation session. `INSIGHTS.md` states this in its own header and asks that nothing in it be quoted elsewhere as if it came from a real user. I have kept to that here.

So the evidence splits cleanly, and the case study is only worth reading if I keep the halves apart.

**Confirmed, from the product owner's direct knowledge of the existing system (EVIDENCE / TESTIMONY):**

- No conflict detection exists on manual edit.
- The existing Add Faculty, Add Subject and Add Lab forms already validate on the frontend. This is a strength to preserve, not a gap to fix. It is the only finding that told me to leave something alone.
- Version history and republish-without-undo was the most repeated complaint across the audit.
- Elective basket configuration needs a screen that does not exist. The current `displayElective` shows a count and an add action, nothing more.

**Hypotheses, not findings (ASSUMPTION, Category B):** everything in `INSIGHTS.md` about what admins, faculty and HODs are likely to struggle with. Each one is reasoned from comparable systems, and each is labelled in the source. The status-badge pattern, for instance, is drawn from how document-approval and CMS tools solve the same problem, not from watching anyone use this one.

One research entry is worth calling out because of what happened to it. The audit recorded that the HOD approval flow had a real step outside the app: an email bridging the in-app review and the in-app approval. It was filed as confirmed, and three downstream documents leaned on it. On 2026-07-17 the product owner removed the email entirely.

I did not rewrite the finding. A research entry is a record of what was observed, and a later design decision cannot make a past observation untrue. What changed is that the design stopped accommodating it. The bullet stays, with a note pointing at what superseded it, and I went back through the three documents that had cited it as justification.

### Three problems, not six

The audit produced six in-scope items. Treating them as six features would have produced six UI treatments for what are really two needs plus one distinct interaction pattern:

- **PS-01, state and trust visibility.** Admin and HOD need to know, without digging, whether a timetable is draft, pending, approved or live.
- **PS-02, safe manual editing.** An admin needs to know that fixing one thing has not broken another.
- **PS-03, efficient first-time setup.** An admin needs to get through per-term data entry without guessing what is left.

PS-02 is split out from PS-01 deliberately. Both are about trust, but a status display and active error prevention are different interaction patterns, and collapsing them would have hidden that.

---

## Constraints

- **No access to users.** The single largest constraint. It caps the strength of every claim in this case study and it is why the confidence tags exist.
- **4 hours a week across 4 weeks**, as scoped in the brief. Real elapsed time ran longer and I did not track it to the hour, so I am not going to claim a figure.
- **Solo**, with backend work nominally deferred to someone who had not arrived.
- **Stack locked** to React, Node.js and SQL, explicitly not to be revisited. The frontend and database match. The backend does not: it is FastAPI in Python, and an older Node mock backend is still sitting in the repository. I have not found a decision record explaining the change, so I am recording it as an unexplained deviation rather than dressing it up as a plan.
- **No database connected** when the work started, which is why several expected screens could not be captured from the existing product at audit time.
- **The old UI is reference only.** The redesign is built from scratch.
- **A broken citation I inherited and did not fix.** `PROJECT_BRIEF.md` and `INFORMATION_ARCHITECTURE.md` both cite `DECISION_LOG.md` as the record of confirmed decisions. That file does not exist anywhere in the project. Several decisions are therefore traceable only to the documents that mention them, not to a primary record.

---

## Interaction decisions

The information architecture deliberately left several questions open and named them as open. Each was then closed with a stated reason. These are the ones that shaped the product most.

**Setup is a checklist, not a wizard.** Every category stays visible and reachable, each shows empty, partial or complete, and blocked categories carry a one-line reason. Admin is never forced through a fixed sequence. A wizard was the obvious answer and it is the wrong one: the audit describes the lack of *visible order* as the problem, never the ability to move around freely, and the documented flow already has the admin choosing what to tackle next. A wizard would have removed flexibility nobody complained about. Pure free navigation was equally wrong, because progress visibility is currently absent altogether, so a completion summary has to be persistent rather than available on request.

**Status lives in the shell chrome, not the page body.** A status banner inside scrollable content scrolls out of view during exactly the moment it matters, which is when someone is deep in a long grid. Fixing it in the header keeps it true regardless of scroll position.

**The edit panel is a docked drawer, not a modal.** The flow requires the summary panel to update while the admin is still editing, and has the admin moving from cell to cell without a close-and-reopen cycle. A modal covering the grid forces that cycle. It also breaks the blocking-conflict behaviour, where the admin needs to see where else in the grid the conflict originates without losing the current edit.

**Conflicts have three tiers, not two.** The original flow described a binary: accept the warning or adjust. That is not sufficient, because the cases are not alike.

- **Blocking** is a physically impossible state, such as the same person or room committed twice in one slot. It cannot be saved. The field stays open and there is no accept option. This is the part that changes the product rather than the message.
- **Warning** is a policy or fit issue a human might reasonably override, such as overload or capacity slightly exceeded. Accept and it saves, marked conflicted for later review.
- **Informational** is a flag worth attention that is not an edit mistake at all, such as a lab pairing gap that reflects a setup shortfall. Shown, never gated.

**The HOD gets a separate shell, not a stripped-down copy of the admin's.** The audit states plainly that the HOD does not live in the full admin interface and needs a review-and-approve experience rather than a configuration screen. Reusing a nine-item sidebar for a role that does two things would have reintroduced the exact complaint.

**The email hand-off was removed, and removing it closed a defect.** The old flow had the admin confirm the HOD's address, compose in their own mail client, send externally, come back, and mark the action complete. That last step was what moved Draft to Pending. It was never designed or built, which means the transition had no trigger at all. Confirming the dialog is now the whole action: it sets the status and locks the timetable in one call.

---

## The design

The prototype covers all five roles across 59 screens: [Figma file](https://www.figma.com/design/e1mriObARklCYTkiV5vaVa/Automated-timetable-generator?node-id=0-1), page **Prototype — All Screens**. Open it in Present mode rather than edit mode.

One shared login serves all five roles, with an explicit role field. The field is a convenience: the backend validates the selected role against the account's actual role record, and a mismatch is caught before routing. See `evidence/03-final-screens/01-login-shared-all-roles.png`.

Setup opens on an overview that answers the only question that matters at that moment, which is what is left. Each of the nine categories carries a completion state, and the count sits at the top rather than in a sidebar badge (`02-admin-setup-overview.png`). Bulk import runs as a bounded four-step modal, because unlike editing it is a linear task with a start and an end (`07-admin-bulk-import-step3-validate.png`).

Generation is gated rather than always available: it runs when no timetable exists and setup is complete, or after the HOD has requested changes. Attempting it while pending fires a toast that says what it is waiting for, instead of a disabled button that explains nothing (`evidence/05-state-captures/06-admin-generation-blocked-while-pending.png`).

After generation the draft arrives with a summary above the grid, reporting how many sessions were placed, how many gaps need attention, and how many placements the repair pass adjusted (`09-admin-timetable-draft-post-generation.png`). Clicking any cell opens the drawer, and checks run as the admin types rather than on save (`11-admin-cell-edit-drawer-open.png`). The full decision path is in `evidence/04-flow-diagrams/03-cell-edit-conflict-severity.svg`.

Send for approval locks the timetable immediately on confirm, not at the point of approval (`13-admin-send-for-approval-modal.png`). The HOD's Approvals destination appears in their navigation only when something is pending and hides itself when the queue empties, which is why this product has no notification centre: the nav item is the notification (`19-hod-approvals-list.png`). Requesting changes requires a written reason, and that reason reaches the admin's returned draft verbatim (`15-admin-timetable-draft-changes-requested.png`).

Publishing is the irreversible one and is gated behind type-to-confirm (`17-admin-publish-confirmation.png`). Everyone else then sees the same published data filtered to their own role, and the detail line changes per role: a faculty member sees section and room, a lab coordinator sees the lab and the teaching faculty, because the coordinator is the second person in the room rather than the teacher.

---

## Testing and what it changed

No usability testing has been done. Nobody outside this project has used the prototype or the build, and I am not going to describe anything here as validated.

What did happen is documented in `10-testing.md`. Three things are worth pulling forward, because each changed the design.

**The prototype was audited by script, not by a person.** Zero dead ends, zero broken links, every transition on a motion token. That proves the structure holds and proves nothing about whether it is understandable, which the prototype review brief says in its own closing caveat.

**An AI design review produced four useful findings and seven wrong ones.** Verifying it line by line against the source documents and the live file was the actual work. Its stated top-priority item, a claimed typography drift, was false: the two-font decision it flagged as a deviation is the documented decision. Had I actioned the review as written I would have reversed a correct decision on the strength of a confident-sounding paragraph. The four findings that survived were real and were fixed.

**Implementation found what the design review could not.** The conflict service existed on the server and was never called from anywhere, so despite the taxonomy being fully specified, the browser was the only thing enforcing any of it and the API would have accepted a double-booked room from a stale tab. Separately, the edit grid had four days while the read-only grid had five, meaning the same timetable had a different week length depending on whether you were editing it. Both are the kind of defect that survives every review that only looks at pictures.

---

## Outcome

What is proven: the design system, the prototype and the implementation exist, agree with each other, and the conflict taxonomy is enforced in code for 13 of its 20 rules. The seven that are not are each blocked on a data model that does not exist yet, and I have named which one in each case rather than leaving them as gaps.

What is not proven: that any of it is easier to use. No admin has touched it. The full separation of measured, observed and assumed outcomes is in `12-outcome.md`.

---

## Reflection

The mistake I keep coming back to is the error screens. I built 404, 403 and the crash fallback inside the admin shell, which is wrong, because those routes render outside every shell. The 403 was worse than merely misplaced: it showed the admin sidebar while telling the user they were signed in as Faculty, so the page contradicted itself in the one moment a user most needs to believe it. I deleted them and rebuilt them standalone.

The second thing I would flag to anyone reading this critically is the retrospective wireframes. I built lo-fi alternates for each screen after the fact, and for two of them the project records no alternative that was actually considered at the time. It would have been easy to invent plausible-sounding rejected options and present them as history. I labelled those honestly and left the reasoning for a human to fill in, because a fabricated rationale is worse than an admitted gap.

What is next is not more design. It is one admin, one term of real setup data, and watching where they stop.
