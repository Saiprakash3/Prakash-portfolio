# Accessibility

Scope: desktop. Target is WCAG 2.2 Level AA across the whole system. AAA was considered and rejected, because meeting it would have required giving up density that admin work depends on.

This file separates three things that are easy to blur, and blurring them is how accessibility claims become false:

- **Specified** means it is written into `Design System/ACCESSIBILITY.md`.
- **Built** means it is present in the frontend and I verified it by reading the code, not by remembering that I wrote it.
- **Verified** means it was tested with the assistive technology in question. Very little here is verified, and the gaps are listed at the end rather than buried.

The keyboard contract and per-screen tab order are in `06-interactions.md`. This file covers the guarantees underneath them.

---

## Focus order

Focus order follows visual reading order on every screen. The two places where that rule needed a decision rather than an application:

**The drawer takes focus on open and returns it on close.** Focus moves into the cell edit drawer when it opens and returns to the originating grid cell when it closes. Without the return, an admin editing twelve cells has to re-find their position in a day-by-period matrix twelve times, which is worse for a keyboard user than for a mouse user because there is no pointer resting where they left off.

**Errors come after their field.** Error messages sit below the field rather than above, so tab order runs label, then field, then error. Placing the error above would announce a problem before the user reaches the thing that has it.

Status: specified and built.

---

## Focus trapping

Focus is trapped inside modal dialogs and released on close. This is the single intentional keyboard trap in the system; there are no others anywhere.

Where focus lands on open is a per-dialog decision, not a default:

| Dialog | Focus lands on | Reason |
|---|---|---|
| Add or edit record | First field | It is a form; the user came here to type |
| Regenerate, delete draft, remove record | Cancel | Destructive. The safe option should be the one an accidental Enter hits |
| Publish and republish | The type-to-confirm field | Confirm is disabled until that field is satisfied, so focusing confirm would land on a dead control |
| Send for approval | The optional note field | It is the only thing to fill in |

Escape closes the topmost layer only. With the time slot picker open inside the drawer, Escape closes the picker and leaves the drawer open, because closing both would discard an edit in progress on the strength of dismissing a dropdown.

Status: specified. Built through Radix primitives, which handle trapping and restoration. Not verified with a screen reader.

---

## Skip links

**Not implemented.** There is no skip-to-content link anywhere in the product, and none is specified in the design system either. I checked the frontend for one rather than assuming.

This is a genuine defect, and it is worst in the Admin shell, where the sidebar carries eleven destinations. A keyboard user reaching any setup screen tabs through all of them before arriving at the content they navigated to, on every single page load. The cost is highest for exactly the user who can least afford it.

It is listed here rather than in a backlog because a case study that describes an accessibility approach without naming its largest hole is not describing the approach honestly.

Status: not specified, not built. Named as a known defect.

---

## ARIA

**Landmarks.** Each shell is structured with semantic regions rather than generic containers: header, nav, main and aside are present in the built shells. Screen readers use these for jump navigation, which partly mitigates the missing skip link but does not replace it, since it only helps users who know the shortcut.

**Semantic HTML first.** Buttons are buttons, links are links, tables are tables. Divs with click handlers are forbidden except as genuine layout containers. Most ARIA state is then handled by the Radix primitives underneath shadcn rather than hand-written, which is why `aria-expanded`, `aria-checked` and `aria-disabled` appear on the components that need them without being spelled out on every instance.

**Labels.** Every icon-only control and every input without a visible label carries an accessible name. Decorative icons are hidden from the accessibility tree; that is by far the most common ARIA attribute in the codebase, which is the correct ratio when an interface uses icons alongside text labels rather than instead of them.

**Form state.** Invalid fields carry `aria-invalid` and are tied to their message, so the error is announced when the field takes focus rather than only being visible.

**Required fields** are marked with an asterisk and the word required. The asterisk alone is decorative and does not survive being read aloud.

Status: specified and built.

---

## Async updates and announcements

This is the hardest part of the product to get right, because the two most important pieces of feedback both appear without the user doing anything that moves focus.

**What is specified.** Live regions on three surfaces: the toast, the post-generation summary, and the conflict badge. Each of those changes on its own schedule, and a sighted user notices them peripherally. A screen reader user only notices them if they are announced.

**What is built.** The toast is announced, through the live region the toast library provides. `role="alert"` is present on the review note, which is the banner carrying the HOD's returned reason and the third-draft warning, and on the login error.

**What is not built.** The post-generation summary and the conflict badge have no live region and no role. I checked both components directly. This is the most consequential accessibility gap in the product, and it is worse than the skip link:

- The conflict badge is the entire answer to PS-02. Checks run as the admin types, and severity is communicated by a badge appearing on a cell. A screen reader user typing into the drawer gets no announcement that what they just entered is a blocking conflict. The information the whole feature exists to deliver does not reach them.
- The post-generation summary reports how many sessions were placed and how many gaps remain. It updates as edits accumulate, silently.

The blocking tier partially rescues the first case, because a blocking conflict keeps the field open and prevents save, so the user cannot commit an impossible state even if they were never told why. But being stopped without being told why is a bad experience, not an acceptable one.

Status: specified, partly built, and the unbuilt part is named.

---

## Contrast

Contrast was verified numerically against the confirmed palette rather than judged by eye, and the verification changed the tokens.

**Thresholds.** 4.5:1 for body text, 3:1 for large text, 3:1 for the borders and icons of interactive components, 3:1 for meaningful non-text elements including focus rings and status indicators.

**What the check caught.** The success, warning, danger and info seed colours all fail AA as a solid fill with white text, measuring between 2.71:1 and 4.18:1. They were never wrong in badges and toasts, which use a light background with dark text and test between 5.3:1 and 8.2:1. They were wrong only as solid fills, so the solid aliases were moved to the 700 stop rather than the palette being redesigned.

Three specific corrections came out of that:

- Teal solid moved from the 500 to the 600 stop. The seed passes at 4.81:1, which is above the floor but too close to be safe across subpixel rendering, font weight and display calibration.
- Muted foreground moved from neutral-500 to neutral-600. Neutral-500 reaches 3.95:1, which is fine for borders and disabled hints and insufficient for reading text.
- The destructive token was set to danger-700 rather than danger-600, choosing a 6.3:1 margin over a 4.7:1 one specifically because that token backs the publish confirmation, which is the highest-stakes action in the system.

**A rule that failed its own spec.** The review note component specified a 500-stop accent for all three variants. For the approved variant that is success-500 on success-100, which measures 2.05:1, below the 3:1 floor for a meaning-carrying icon. Warning and danger pass at 3.58:1 and 3.62:1. The approved variant was built at the 700 stop instead, and the specification is wrong rather than the build. Recording it as a spec defect matters, because the next person to build from that document would reproduce the failure.

**Colour is never the only signal.** Each of the three conflict severities has its own icon and text label, each of the five status states has its own icon and label, form errors carry an icon and a message rather than only a red border, and setup rows carry a state icon. This is what makes the severity model survive both colour blindness and a monochrome print.

Status: specified, verified numerically, and one spec defect found and recorded.

---

## Screen reader behaviour

What a screen reader user should encounter on the three flows that matter:

**Setup.** Landmarks give the shell structure. The progress summary is a heading followed by a count. Each checklist row announces its category, its state, and, when blocked, the dependency reason, so the reason for a dead-end is available without hovering anything. Tables have a caption or a labelling heading, column headers are marked as headers, and sortable columns announce their sort state.

**Editing a timetable.** The grid is a table with day row headers and period column headers, so a cell can be located by its coordinates rather than by position on screen. Opening a cell moves focus into the drawer. This is where the missing live region bites, described above.

**HOD approval.** The read-only grid reads the same way as the admin one. The admin's note is a labelled region above it. The two actions are ordinary buttons, and requesting changes opens a dialog with a required field.

Status: specified. **Not verified.** No screen reader has been run against this product. The design system's own testing plan names VoiceOver and NVDA over Admin setup, Admin timetable, HOD approvals and the read-only shell, and schedules that for the implementation stage. It has not happened.

---

## Error announcement

| Error | How it reaches a non-visual user |
|---|---|
| Field validation | `aria-invalid` on the field plus a message tied to it, announced on focus |
| Login failure | `role="alert"` on the message. Announced immediately, and it does not disclose which of identifier or password was wrong |
| Blocking conflict | **Gap.** No announcement. The field stays open and save is unavailable, so the user is prevented from committing but not told why |
| Generation failure | Rendered as page content with a named cause, reachable by navigation but not announced on arrival |
| Deletion blocked by dependants | Dialog content, announced when the dialog takes focus |
| Route not found, no access, crash | Full-page content with a heading, reached by normal navigation |
| Returned draft and third-draft warning | `role="alert"` on the review note. Announced on appearance |

---

## What has not been verified

Stated plainly, because everything above describes intent and only some of it describes tested reality.

- **No screen reader test has been run.** Not VoiceOver, not NVDA, on any flow.
- **No keyboard-only pass has been run end to end.** The contract is specified per component; nobody has completed a full task using only a keyboard.
- **No automated scanner has been run.** The plan names axe-core on every route and a Lighthouse floor of 100. Neither has happened.
- **No user with a disability has used this.** This follows from the project having no user access at all, but it is worth stating in its own words here.

Known defects, ordered by how much they cost the user:

1. Conflict badge and post-generation summary have no live region, so the core feedback of PS-02 is silent.
2. No skip link, so every page load starts with an eleven-item sidebar.
3. The review note spec requires a contrast ratio its own approved variant cannot meet.

---

## Out of scope, and named as such

AAA compliance. Cognitive accessibility beyond AA. Assistive technology beyond mainstream screen readers, so voice input, eye tracking and switch access get whatever semantic HTML gives them and no deliberate design. Right-to-left layout and internationalisation; this scope is English only.
