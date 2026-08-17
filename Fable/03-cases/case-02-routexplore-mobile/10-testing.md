# Testing

## Method

**No usability testing was conducted. No user has used this product.**

The reason is specific rather than a shortfall of time. The backend does not exist. The app runs on fixtures that resolve in 350ms and never fail unless deliberately told to, so a task-success measurement would mostly be measuring the fixtures. Watching someone complete a flow against data that always loads and never conflicts tells you very little about a product whose central claim is that it works when the network does not.

What did happen is three separate verification passes, none of which is user research and none of which I will present as such.

**1. Design review against a platform checklist.** Eleven review documents covering the system, base components, domain components, navigation, search, data, offline, forms, accessibility, motion and release readiness. Each screen was checked against gestures, safe areas, keyboard behaviour, touch targets and one-handed reach.

**2. Automated verification.** Eight gates on every change: type checking, token enforcement, 15 product rules, motion tokens, screen coverage against the design file, component coverage, prototype link validation, and 70 colour pairings in both themes.

**3. Device verification.** The app was built for arm64, installed on a physical Android phone over wireless debugging, and the flows walked by hand.

The third pass is the one worth writing about, because it found things the first two could not.

---

## Participants

None. Zero sessions, zero recruited participants, zero observation.

The research phase had the same limitation and documented it in its own header: no live participant pool, with the simulated participant panel explicitly stated as composite rather than real. That constraint runs the whole length of this project and caps every claim in this case study.

**Device used for verification:** realme NARZO N61, Android 15, arm64-v8a, 720 x 1600 at 2.0 density, giving 360dp of usable width. Operated by me, the person who designed and built it, which is the least reliable possible tester of an interface.

---

## Assumptions carried into this, untested

Four from the research phase, each stated with what fails if it is wrong:

| Assumption | If wrong |
|---|---|
| Weekend explorers discover on Instagram but find it insufficient | The product solves a non-problem |
| Access status and safety are top-three pre-trip information needs | Trip Readiness is over-engineered, and it is the most prominent component in the app |
| Travellers prepare for no-signal trips but do it ad-hoc | Offline-first is not a differentiator |
| Enough travellers will contribute if friction is low and attribution is preserved | The platform collapses once seeded content runs out |

The second one carries the most weight. The entire information hierarchy of the destination page rests on it, and it has no evidence behind it beyond secondary observation of travel forums.

---

## Observed issues

All from device verification, and every one of them was live in a build that passed all eight automated gates.

**Tapping a post did nothing.** The design file has the reaction: `push 8.14 Destination Page via [Feed Card]`. The implemented card had five press handlers, for creator, save, overflow, comments and add-comment, and none for the card itself. The single most-used gesture in the product was not wired.

**Sign out did not sign out.** The confirmation dialog closed and nothing else happened. It stayed invisible for as long as a development-only toolbar was the real way in and out of a session.

**Social link chips were inert.** The component was built with an `onPressLink` prop and no screen ever passed one. The chips had carried a link accessibility role the whole time while doing nothing at all.

**The keyboard covered the Save button** on the add-social-link sheet, with nothing on screen to suggest that dismissing the keyboard would reveal it.

**Settings rows were misaligned**, with the chevron sitting against the last glyph of short labels instead of at the right edge. Reported from a screenshot rather than found by me.

**A layout bug in 51 places.** The text primitive's `fill` prop sets `alignSelf: 'stretch'`, which is the cross axis. In a column that fills width, correctly. In a row it stretches the text box vertically and top-aligns the glyphs.

**Route Detail rendered the server's developer message**, with a code comment justifying the exception. The justification did not hold: it looked correct only because the fixtures throw user-shaped sentences, and a real API would have leaked developer text to users.

**The fixtures never threw a realistic error.** Every failure was a plain `Error`, so the entire error-handling layer had never been exercised against the error taxonomy it was built for. The 404 and 403 states could not have appeared even if they had existed.

**One regression I introduced and caught by looking.** Making the feed photo tappable required wrapping the carousel. The wrapper did not stretch, the width became circular, and the aspect ratio turned that into a photo filling the entire screen.

---

## Changes made

| Issue | Change |
|---|---|
| Post not tappable | Added a card-level press on the location line and media, kept off the five nested pressables and off the carousel's drag |
| Sign out inert | Session state moved into a provider so the action has something to change |
| Social chips inert | Chips open the platform profile via an https URL, which resolves to the app if installed and the browser if not |
| Keyboard covering Save | Sheet lifts by keyboard height, clamped, folded into the existing drag transform |
| Settings rows misaligned | Rebuilt as left and right groups with space-between, matching the design, and the row height corrected from the 44 touch floor to the specified 52 |
| `fill` in rows | All 51 sites migrated, and rule 14 added so a new one fails the build |
| Server message rendered | Replaced with a code-derived error state |
| Fixtures too forgiving | Fixtures now throw typed errors with real codes, so 404 and 403 states are reachable in development |
| Carousel regression | Wrapper stretched, restoring the aspect ratio |
| No full-screen error states | Added, covering eight error codes, with retry offered only where the error is retryable |

Two of these became build rules rather than fixes, which is the only way I know to stop a class of bug returning: rule 14 for cross-axis misuse, rule 15 for hardcoded device widths.

---

## What the automated gates did not catch, and why

This is the most useful thing device verification produced, and it is a finding about the method rather than about the product.

The prototype-link gate reports `514 reactions across 170 screens, all destinations resolve`, and it passed on every build where tapping a post did nothing. It proves that each reaction's **target screen exists**. It never checks that the application implements the edge. I had been reading a green result as evidence of a working product, and it is evidence of a consistent design file.

The same applies to the regression. Eight gates passed while a single photograph filled the entire screen, because none of them can see geometry.

---

## Remaining risks

**Unvalidated with users, entirely.** Every interaction decision in this case study is reasoned rather than observed. The highest-exposure one is Trip Readiness: the most prominent component in the product, resting on the least evidenced assumption.

**Never seen at 320 or 430pt.** The layout is fluid and rule 15 prevents hardcoded widths, but neither proves the result reads well at either end.

**Never seen at 200% text**, which combined with a 320pt screen is where I would expect the first real break.

**No screen reader has ever been run against it.** 176 labels, 134 roles, nine live regions, none of them heard. Focus order on the destination page is the most likely thing to be wrong.

**Never run on iOS.** Every iOS claim in this case study is design intent. Dynamic Island handling, the interactive pop gesture conflicting with the carousel, and VoiceOver behaviour are all unobserved.

**Three integrations are modelled but not wired**: the download transport, the photo picker, and map rendering. Everything downstream of them in the flows is designed rather than working, and the offline promise in particular is currently a claim rather than a demonstrated capability.

**A known open defect.** A route with thin documentation and a deleted route are currently indistinguishable, because both arrive as `NOT_FOUND` and render the same state. Separating them needs a distinct code from a server that does not exist yet.

---

## Confidence

**High confidence** that the implementation matches the design file, because that is checked mechanically on every build: 85 of 85 screens, 49 component sets mapped, every prototype link resolving.

**High confidence** in the contrast work, which is calculated rather than judged, in both themes, with its exemptions stated.

**Moderate confidence** in the interaction decisions. They are traceable to documented problems and each rejected alternative has an objective reason, but reasoning is not evidence about behaviour.

**Low confidence** in anything about how this performs in the hand of someone who is not me. That includes the central bet, which is that people want access and conditions above the photographs.

**No confidence at all** in the offline experience, since the transport that would deliver it does not exist.

The single test I would run first is not a full study. It is showing five people a destination page and asking what they would do next, to find out whether Trip Readiness reads as the answer to their question or as an obstacle above the photographs.
