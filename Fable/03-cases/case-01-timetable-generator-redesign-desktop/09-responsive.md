# Responsive behaviour, desktop down

Four widths: 1440, 1280, 1024, 768. Below 768 is the read-only shell's territory and is out of scope for this file.

The important thing about this system is that the three shells do not share a responsive story, because they do not share a device reality. An admin building a timetable is at a desk. A student checking tomorrow's first period is on a phone. Designing one adaptive layout to cover both would have meant compromising the admin's density to serve a viewport the admin never uses.

So the ranges are assigned rather than universal:

| Shell | Designed at | Not designed for |
|---|---|---|
| Admin | 1440 primary, 1280 minimum | Anything below 1280. Mobile admin edit views are excluded by principle, not by oversight |
| HOD | 1024 primary, 768 tablet fallback | Mobile |
| Read-only | 375 primary, 768 tablet, 1280 desktop | Nothing; this shell covers its whole range |

The one component that appears in all three shells is the timetable grid, and it behaves the same way everywhere, which is the subject of its own section below.

---

## 1440, the Admin primary

This is the width the admin shell is drawn at and the one every other admin width is a reduction from.

**Persists:** a 240px sidebar showing all eleven destinations with their completion states, the top bar with the status pill and its timestamp, the page heading with its primary actions on the right, and the full 956px timetable grid with a right gutter wide enough for the cell edit drawer to occupy without covering the grid.

**Nothing collapses, moves or hides.** Everything the admin needs is simultaneously visible, and the drawer-beside-grid relationship that the whole editing model depends on has room to exist. That relationship is the reason the admin shell has a stated minimum at all.

---

## 1280, the Admin minimum

**Persists:** the sidebar at full width with all destinations still labelled, the status pill, the grid at its full 956px with all six periods and five days, and the drawer.

**What tightens:** page margins reduce. The gutter between the grid and the drawer closes to nothing.

**What moves:** the drawer stops sitting beside the grid and starts overlapping its right edge. The grid does not shrink to make room, because compressing a day-by-period matrix makes cells too narrow to hold a subject name plus a detail line.

**What this costs:** the admin can still see most of the grid while editing, but a conflict originating in a Friday afternoon cell can end up behind the drawer. The mitigation is that the conflict message names the day, period, section and resource in text, so the location is readable even when the cell is not visible.

This is the floor. Below it the editing model stops working as designed rather than degrading gracefully, which is why the design system states 1280 as a requirement rather than a preference.

---

## 1024, the HOD primary

For the HOD this is the design target, not a fallback.

**Persists:** the two-destination top bar, the read-only grid at its full 956px inside a 960px content column, the admin's note, and the decision actions.

**What is different by design rather than by adaptation:** the HOD shell has no sidebar to collapse. It was built as a distinct shell with two destinations rather than a narrowed copy of the admin's, so there is nothing here that needs to fold away. The layout is not the admin shell surviving a smaller viewport; it is a different shell that happens to be smaller.

**What hides:** nothing. Every element on the HOD screen at 1024 is present because the screen was drawn at 1024.

**The admin shell at 1024 is below its stated minimum.** The app still loads, and it degrades to horizontal scrolling rather than breaking, but this is explicitly not a designed state. I am not going to describe it as supported.

---

## 768

**HOD, tablet fallback.** The two destinations stay in the top bar; there are only two, so they fit. The content column narrows to the viewport and the grid begins to scroll horizontally rather than compress. The decision actions stay in the bottom bar and stay full-size, because they are the reason the screen exists. This is a fallback rather than a target: usable, not optimised.

**Read-only, tablet.** A designed width. The week grid stays a week grid and gains horizontal scroll. The greeting and the published-as-of timestamp stay above it.

**Admin: out of scope.** Not a gap, a decision. Mobile and small-tablet admin edit views are excluded by principle. An admin does not build a timetable on a tablet, and building a responsive edit grid for a viewport nobody uses it on would have cost density at the widths where the work actually happens.

---

## The timetable grid, at every width

The grid is the component that determines the whole responsive story, so its rule is worth stating on its own.

**It does not reflow, and it does not compress.** At every width, in every shell, it keeps its column widths and scrolls horizontally when it does not fit. The day column is pinned so a row stays identifiable while scrolling sideways, and on the narrowest viewports the column headers reduce to start times, since the period number carries no meaning for someone reading rather than editing.

This was not the original decision. The mobile read-only view used to reflow the week into a vertical day list, and that was reversed on 2026-08-01 for a reason worth quoting in its shape: the day list and the grid had drifted into two different mental models of the same data, so a phone user and a desktop user reading their own timetable were looking at genuinely different artifacts. Only the grid shows the shape of a week, meaning gaps, back-to-back blocks and free afternoons.

Horizontal scroll is the honest trade. A day-by-period matrix cannot reflow to 375px without becoming something other than itself, so it keeps its real proportions and asks the user to scroll.

Two role-specific costs made the reversal clearer, and both are visible in `evidence/02-explorations`:

- A student's view is unfiltered, because a student attends everything their section does. Their day list was the longest of the three, and only two of five days reached the fold.
- A lab is always two consecutive periods. A per-period list splits every lab into two rows, for the one role whose entire view is labs.

The grid is also the single documented exception to the 200% zoom rule: the interface must remain usable at 200% without horizontal scrolling everywhere except here, where scrolling is the design.

---

## What persists at every width

Three things never collapse, never hide, and never move into a menu, in any shell at any width:

- **The status pill.** It sits in the shell chrome outside the scrollable region specifically so it survives both scrolling and narrowing. A status that disappears at 1024 would fail PS-01 at exactly the width where a user is most likely to be on an unfamiliar machine.
- **The primary action of the current screen.** Generate, Send for approval, Approve, Publish. These are never pushed into an overflow menu.
- **Conflict badges.** They are attached to the cell that carries them and travel with it when the grid scrolls.

---

## A caveat about all of the above

The Figma file contains drawn frames at 1440, 1280, 1024, 768 and 375, and the implementation uses Tailwind's default breakpoints, which the design system adopts deliberately rather than defining its own.

What has not happened is a resize pass through the built product at each of these widths, checking that the described behaviour is the actual behaviour. The 1440 admin view and the read-only views have been seen running. The 1280 admin minimum, where the drawer starts overlapping the grid, is specified and drawn but I have not verified the built behaviour at that width. It is the most likely place for design and implementation to have diverged, because it is the width nobody develops at.
