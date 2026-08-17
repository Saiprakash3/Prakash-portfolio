# Evidence index

81 artifacts. 78 PNGs exported from Figma at native resolution, and 3 SVG flow diagrams drawn for this case study.

Two source files:

- **Design file**, for wireframes, explorations, final screens and state captures: [Automated-timetable-generator](https://www.figma.com/design/e1mriObARklCYTkiV5vaVa/Automated-timetable-generator?node-id=0-1), file key `e1mriObARklCYTkiV5vaVa`. Node IDs are given so any frame can be opened directly by appending `?node-id=` to the file URL.
- **FigJam process board**, for the service blueprint, decision map, conflict model and IA: [process board](https://www.figma.com/board/Rv8z0ccrdAhUUT3UyCNzFY/Automated-timetable-generator?node-id=0-1), file key `Rv8z0ccrdAhUUT3UyCNzFY`.

Every path below was checked against the filesystem. Nothing is listed that does not exist.

---

## Wireframes

Lo-fi, built retrospectively on a detached `Lo-Fi Wireframes` page. Fills are white, light grey and mid grey only; strokes are 1px grey; type is Inter Regular at 14 and 11; no design system tokens, no shared components, no variable bindings. These are the chosen layouts. The alternates are in the next section.

| # | File | Node | Size | What it shows |
|---|---|---|---|---|
| 1 | `evidence/01-wireframes/01-admin-setup-overview.png` | `567:3` | 1440×900 | Nine setup categories with completion states and the count fixed at the top |
| 2 | `evidence/01-wireframes/02-admin-setup-faculty.png` | `567:193` | 1440×900 | A single setup category as a sortable table with per-row actions |
| 3 | `evidence/01-wireframes/03-admin-timetable-draft.png` | `571:2` | 1440×900 | Draft review: conflict summary above a day-by-period grid, right gutter left for the drawer |
| 4 | `evidence/01-wireframes/04-admin-cell-edit-drawer.png` | `571:193` | 1440×900 | The drawer open, docked, with the grid still visible beside it |
| 5 | `evidence/01-wireframes/05-hod-approvals-list.png` | `573:2` | 1024×768 | The HOD's two-destination shell and a queue of one |
| 6 | `evidence/01-wireframes/06-hod-approval-detail.png` | `573:38` | 1024×768 | Read-only grid, the admin's note, and a single bottom-bar decision |
| 7 | `evidence/01-wireframes/07-faculty-my-timetable-375.png` | `575:2` | 375×812 | Faculty mobile: the same grid as desktop, clipped and scrolling horizontally |
| 8 | `evidence/01-wireframes/08-faculty-my-timetable-1280.png` | `575:118` | 1280×800 | Faculty desktop. 8 of 30 cells filled |
| 9 | `evidence/01-wireframes/09-student-my-timetable-375.png` | `577:2` | 375×812 | Student mobile |
| 10 | `evidence/01-wireframes/10-student-my-timetable-1280.png` | `577:120` | 1280×800 | Student desktop. 22 of 30 cells filled, because a student's view is unfiltered |
| 11 | `evidence/01-wireframes/11-lab-coordinator-my-timetable-375.png` | `580:2` | 375×812 | Lab coordinator mobile |
| 12 | `evidence/01-wireframes/12-lab-coordinator-my-timetable-1280.png` | `580:104` | 1280×800 | Lab coordinator desktop. 6 of 30 filled, all of them halves of two-period labs |

The density differences between 8, 10 and 12 are deliberate and load-bearing. They are what distinguishes three screens that would otherwise look identical.

---

## Explorations

Two structurally different alternates per screen. Reasoning for each is in `05-exploration.yaml`; the rationale blocks also sit beside each frame in Figma.

Eleven trace to a rejection recorded at the time. Seven were reconstructed afterwards and are marked as such, with the losing argument left unwritten rather than invented.

| # | File | Node | Category | Rejected because |
|---|---|---|---|---|
| 1 | `evidence/02-explorations/01-setup-overview-alt-a-wizard.png` | `581:2` | A | Removes flexibility the audit never flagged as a problem |
| 2 | `evidence/02-explorations/02-setup-overview-alt-b-free-navigation.png` | `581:49` | A | Reproduces the current state; progress must be persistent, not on request |
| 3 | `evidence/02-explorations/03-setup-faculty-alt-a-master-detail.png` | `586:2` | B | Changes the shell layout for one of nine categories |
| 4 | `evidence/02-explorations/04-setup-faculty-alt-b-card-directory.png` | `586:126` | B | Cards cannot be column-sorted, and sorting is a stated core requirement |
| 5 | `evidence/02-explorations/05-timetable-draft-alt-a-day-at-a-time.png` | `587:2` | B | Removes the week rather than toggling to the day |
| 6 | `evidence/02-explorations/06-timetable-draft-alt-b-conflict-worklist.png` | `587:139` | B | Detaches a conflict from the cell that carries it |
| 7 | `evidence/02-explorations/07-cell-edit-alt-a-modal-overlay.png` | `582:2` | A | Covers the grid, forcing the close-and-reopen cycle the audit already flags |
| 8 | `evidence/02-explorations/08-cell-edit-alt-b-inline-expansion.png` | `582:224` | B | Displaces every cell below it while the admin is reading for conflicts |
| 9 | `evidence/02-explorations/09-hod-approvals-alt-a-reuse-admin-shell.png` | `584:2` | A | A nine-item setup sidebar for a role that never configures anything |
| 10 | `evidence/02-explorations/10-hod-approvals-alt-b-notification-inbox.png` | `584:89` | A | More general than the problem needs; the queue is never longer than one |
| 11 | `evidence/02-explorations/11-hod-detail-alt-a-change-list.png` | `591:2` | B | No prior version exists to diff against on a first submission |
| 12 | `evidence/02-explorations/12-hod-detail-alt-b-per-cell-annotate.png` | `591:95` | B | Produces N reasons where the returned-draft component carries one |
| 13 | `evidence/02-explorations/13-faculty-alt-a-mobile-only.png` | `594:2` | A | Shows what mobile-only costs on a laptop: a 375 column and two dead gutters |
| 14 | `evidence/02-explorations/14-faculty-alt-b-day-list.png` | `594:110` | A | The day list and the grid became two mental models of the same data |
| 15 | `evidence/02-explorations/15-student-alt-a-mobile-only.png` | `595:2` | A | As above, for Student |
| 16 | `evidence/02-explorations/16-student-alt-b-day-list.png` | `595:124` | A | Worst here: unfiltered, so only two of five days reach the fold |
| 17 | `evidence/02-explorations/17-lab-coordinator-alt-a-mobile-only.png` | `597:2` | A | As above, for Lab Coordinator |
| 18 | `evidence/02-explorations/18-lab-coordinator-alt-b-day-list.png` | `597:108` | A | Splits every two-period lab into two rows, for the role whose whole view is labs |

Category A means a recorded rejection. Category B means reconstructed afterwards against a documented constraint.

---

## Final screens

From the `Prototype — All Screens` page. Ordered as the product's own pipeline runs.

| # | File | Node | Size | Stage |
|---|---|---|---|---|
| 1 | `evidence/03-final-screens/01-login-shared-all-roles.png` | `303:6340` | 1440×900 | One login, five roles, explicit role field |
| 2 | `evidence/03-final-screens/02-admin-setup-overview.png` | `109:2` | 1440×900 | Setup progress |
| 3 | `evidence/03-final-screens/03-admin-setup-faculty.png` | `306:7780` | 1440×900 | A setup category |
| 4 | `evidence/03-final-screens/04-admin-setup-subject-faculty-mapping.png` | `143:4337` | 1440×900 | Mapping, where qualification is stored |
| 5 | `evidence/03-final-screens/05-admin-setup-elective-baskets.png` | `144:4375` | 1440×900 | Elective baskets list |
| 6 | `evidence/03-final-screens/06-admin-elective-basket-config.png` | `135:2926` | 1440×900 | Basket configuration, the screen the old product had no equivalent for |
| 7 | `evidence/03-final-screens/07-admin-bulk-import-step3-validate.png` | `311:9333` | 1440×900 | Bulk import, validation before commit |
| 8 | `evidence/03-final-screens/08-admin-timetable-no-timetable-yet.png` | `112:220` | 1440×900 | The status system's empty state |
| 9 | `evidence/03-final-screens/09-admin-timetable-draft-post-generation.png` | `120:328` | 1440×900 | Draft with the post-generation summary |
| 10 | `evidence/03-final-screens/10-admin-timetable-draft-review-and-edit.png` | `321:7724` | 1440×900 | Review and edit. **Hero image** |
| 11 | `evidence/03-final-screens/11-admin-cell-edit-drawer-open.png` | `311:7481` | 1440×900 | The drawer, docked, grid visible |
| 12 | `evidence/03-final-screens/12-admin-cell-edit-time-slot-picker.png` | `311:9175` | 1440×900 | Slot picker, which never offers the lunch hour |
| 13 | `evidence/03-final-screens/13-admin-send-for-approval-modal.png` | `311:7441` | 1440×900 | Confirm is the trigger, and it locks |
| 14 | `evidence/03-final-screens/14-admin-timetable-pending-approval.png` | `130:1410` | 1440×900 | Locked, waiting |
| 15 | `evidence/03-final-screens/15-admin-timetable-draft-changes-requested.png` | `182:4501` | 1440×900 | Returned draft carrying the HOD's reason verbatim |
| 16 | `evidence/03-final-screens/16-admin-timetable-approved.png` | `130:1647` | 1440×900 | Approved, publish now available |
| 17 | `evidence/03-final-screens/17-admin-publish-confirmation.png` | `311:7524` | 1440×900 | Type-to-confirm on the irreversible action |
| 18 | `evidence/03-final-screens/18-admin-timetable-published.png` | `121:638` | 1440×900 | Live, with a published-on timestamp |
| 19 | `evidence/03-final-screens/19-hod-approvals-list.png` | `383:10124` | 1024×768 | The HOD's queue |
| 20 | `evidence/03-final-screens/20-hod-approval-detail.png` | `124:194` | 1024×768 | Read-only review and one decision |
| 21 | `evidence/03-final-screens/21-hod-request-changes-modal.png` | `311:9432` | 1024×768 | Reason required |
| 22 | `evidence/03-final-screens/22-readonly-faculty-my-timetable-1280.png` | `341:573` | 1280×799 | Faculty desktop. Detail line reads section and room |
| 23 | `evidence/03-final-screens/23-readonly-student-my-timetable-1280.png` | `340:573` | 1280×799 | Student desktop. Unfiltered by design |
| 24 | `evidence/03-final-screens/24-readonly-lab-coordinator-my-timetable-1280.png` | `341:593` | 1280×799 | Lab coordinator desktop. Detail line inverts to lab and teaching faculty |

---

## Flow diagrams

Drawn for this case study. No flow diagrams existed in the Figma file, so these are the only artifacts here not exported from it. Each states its own confidence tag in its footer.

| # | File | What it documents |
|---|---|---|
| 1 | `evidence/04-flow-diagrams/01-timetable-lifecycle-state-machine.svg` | The five statuses, the four forward transitions, the single reverse edge, and the gating rules that sit on top of them |
| 2 | `evidence/04-flow-diagrams/02-generate-review-approve-publish-swimlane.svg` | F-02 to F-05 across Admin, System and HOD lanes, including both failure branches and both HOD outcomes |
| 3 | `evidence/04-flow-diagrams/03-cell-edit-conflict-severity.svg` | F-03: what each severity tier does, and why enforcement is split between client and server |

Machine-readable equivalent: `04-flow.yaml`.

---

## State captures

The states a product is judged on and usually does not have. Loading, failure, empty, blocked, degraded and error.

| # | File | Node | Size | State |
|---|---|---|---|---|
| 1 | `evidence/05-state-captures/01-login-error-invalid-credentials.png` | `303:6341` | 1440×900 | Credentials rejected, without disclosing which field was wrong |
| 2 | `evidence/05-state-captures/02-admin-initial-load-skeleton.png` | `136:3127` | 1440×900 | Skeleton holding layout so nothing reflows on arrival |
| 3 | `evidence/05-state-captures/03-admin-offline-degraded.png` | `136:3300` | 1440×900 | Reads from last-loaded data, writes disabled |
| 4 | `evidence/05-state-captures/04-admin-timetable-generating.png` | `129:1196` | 1440×900 | Generation in progress |
| 5 | `evidence/05-state-captures/05-admin-generation-failed.png` | `129:1315` | 1440×900 | Failure naming a likely cause and routing back to Setup |
| 6 | `evidence/05-state-captures/06-admin-generation-blocked-while-pending.png` | `311:7687` | 1440×900 | Generation gated while awaiting the HOD |
| 7 | `evidence/05-state-captures/07-admin-draft-3rd-final-warning.png` | `222:6078` | 1440×900 | Third draft, persistent banner rather than a toast |
| 8 | `evidence/05-state-captures/08-admin-draft-history-empty.png` | `548:11261` | 1440×900 | Empty history that explains what will fill it |
| 9 | `evidence/05-state-captures/09-admin-remove-record-confirmation.png` | `523:11413` | 1440×900 | Destructive confirmation |
| 10 | `evidence/05-state-captures/10-admin-remove-blocked-record-in-use.png` | `529:10812` | 1440×900 | Deletion refused, with the dependants named |
| 11 | `evidence/05-state-captures/11-admin-regenerate-confirmation.png` | `319:8901` | 1440×900 | Regenerate, destructive |
| 12 | `evidence/05-state-captures/12-admin-republish-confirmation.png` | `311:7566` | 1440×900 | Republish over a live timetable, with no undo behind it |
| 13 | `evidence/05-state-captures/13-admin-delete-draft-confirmation.png` | `311:7644` | 1440×900 | Draft deletion, available only at or after publish |
| 14 | `evidence/05-state-captures/14-hod-approvals-list-empty.png` | `304:519` | 1024×768 | Drained queue, before the area hides itself |
| 15 | `evidence/05-state-captures/15-readonly-no-assignments.png` | `127:183` | 379×812 | Explicit empty state, not a blank grid |
| 16 | `evidence/05-state-captures/16-error-404-page-not-found.png` | `558:11582` | 1440×900 | Route not found |
| 17 | `evidence/05-state-captures/17-error-403-no-access.png` | `558:11594` | 1440×900 | Wrong role. Rendered outside every shell |
| 18 | `evidence/05-state-captures/18-error-500-something-went-wrong.png` | `558:11604` | 1440×900 | Render-time crash fallback |

Items 16 to 18 were built twice. The first attempt placed them inside the admin shell, where the 403 showed admin navigation while telling the user they were signed in as Faculty. These are the rebuilt, standalone versions.

---

## Process board

A FigJam board covering the thinking behind the screens rather than the screens themselves. Built after the fact from the project's own documents, not reconstructed from memory: every claim on it traces to `INTERACTION_DECISIONS.md`, `USER_FLOWS.md`, `PATTERNS.md` or `DOMAIN_COMPONENTS.md`.

Decisions on the board are colour-coded by who actually made the call, because AI drove most of the production work on this project and saying which choices were mine matters. Green is my decision, blue is an AI recommendation I reviewed and confirmed, yellow is a build-level choice AI made that I did not explicitly review at the time, red is still open.

| # | File | Node | Size | What it shows |
|---|---|---|---|---|
| 1 | `evidence/06-process-board/00-board-overview.png` | `0:1` | 1994×3000 | The whole board. Downscaled from 4336×6526; the four section exports below are at native resolution |
| 2 | `evidence/06-process-board/01-legend-decision-ownership.png` | `4:5` | 2576×548 | The four decision-ownership colours and what each one means |
| 3 | `evidence/06-process-board/02-service-blueprint.png` | `5:14` | 3232×1564 | Six stages against five lanes: Admin, HOD, the three read-only roles, what the system does, and the rules that bind it. Five decision stickies underneath |
| 4 | `evidence/06-process-board/03-decision-map.png` | `7:101` | 2532×2642 | Eight decisions as question, what lost and why, what won, and what the choice then constrained downstream |
| 5 | `evidence/06-process-board/04-conflict-model.png` | `9:164` | 2572×1462 | All 20 rules across three severity tiers, the five that cannot be implemented with the blocker named for each, and where each rule is enforced |
| 6 | `evidence/06-process-board/05-ia-and-role-access.png` | `10:185` | 1796×1216 | Five roles into three shells into four top-level areas |

Two honesty notes carried on the board itself rather than only here. Every losing option in the decision map is one the project actually recorded, with one exception: inline row expansion was reconstructed afterwards and its argument is mine rather than a recorded rejection. And the conflict model states that the implementation audit's headline of "13 of 20 enforced" is the client-side count and understates the real figure by two.

---

## Source documents

Not exported artifacts, but the primary sources every claim in this case study traces back to. All are in the project repository.

| Document | Role in this case |
|---|---|
| `Project files/Existing website UX Audit.md` | The audit. Origin of every confirmed finding |
| `Project files/INSIGHTS.md` | AI-generated hypotheses, Category B, tagged at source |
| `Project files/RESEARCH_SYNTHESIS.md` | Where confirmed and assumed evidence are separated |
| `Project files/PROBLEM_STATEMENTS.md` | PS-01, PS-02, PS-03, and why three rather than six |
| `Project files/INFORMATION_ARCHITECTURE.md` | Four areas, five roles, three shells, and the questions left open on purpose |
| `Project files/USER_FLOWS.md` | F-01 to F-08, including the superseded email hand-off and why it stayed on the page |
| `Design System/INTERACTION_DECISIONS.md` | Where the open questions were closed, each with its reason |
| `Design System/DOMAIN_COMPONENTS.md` | The 14 domain components and their as-built revisions |
| `Design System/ACCESSIBILITY.md` | Targets, contrast rules, and the testing plan that has not been run |
| `Design System/FOUNDATIONS.md` | Tokens, palette, breakpoints |
| `Design System/COMPONENTS.md`, `PATTERNS.md`, `DESIGN_PRINCIPLES.md` | Generic components, copy templates, principles |
| `Project files/Claude design review V1.md` | The AI review, its four valid findings, and its seven false ones |
| `Project files/PROTOTYPE_REVIEW_BRIEF.md` | Prototype scale, disclosed shortcuts, and the caveat that nobody has walked it |

One document is cited by two others and does not exist anywhere in the project: `DECISION_LOG.md`. It is named in `PROJECT_BRIEF.md` and `INFORMATION_ARCHITECTURE.md` as the record of confirmed decisions. Several decisions are therefore traceable only to the documents that mention them, and not to a primary record. Listed here because an evidence index that omits a missing source is not an evidence index.
