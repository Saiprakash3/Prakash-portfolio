# Outcome

Three categories, kept apart on purpose. Blending them is how a case study ends up claiming a result it does not have.

---

## Measured

Facts with a number behind them, all reproducible by running the repository's own tooling.

| Measure | Value | Source |
|---|---|---|
| Screens designed | 85 light, each with a dark twin | Extracted from the design file |
| Component sets | 49 | `spec:coverage` |
| Screen coverage | 85 of 85 implemented, 0 not built | `spec:screens` |
| Component mapping | 49 built, 1 deliberately omitted, 0 unmapped, 0 broken | `spec:coverage` |
| Navigation edges | 206 across the light screens | `graph.js` |
| Prototype reactions | 514 across 170 frames, every destination resolving | `spec:validate` |
| Product rules enforced | 15, each negative-tested | `check-rules.js` |
| Colour pairings verified | 70 across both themes, 0 failing | `check-a11y.js` |
| Verification gates | 8, all passing | `npm run verify` |
| Lo-fi exploration | 23 frames, 8 screens, 3 options each | Figma page `01 — Lo-Fi Wireframes` |
| Accessibility labels | 176 across 81 files | Source count |
| Device width verified | 360dp on a 720 x 1600 phone at 2.0 density | `uiautomator` measurement |

Two measurements worth reading twice.

**The app was exercised 30pt narrower than the canvas it was drawn on** and nothing broke. That is the only real evidence behind the fluid-layout claim, and it was an accident.

**The touch measurement corrected a design mismatch.** Settings rows had shipped at 44dp, the touch-target floor, where the design specifies 52. Measuring found what reading had not: 136 physical pixels at 2.625 density.

---

## Observed

Things I watched happen, on a device, without a user present.

**The complete discovery path works end to end on a real phone.** Sign up, location permission, feed, tap a post, destination page, route detail. Walked by hand on a realme NARZO N61, captured in `evidence/03-final-screens/`.

**Dark mode is a full theme rather than an inversion**, seen first on the device because the phone was set to dark. That was the first time the dark palette had rendered anywhere outside the design file, and the status colours held their meaning against deep tints: `evidence/03-final-screens/03-destination-page-dark-device.png`.

**Ten defects that all eight gates passed.** The feed card not being tappable, sign out doing nothing, inert social chips, the keyboard covering Save, misaligned settings rows, the `fill` bug in 51 places, a rendered server message, fixtures that never threw a realistic error, missing full-screen error states, and one regression I introduced while fixing another.

**The keyboard fix was verified in the only way that proves it**: tapping Save with the keyboard still open, rather than dismissing it first and declaring success.

---

## Assumed

Everything here is unvalidated. Each is stated with what would change my mind.

**That access, safety and freshness above the photographs is what people want.** The most prominent component in the product rests on this, and the evidence is secondary observation of travel forums rather than anyone saying it. *Would change my mind:* five people shown a destination page, asked what they would do next, treating Trip Readiness as an obstacle rather than an answer.

**That contributors will accept a six-step submission** for the sake of structured data. Six steps is a lot to ask of someone who has just got home from a trip. *Would change my mind:* drop-off concentrated at any single step, particularly step 5, which asks for six photographs.

**That withholding coordinates makes fragile places more likely to be shared, not less.** The feature exists because overexposure is a documented problem, but nobody has confirmed that a contributor who currently stays silent would post under these terms. *Would change my mind:* contributors using the protection option rarely, or asking for the destination to be hidden entirely rather than just its pin.

**That offline preparation is a real behaviour rather than a stated preference.** *Would change my mind:* download rates near zero once the transport exists.

**That refusing a completeness score is right.** A percentage would be legible and motivating, and I rejected it because it invites farming the number rather than documenting the road, and implies a precision that absent data does not support. That reasoning is sound and untested. *Would change my mind:* contributors unable to tell what is still missing from their submission without one.

---

## Open defects

Recorded rather than quietly carried.

**A Limited route and a deleted route are indistinguishable.** Both arrive as `NOT_FOUND` and render the same state. A route with thin documentation is a normal condition of the product; a deleted one is a failure. Separating them needs a distinct code from a server that does not exist yet.

**No haptics anywhere.** Not a decision. Three places would earn it: the save toggle, blocking validation, and download completion.

**Backgrounding and low battery are unhandled.** `AppState` is not referenced anywhere in the source, so nothing pauses, refetches or re-authenticates on resume.

**User-facing strings are inline** rather than externalised, which will need doing before any language beyond English.

---

## What does not exist

**The backend.** The contract is complete: 18 sections, three integrity guarantees, a data model. Nothing implements it. The client's API layer is written, typed, and has never made a request.

**Three native integrations.** The download transport, the photo picker, and map rendering are modelled in the UI and not wired to the platform. The offline promise, which is the product's clearest differentiator, is currently a claim rather than a demonstrated capability.


---

## Lessons

**A green build is not a working product.** Eight gates passed while the most-used gesture in the app did nothing and while a photograph filled the entire screen. The gates verify what they were written to verify. I had started reading them as though they verified more.

**Fixtures that are too kind hide the error layer.** Every fixture failure was a plain error with a friendly sentence, so a taxonomy of eleven error codes had never once been exercised. Making the fixtures throw realistically exposed states that could not previously have appeared.

**A tool that generates the source of truth needs backing up before it needs improving.** The plugin was refined for days and committed never. On 2026-08-05 it disappeared from disk, and for several hours the position was that 85 screens could be edited by hand and never regenerated. It was recovered the next day and is now in version control. The recovery was luck and does not retire the lesson.

**Scope claims need the scan that supports them.** "Only this screen is affected" came from a narrow grep and was wrong by a factor of 53. The correction cost minutes; believing it would have cost the whole class of bug.

---

## What I would do next, in order

1. **Test the Trip Readiness assumption.** Five people, one screen, one question. It is the cheapest test available and it targets the most exposed decision in the product.
2. **Build the backend far enough to make offline real.** Feed, destination, and the download transport. Until then the differentiator is undemonstrated.
3. **Run TalkBack end to end**, starting with focus order on the destination page.
4. **Look at 320pt and at 200% text**, together, since narrow screens and large type compound.
5. **Add haptics** to the three interactions that have no other confirmation.
