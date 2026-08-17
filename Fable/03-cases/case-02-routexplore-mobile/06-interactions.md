# Interaction design

Mobile only. Every claim here is checked against the implementation rather than the design intent, and where a pattern does not exist in the product it says so instead of describing what it would look like.

Two device facts are worth stating up front, because several measurements below depend on them.

The design frame is 390pt. The phone it was built and run on, a realme NARZO N61, reports **360dp** of width: 720 physical pixels at 2.0 density, confirmed by measuring the tab bar as five cells of 144px. So the app has only ever been exercised at a width **30pt narrower than the canvas it was drawn on**, and it rendered correctly there. That is the strongest single piece of evidence for the fluid-layout claim in `09-responsive.md`, and it was an accident rather than a plan.

---

## Gesture vocabulary

The product uses five gestures. That is a deliberate ceiling, not an inventory of everything considered.

| Gesture | Where | Discoverable |
|---|---|---|
| Tap | Everywhere | Yes |
| Vertical scroll | Feeds, destination page, forms | Yes |
| Horizontal swipe | Photo carousel only | Yes, page dots |
| Vertical drag | Bottom sheet dismissal | Yes, grabber |
| Long press | Comment rows only | No, see below |

Pull to refresh exists in exactly one place. There are no swipe actions anywhere, and no haptics at all.

---

## Gesture discoverability

**Long press is the one gesture with no visual affordance**, and it is used in exactly one component: a comment row, to open its action sheet.

The alternative is a persistent overflow icon on every comment. A feed of comments each carrying a `•••` turns a reading surface into a control panel, and the actions behind it are secondary: report, copy, delete your own. Nothing there is a task a first-time user needs to find.

The cost is real and I am not going to argue it away. A user who does not know about long press cannot delete their own comment. I accepted that for comments specifically and rejected it elsewhere: the overflow on a *card* is persistent, because deleting your own exploration is a task people will go looking for.

**The grabber on a bottom sheet promises the sheet can be dragged, so it can be.** A grabber that does nothing is worse than no grabber, because it teaches the user that affordances in this product are decorative.

---

## Thumb-zone reasoning

The tab bar, sticky primary actions, and the comment input all sit at the bottom of the screen, inside comfortable reach on a 360dp device held one-handed. This is unremarkable and matches platform convention.

The part worth explaining is what is deliberately **not** in the thumb zone. Destructive confirmations are centred modal dialogs, not bottom sheets. Putting "Delete permanently" under the thumb puts the most dangerous action in the easiest place to hit by accident, which is exactly backwards for an action with no undo.

---

## Bottom navigation behaviour

Five tabs. Each owns its own navigation stack, and the destination screens are duplicated into every one of them rather than shared.

That duplication is the single most consequential navigation decision in the product. If you reach a destination from Search and press back, you land in Search. A shared stack cannot do that without special-casing, and special-cased back behaviour is what makes a back button untrustworthy.

Switching tabs uses a fade rather than a slide. A slide implies lateral position in a sequence, and the five tabs are not a sequence.

---

## Navigation gestures and system back

**Android hardware and gesture back is handled explicitly on every sheet.** React Native's `Modal` receives `onRequestClose`, so back dismisses the sheet. Without it, back would pop the screen *underneath* the sheet while the sheet stayed on top, which is the kind of bug that survives review because nobody presses back with a sheet open.

**Overlays that need a URL are routes, not modals.** The comment thread, deep-linkable pickers and the destination page are real navigation entries. Sheets that are purely transient, such as the photo action sheet, are modals. The dividing line is whether the state deserves to be addressable.

**Error states are states, not routes**, for the same reason inverted: a 404 must not become a navigation entry you can press back *into*.

---

## Edge-swipe conflicts

One real conflict exists and it was found on device, not in review.

The photo carousel scrolls horizontally. Wrapping it in a tap target to make the photo open the destination created a competition between the tap and the carousel's own drag. React Native resolves this correctly on its own: a nested scrollable claims the gesture once the finger moves, so the tap only fires when the finger stays still.

The wrapping introduced a different bug entirely. `PhotoCarousel` sizes itself with `alignSelf: 'stretch'` and an aspect ratio, so it needs a parent with a resolved width. The wrapper did not stretch, the width became circular, and the aspect ratio turned that into a photo filling the entire screen. Fixed by stretching the wrapper.

Captures: `evidence/08-build-findings/03-regression-feed-card-media-fills-screen.png`, then `evidence/05-state-captures/01-destination-page-coordinates-protected.png`.

On iOS the carousel would also compete with the interactive pop gesture at the left screen edge. That has never been tested, because the app has never run on iOS hardware.

---

## Pull to refresh

Implemented on the home feed and nowhere else (`HomeFeedScreen.tsx`, `RefreshControl` bound to the paged query's refresh).

It is absent elsewhere on purpose. A destination page is a single resource with an explicit retry in its error state, and adding a second refresh path would mean two ways to do the same thing with different feedback. The feed is the only surface where new content arrives without the user asking.

---

## Swipe actions

**None exist.** No swipe to delete, no swipe to save, no swipe to archive.

Save is a tap on a heart that fills and stays filled. Delete is behind a confirmation. Neither is a candidate for a hidden gesture, because both are consequential and one is irreversible.

A swipe action would also collide with the horizontal carousel inside every feed card, which is the component a swipe-to-save would most obviously belong to.

---

## Undo

**There is no undo anywhere in the product.** The pattern is confirmation before the action rather than reversal after it.

Deleting a comment shows a dialog that states the consequence in plain words: "This removes the comment with no trace. It cannot be undone."

This is a trade I would revisit with real users. Undo is generally the better pattern, because it does not interrupt the common case to protect against the rare one. Two things pushed the other way here. The content is shared and public, so a deletion the author regrets may already have been read by others, and an undo window does not un-read it. The app is also offline-capable, and an undo that depends on a connection surviving for the next five seconds is an undo that fails exactly when the network is worst.

The `Toast` component does carry an action slot, so the affordance for undo exists. No screen uses it for that today.

---

## Bottom sheets versus full-screen flows

The rule is whether the surface owns a task or modifies one.

**Sheets** hold pickers and single decisions: filters over live results, download tier, collection picker, photo actions, add a social link. The common property is that the thing behind them stays relevant while they are open. Filters are the clearest case, because the sheet's own button reads "Show 12 results" and that count is meaningless if you cannot see the results it counts.

**Full screens** hold multi-step tasks and anything with its own back stack: the six-step contribution flow, comment threads, settings.

Contribution was explored as progressive sheets and rejected on a measurement rather than a preference. The keyboard occupies from y=1030 of 2400 on the test device, roughly 43% of the viewport, leaving too little usable height per step once a sheet is stacked on top.

---

## Keyboard avoidance

This is the interaction that most needed a device to find.

The add-social-link sheet has an input and a Save button. On the phone, the keyboard covered Save completely, with nothing on screen to suggest that dismissing the keyboard would reveal it. The app already sets `softwareKeyboardLayoutMode` to resize, which handles ordinary screens correctly. It does nothing here, because **an Android `Modal` window does not honour the activity's `adjustResize`**.

The sheet now lifts by the keyboard height, driven from React Native's own `Keyboard` events, and the lift is clamped to `screenHeight - sheetHeight - insets.top` so a tall sheet cannot be pushed off the top of the screen. The lift subtracts the bottom inset, because the sheet already pads by it and the keyboard covers that area.

Verified by tapping Save with the keyboard still open, which is the only test that actually proves it.

Before and after: `evidence/08-build-findings/01-defect-keyboard-covers-save-button.png`, `evidence/08-build-findings/02-fix-sheet-lifts-above-keyboard.png`.

Elsewhere, form screens use the platform resize behaviour, with `keyboardType` and `returnKeyType` set per field so an email field gets an email keyboard and the last field in a form submits rather than inserting a newline.

---

## Touch feedback

Every interactive surface responds to press. The pattern is a pressed state on the component rather than a global opacity change, so a card, a chip and a text link each dim in a way appropriate to their own surface.

Touch targets follow one rule, stated in the review gate as **keep the pixels, extend the behaviour**. A 24pt icon stays 24pt and gains a 44pt target through hit slop. Growing the icon to meet the minimum would break the visual rhythm of a header to solve a problem that padding solves.

Measured on the emulator rather than assumed: a settings row renders 136 physical pixels tall at 2.625 density, which is 52dp, against a 16dp inset measured at 42 pixels. The row is above the 44dp minimum by design, not by accident.

---

## Haptic feedback

**None. The product has no haptics at all**, and no `expo-haptics` dependency.

This is a gap rather than a decision, and it is the clearest omission in this document. Three places would earn it: the save toggle, because it is a state change with no other confirmation beyond the icon; a blocking validation error, because the user is about to look for what went wrong; and the download-complete transition, because the user has probably put the phone down.

I am recording it as unfinished rather than arguing it was deliberate restraint.

---

## Long press interactions

One, documented above: a comment row opens its action sheet.

Long press is not used for previews, reordering, or shortcuts anywhere else. A gesture with no affordance should carry as little of the product as possible, and one component is the limit I set.

---

## Permission interactions

Location is the only permission the product requests.

A dedicated screen explains the reason **before** the system dialog appears. The OS dialog is one line and cannot make a case for itself, and a cold permission prompt on first launch is the most common way to get a permanent denial.

**Denial is not a dead end.** The feed loads without distance estimates and nothing is blocked. Distance appears if the permission is granted later in system settings. Gating discovery on location would turn a nice-to-have into a wall, and none of the product's core content depends on knowing where the user is.

The photo permission is not documented here because the picker is not wired to the platform.

---

## Offline interactions

Reads fall back to cache on any retryable failure, not only on a hard offline state. A timeout on a dying connection is the same situation as being offline from the user's point of view, so it takes the same path rather than failing while a usable cache sits unread.

The offline feed is a distinct screen state with a banner, not an error. Downloaded routes and their emergency details remain openable. The copy on the network error state says so explicitly, because the most useful thing to tell someone with no signal is what still works.

Writes queue rather than fail. The queue exists in the repository; the transport that would drain it does not.

---

## Motion rationale

Durations and easing curves come from a closed token set: 120ms, 220ms and 320ms, with three easing curves. `spacing(9)` does not compile and neither does an arbitrary duration. A check enforces that every animated duration in the codebase resolves to a token.

The curves carry meaning rather than being interchangeable. Arrivals ease out, so they settle rather than stop. Exits ease in, so a dismissal does not read as though it is still arriving. Changes in place are symmetric.

**Reduce Motion is honoured at the source.** `useMotion` reads `AccessibilityInfo.isReduceMotionEnabled()` and subscribes to changes, so a user who enables the setting mid-session gets the reduced behaviour without restarting. Transitions become instant rather than merely faster, because a fast animation is still an animation to someone who gets motion sick from it.

---

## Interaction rationale

The through-line is that this product is used in bad conditions: one bar of signal, bright sunlight, one hand, at a trailhead, by someone deciding whether a road is passable.

That leads to a small gesture vocabulary with one undiscoverable gesture confined to one component, confirmation instead of undo for irreversible actions on shared content, offline as a first-class state rather than an error, and motion that can be turned off completely.

The two honest gaps are haptics, which should exist and do not, and iOS, where every claim in this document is design intent rather than observation.
