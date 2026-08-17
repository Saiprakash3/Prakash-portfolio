# Desktop interactions

Scope: the Admin shell at 1440 and the HOD shell at 1024. Read-only shells are covered only where a desktop interaction differs from the phone.

Focus management, ARIA and screen reader behaviour are in `08-accessibility.md`. This file covers what the interactions are and why they were built that way. Where a pattern is absent, it says so rather than describing something that does not exist.

---

## Keyboard navigation

The keyboard contract is set system-wide rather than per screen, so a component behaves the same wherever it appears.

| Key | Behaviour |
|---|---|
| Tab / Shift+Tab | Move forward and backward through interactive elements |
| Enter / Space | Activate buttons, links, checkboxes |
| Arrow keys | Move within a composite widget: menus, tabs, radio groups, the time slot picker |
| Escape | Dismiss the topmost overlay: dialog, drawer, tooltip, dropdown |
| Home / End | Jump to first and last in lists and menus |

There are no keyboard traps except the intentional one inside modal dialogs, which is escapable by Escape or the close button.

Two consequences worth stating because they constrained the design rather than following from it:

**Large tables get arrow-key navigation.** Tabbing through a nine-column setup table cell by cell is unusable at real data volumes, so arrow keys move within the table and Tab moves past it.

**The timetable grid is the exception to zoom behaviour.** The interface stays usable at 200% zoom without horizontal scrolling everywhere except the admin timetable grid, which is expected to scroll horizontally. A day-by-period matrix cannot reflow to a narrow viewport without becoming a different artifact, so it keeps its proportions and scrolls.

---

## Tab order

Order follows visual reading order on every screen. The specific sequences that matter:

**Admin shell.** Top bar including the status pill where it is interactive, then the sidebar in listed order, then main content, then the page's primary action. There is no skip link, which means a keyboard user tabs through the whole sidebar on every page. That is a real defect and it is recorded in `08-accessibility.md` rather than glossed here.

**Setup category screen.** Page heading, then the category's own actions (Add, Bulk import), then the table: column headers first so sorting is reachable before the rows, then rows, then each row's edit and delete.

**Timetable draft with the drawer open.** This is the one place where tab order is not simply top to bottom. The drawer takes focus on open, and Tab cycles inside it. The grid behind stays visible but is out of the tab loop until the drawer closes, at which point focus returns to the cell that opened it. Losing that return would mean an admin editing twelve cells has to re-find their place in the grid twelve times.

**Dialogs.** Focus lands on the first interactive element, not the confirm button. On destructive dialogs it lands on Cancel. On the publish dialog it lands on the type-to-confirm field, since confirm is disabled until that field is satisfied.

**Forms.** Label, then field, then error message. Errors sit below the field rather than above so tab order passes through them in that order, and each is tied to its field so it is announced on focus.

---

## Escape behaviour

Escape closes the topmost layer only. It never closes two things at once and never navigates.

| Context | Escape does |
|---|---|
| Cell edit drawer, clean state | Closes, focus returns to the originating cell |
| Cell edit drawer, blocking conflict unresolved | Closes and discards the invalid change. The cell keeps its last valid value. A blocking state cannot be committed, so there is nothing to preserve |
| Time slot picker open inside the drawer | Closes the picker, leaves the drawer open |
| Any confirmation dialog | Cancels, no side effect |
| Publish dialog with text typed | Cancels. Typed text is not preserved |
| Toast visible | Nothing. Toasts are not focus-stealing and do not trap Escape |

The nested case is the one that needed a rule: with the picker open inside the drawer, Escape closes the picker and not the drawer. Closing both would discard the whole edit because the admin dismissed a dropdown.

---

## Hover

Hover carries no information that is not available another way, because it is unavailable on touch and to keyboard users. It is a target-confirmation and affordance signal only.

- Rows in setup tables raise on hover and reveal nothing new. Edit and delete are always present, never hover-revealed.
- Grid cells show a hover surface to signal that a cell is clickable, since a filled cell would otherwise look like static text.
- Conflict badges show the full message on hover as a tooltip. The badge itself already carries severity through icon and colour, so hover adds detail rather than meaning. The same text is reachable on focus.
- Multi-select chips inside a select trigger show up to three, then "and N more". The full list appears on hover or focus, not hover alone.

One gap is documented rather than hidden: several buttons in the Figma prototype have no hover state because they were hand-built frames rather than component instances, including Generate, Regenerate, Send for approval, Publish and the drawer's Save and Cancel. They navigate correctly. The missing hover is a prototype fidelity gap, not a design decision, and it is recorded in the prototype review brief so a reviewer does not read it as intent.

---

## Context menus and right-click

**Not implemented.** Right-click anywhere in this product returns the browser's native menu.

No context menu is specified in any design document. This is a deliberate omission rather than an oversight, for one reason: every action a context menu would offer on a grid cell or a table row is already visible as a persistent control. A context menu would be a second path to the same actions, discoverable only by users who think to try it, and undiscoverable on touch.

The cost is that power users get no acceleration. For an admin who edits a timetable a few times a term, that trade is acceptable. For a daily-use tool it would not be.

---

## Bulk selection

**Not implemented on tables.** There is no row checkbox column, no select-all, and no bulk delete anywhere in setup.

The multi-select that does exist is a form control: a select with checkable options and chips in the trigger, used for choosing several values inside one record, such as the subjects a faculty member is qualified to teach. That is selecting values, not selecting rows.

The need that would have driven bulk selection is bulk data entry at the start of a term, and that is answered by bulk import instead. Import handles the actual volume case, which is getting fifty faculty records in at once, and it validates before committing. Bulk selection would have served bulk deletion, which is both rarer and more dangerous, especially given that single deletion already has to be blocked when other records depend on it.

If bulk selection were added later, the dependency check is the hard part, not the checkboxes: deleting twenty records means twenty dependency checks and a partial-failure state that the current single-record dialog does not have to model.

---

## Drag and drop, and drop targets

**Not implemented. Explicitly deferred, and the deferral is recorded.**

Drag-and-drop editing sits in the four categories the research phase deferred, alongside generation-progress detail, a dedicated dashboard, and granular permissions with an audit trail.

Dragging a session from one cell to another is the obvious gesture for a timetable, so its absence deserves an honest account rather than silence.

What it would have required: a drop target model that answers, at hover time and before release, whether the drop is blocking, warning, informational or clean. The whole point of the severity model is that a blocking conflict cannot be committed, so a drag that lands on an impossible slot has to refuse the drop rather than accept it and complain afterwards. That means running the same constraint checks continuously during the drag rather than on change, and rendering three distinct drop-target states plus a refusal state.

What was built instead: click a cell, edit in a drawer, get the same checks as you type. It is slower per edit and it is honest about what it will not let you do.

Undo was deferred in the same group, which compounds it. A drag gesture without undo is a worse bargain than a click-and-confirm edit without undo, because a drag can be triggered by accident and a drawer edit cannot.

---

## Resize behaviour

**Window resize** is handled by the responsive rules in `09-responsive.md`. The behaviours specific to interaction:

- The cell edit drawer is docked, not floating, so narrowing the window narrows the grid beside it rather than the drawer overlapping content. Below the width where both fit, the drawer takes the full width and the grid goes behind it.
- The timetable grid does not compress its columns to fit. It keeps its column widths and scrolls horizontally, with the day column pinned so a row stays identifiable while scrolling sideways.
- Layout grows with text rather than clipping it, so a browser font-size preference or a longer subject name expands the container.

**No column resizing.** Table columns are fixed width. No drag handles exist on column borders. Column widths are set per table to fit their content type, and the setup tables are narrow enough that resizing solves nothing.

**No panel resizing.** The drawer has one width. The sidebar has one width and does not collapse to icons at desktop sizes.

---

## Multi-pane interactions

There is one genuine two-pane interaction in the product: the timetable grid with the cell edit drawer open.

The panes are not independent. They are two views of one object, and the coupling is the point:

- Changing a value in the drawer updates the conflict summary above the grid immediately, without a save.
- A blocking conflict names another cell. That cell is in the grid, visible, behind the drawer. The drawer is docked specifically so that the admin can read where the conflict originates without closing what they are editing.
- Saving a cell updates the grid behind the drawer, and the drawer stays open so the admin can move to the next cell.

Only the drawer is in the tab loop while it is open. The grid is visible but not interactive-focusable, which avoids the ambiguity of two panes competing for keyboard input.

The HOD approval screen is deliberately single-pane. The grid is read-only and there is nothing to edit beside it.

---

## Inline editing

**Not used.** No value in this product is edited in place.

Setup records are edited in a dialog prefilled with the record's current values. Timetable cells are edited in the drawer. Both were considered against inline alternatives and both were rejected on structural grounds recorded in `05-exploration.yaml`:

- Inline expansion of a grid row displaces every cell below it, so the grid reflows underneath the admin at the moment they are reading it for conflicts.
- Inline editing of a table row cannot host the field-level conflict feedback the drawer carries, because there is no room beside a cell for a message that names another day, period, section and resource.

The one thing that behaves like inline editing is the elective basket, which reopens its own configuration page rather than a prefilled dialog. That is not an inline edit, it is a different screen, and it exists because a basket is built across nested steps that a dialog cannot hold.

---

## Modal editing

Modals are used for exactly two things: bounded linear tasks, and irreversible confirmations.

| Modal | Why a modal rather than a drawer or a page |
|---|---|
| Add and Edit single record | Bounded, short, returns to the same table. Nothing behind it needs to stay readable |
| Bulk import, four steps | Linear and one-directional, with a clear start and end. A stepper does not need to coexist with other work |
| Send for approval | The confirm is the state transition. It also locks the timetable, so the dialog is where that consequence is stated |
| Regenerate, delete draft, remove record | Destructive. Confirm is styled destructive, focus lands on Cancel |
| Publish and republish | Irreversible. Type-to-confirm |

The rule that keeps this from sprawling: a modal is acceptable when the thing behind it does not need to be read while the task is in progress. That is exactly why cell editing is not a modal, and it is the same test applied in both directions.

Two honest notes on the modals as prototyped: the type-to-confirm field on publish shows the pattern but does not gate the confirm button, because a static prototype cannot validate typed text, and a modal always returns to one screen regardless of where it was opened from. Both are prototype limitations recorded in the review brief, not design decisions.

---

## Interaction rationale

Three rules did most of the work, and they are visible in every decision above.

**Feedback belongs at the moment of the action, not at save.** The original product checked nothing on manual edit. Adding a check-conflicts button would have technically closed that gap while leaving the failure mode intact, because a separate step is a step people skip when they are confident and wrong. Checks run as the admin types, which then forces the drawer, which then forces the grid to stay visible.

**Severity decides capability, not just wording.** A blocking conflict is not a strongly-worded warning. It removes the ability to save. That single decision is what makes drag-and-drop expensive, what rules out inline editing in the grid, and what makes the docked drawer necessary.

**Nothing is discoverable by hover or right-click alone.** Every action has a persistent, visible control. It costs screen density and it means power users get no shortcuts, which for a tool used a few times a term is the correct side of that trade.
