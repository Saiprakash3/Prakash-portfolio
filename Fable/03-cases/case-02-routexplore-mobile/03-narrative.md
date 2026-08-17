# RouteXplore

Confidence tags used throughout: **EVIDENCE** (verifiable in the repository, the design file, or a device capture), **INFERENCE** (reasoned from documented behaviour), **ASSUMPTION** (unvalidated). **TESTIMONY** does not appear anywhere in this case. There was no separate product owner and no user was interviewed, so there is nobody whose statement could carry it.

---

## The problem

A traveller sees a waterfall in a reel. The caption says "DM for location". The comments have five spellings of the place name and no answer to the questions that decide whether the trip happens: how far is the last motorable point, what is the road surface, is a sedan going to make it, is a permit needed.

So the planning happens across five tools that were never meant to do it. Comments get scrolled for a location tag. Three blog posts of different ages get cross-referenced. A WhatsApp group gets asked about road conditions. A rough Google Maps pin gets screenshotted. Vehicle suitability and permits get guessed at.

The problem statement documents nine failures across the platforms people currently use **(EVIDENCE, `01_problem_statement.md` §2)**. Four of them shaped this product more than the others.

**Content goes stale without saying so.** A 2019 blog post says the road is fine. It was, until the 2023 monsoon. Nothing tells the reader the information has aged.

**Creator credibility is aesthetic rather than evidenced.** You cannot tell whether the person recommending a place actually went, when, or whether their previous recommendations held up.

**Sensitive locations get overexposed.** Fragile ecosystems get geotagged repeatedly for engagement, and there is no mechanism for anyone to ask for protection. This one cuts against the product: the same feature that makes a place findable is what ruins it.

**Offline support is weak or absent**, which matters more here than in most categories. The moment you need the road conditions is the moment you have no signal to fetch them.

Mobile makes all four worse. The decisions happen at a trailhead on a phone with one bar, not at a desk. Small screen, bright sunlight, and often one hand because the other is holding a helmet.

---

## My role

Interaction designer, solo, 2026-07-25 to 2026-08-05. I owned the information architecture, the flows, the interaction decisions, the design system, the Figma component library and the 85-screen prototype, the lo-fi layout exploration, and the React Native implementation.

I used AI throughout and it is not incidental to how this was made. Rather than thread that through the narrative, it is logged task by task in `11-ai-log.md`, including what I kept, what I threw away, and the mistakes I caught in it.

---

## What the research said

The most important thing about this research is what it does not have, and the research document says so in its own header rather than making me discover it **(EVIDENCE, `02_ux_research.md`)**.

There was no live participant pool. No primary interviews, no survey, no observation sessions. What exists is two different things that must not be conflated:

**Secondary research from real public sources (EVIDENCE).** BCMTouring forums, r/IndiaTravel, r/motorcyclesindia, travel YouTube comment patterns, and WhatsApp group culture studies. These are real artefacts written by real travellers. They are where the "DM for location" pattern and the stale-blog-post problem are actually observable.

**A simulated participant panel (ASSUMPTION).** Composite profiles grounded in behaviour patterns from those communities. The document states plainly that none represents a real individual. In a real engagement this phase would have been 15 to 20 interviews and a survey of 100 to 200 travellers, and the instruments are written so that could still happen.

I have kept those halves apart here, because a case study that blends them is worth less than one that admits the gap.

### Four assumptions, and what breaks if each is wrong

The research names four assumptions and, usefully, what fails if each turns out to be false **(EVIDENCE, `02_ux_research.md` §3)**. This is the part I would defend hardest in a review, because it is the part that says what would invalidate the product rather than what would confirm it.

- Weekend explorers use Instagram to discover but find it insufficient. If wrong, RouteXplore solves a non-problem.
- Access status and safety are top-three information needs before a trip. If wrong, Trip Readiness is over-engineered, and it is the single most prominent component in the app.
- Travellers prepare for no-signal scenarios but do it ad-hoc. If wrong, offline-first is not a differentiator.
- Enough travellers will contribute structured route information if friction is low and attribution is preserved. If wrong, the platform collapses after the seeded content runs out.

Every one of these is unvalidated. The second one is the one I would test first, because Trip Readiness is the design decision with the most surface area, and it is built on the assumption that people want conditions before photographs.

---

## Constraints

- **No access to users.** The largest constraint, and the reason the confidence tags exist at all. It caps every claim in this document.
- **Twelve days**, 2026-07-25 to 2026-08-05, solo.
- **No backend.** The API contract is written in full, 18 sections including three integrity guarantees. Nothing implements it. The app runs on fixtures, which is also why no usability testing happened.
- **Phone only, portrait.** Not a platform limitation I hit, a scope decision I made and recorded in `24_responsive_layout.md`.
- **Android only in practice.** The build was installed and exercised on a physical Android phone. It has never run on iOS hardware, so every iOS-specific claim in this case is design intent rather than observation.
- **Three native integrations are modelled but not wired**: the download transport, the photo picker, and map rendering. Everything downstream of those in the flows is designed behaviour, not observed behaviour.

---

## Interaction decisions

### Navigation

Five tabs, each owning its own stack. The decision worth explaining is not the tab bar, it is that the destination screens are **duplicated into every tab stack** rather than shared **(EVIDENCE, `navigation/types.ts`)**.

A single shared destination stack is the tidier implementation. It is also wrong here. If you reach Katiki Waterfalls from Search and press back, you should land in Search, not in Home. A shared stack cannot do that without special-casing, and special-cased back behaviour is the thing that makes a back button untrustworthy. Duplicating the routes costs some repetition in the type definitions and buys correct back behaviour in all five tabs.

That decision had a consequence I did not appreciate until much later. It is also the reason a two-pane tablet layout was deferred rather than built: a tablet master-detail layout does not restyle screens, it changes what a screen *is*, and every one of those five stacks would need a second navigation model.

### Touch and gesture

**Comment actions are long-press only.** There is no persistent overflow icon on a comment row **(EVIDENCE, `22_conflict_resolution.md`)**. A feed of comments with a `•••` on every row turns a reading surface into a control panel. The cost is discoverability, and I accept it for comments specifically because the actions behind it are secondary: report, copy, delete your own. Nothing there is a task a first-time user needs to find.

The overflow menu on a *card* is different and is persistent, because deleting your own exploration is a task people will look for.

**Save is a state, not an action.** The heart fills and stays filled across sessions. It is the same act as adding the destination to Saved, and the icon is the only confirmation the user gets, so it has to be unambiguous rather than transient. This is enforced in code rather than left to convention: the save endpoint is specified as idempotent, so saving twice is saved rather than an error.

**Touch targets follow one rule: keep the pixels, extend the behaviour.** A 24pt icon stays 24pt and gains a 44pt touch target through hit slop **(EVIDENCE, `Frontend/docs/Screen Review Gate.md`)**. Growing the icon would have broken the visual rhythm of a header to solve a problem that padding solves.

### Forms

Contribution is a six-step wizard rather than one long form. The decisive evidence is that the design has per-step validation states as real screens: `8.21b`, `8.22a`, `8.25a` **(EVIDENCE)**. One long form cannot gate a bad submission until submit, which for a contribution that needs six photos and coordinates means discovering the problem after all the work is done.

Duplicate detection sits at **step 1**, not at submit, for the same reason. Catching "this waterfall already exists" after six steps means discarding six steps.

**Keyboard behaviour was the one form decision that came from the device rather than the design.** The add-social-link sheet is a bottom sheet with an input and a Save button. On the phone, the keyboard covered the Save button completely, with nothing to indicate that dismissing the keyboard would reveal it. An Android `Modal` does not honour the activity's `adjustResize`, so the app-level setting that fixes this everywhere else did nothing here. The sheet now lifts by the keyboard height, clamped so a tall sheet cannot be pushed off the top of the screen.

Before and after: `evidence/08-build-findings/01-defect-keyboard-covers-save-button.png` and `evidence/08-build-findings/02-fix-sheet-lifts-above-keyboard.png`.

### Feedback

**Errors are presented by severity of scope, not severity of tone.** A partial failure gets a banner above content that loaded. A total failure, where the screen's only resource failed, gets a full-screen state. The distinction matters because a banner alone above an empty page tells you something went wrong without telling you what to do.

**Retry is offered only when retrying can work.** The error taxonomy already knows this: `NETWORK`, `TIMEOUT` and `SERVER_ERROR` are retryable, a 404 is not. Offering "Try again" on a deleted destination implies the app knows something it does not.

**The server's message is never shown.** Error copy is chosen by machine-readable code, and the server's own sentence goes to logs. This one is worth stating because I found a screen violating it, with a comment explaining why the violation was justified. It was not: it looked correct only because the fixtures throw user-shaped sentences, and a real API would have leaked developer text to users.

**The 500 state uses an alert icon, not a warning icon.** This app spends its warning glyph and its restricted palette on physical safety, meaning a closed road or an unsafe descent. Borrowing them for a server fault teaches people to ignore the colour that means "this could hurt you".

### Permissions

Location is the only permission requested. A dedicated screen explains what it is for **before** the OS dialog fires **(EVIDENCE, screen `8.6`)**, because the OS dialog is one line and cannot make a case for itself.

**Denial is not a dead end.** The feed loads without distance estimates and nothing is blocked. Distance appears if the permission is granted later. Gating discovery on location would have made a nice-to-have into a wall, and the product's core content does not depend on knowing where you are.

---

## The design

85 screens in light mode, each with a dark twin. 49 component sets. 206 navigation edges across the light screens, and 514 prototype reactions across all 170 frames with every destination resolving **(EVIDENCE, extracted from the file itself)**.

[Figma file](https://www.figma.com/design/6eMBYA8fENZXUkOz2JHnaS/RouteXplore)

The file was generated by a plugin rather than drawn by hand, which is why those counts are exact rather than approximate. That approach paid for itself in a way I did not anticipate: because the design is code, the *app* can be checked against it mechanically. Eight automated gates run on every change, one of which asserts that every screen in the design exists in the implementation, and another that every prototype link resolves.

It also nearly cost me the whole thing. The plugin source went uncommitted for the length of the project, and on 2026-08-05 it disappeared from disk. For several hours the position was that the Figma output survived and the generator did not, which would have meant 85 screens that could be edited by hand and never regenerated. It was recovered the next day and is now committed.

I have left this in rather than quietly deleting it now that it ended well. The mistake was real and the recovery was luck: a file that produces the source of truth for an entire design system was refined for days and backed up never. Nothing in how I was working asked the question.

Four screens carry most of the product thinking:

**Destination Page (`8.14`).** Trip Readiness sits third in the scroll, above every piece of narrative content. Whether it is open, what the road is like, what the last person found and when, and who that person was. The photographs come first visually and second informationally, which is the inversion the whole product rests on.

**Route Detail (`8.15`).** Map first, then stats, then waypoints, with Save and Download pinned to the bottom. Map leads because a route is only ever reached *from* a destination page, where readiness has already answered "should I go". What is still unknown at that point is the shape of the road.

**The hidden-location state.** A destination can be fully discoverable while its exact coordinates are withheld, at the contributor's choice, made during submission rather than by a moderator afterwards. Trip Readiness reads "Hidden, coordinates protected by the contributor". This is enforced server-side in the contract, not hidden in the client, because a client-side hide still ships the coordinates to anyone who reads the response.

**The lo-fi layout exploration** covers eight core screens with three structurally different options each, 23 frames in total, with a written decision block per row. It exists because the hi-fi file shows what was chosen and nothing about what was rejected.

---

## Testing and what it changed

**No usability testing happened.** Not "we ran out of time": the backend does not exist, and testing a fixture-backed build would mostly measure the fixtures. Task success on data that always loads in 350ms and never fails is not a finding about this product.

What did happen is that I built the app for a physical phone, installed it, and walked the flows by hand. That is not user research and I am not presenting it as such. It is the developer checking their own work, and it found things a prototype review could not.

**Tapping a post did nothing.** The design file has the reaction: `push 8.14 Destination Page via [Feed Card]`. The implemented card had five press handlers for creator, save, overflow, comments and add-comment, and no handler for the card itself. The single most-used gesture in the app was not wired.

This one is worth dwelling on because of how it survived. The automated gate that validates prototype links reported 514 reactions, all destinations resolving, and passed. It proves each reaction's *target screen exists*. It never checks that the app implements the edge. A green check on a coverage report is not the same as a working product, and I had been reading it as if it were.

**Social link chips were inert.** The component was built with an `onPressLink` prop and no screen ever passed one. The chips have carried a link accessibility role the entire time while doing nothing.

**Sign out did not sign you out.** The confirmation dialog closed and nothing else happened. It was invisible for as long as a development-only toggle was the real way in and out of a session.

**A layout bug in 51 places.** The text primitive has a `fill` prop that sets `alignSelf: 'stretch'`. Stretch is always the cross axis, so in a column it fills width, which is correct and is the common case. In a row it stretches the text box vertically and top-aligns the glyphs. It looked fine wherever the row was no taller than its text, which is why it survived. It is now a build rule, so a new one fails the build.

**One regression I introduced and caught by looking.** Making the feed card's photo tappable required wrapping the carousel, and the wrapper did not stretch, so the image grew to fill the entire screen. Every one of the eight gates passed while that was on screen. Static checks cannot see geometry.

Captures: `evidence/08-build-findings/03-regression-feed-card-media-fills-screen.png` and `evidence/05-state-captures/01-destination-page-coordinates-protected.png`.

---

## Outcome

**What exists (EVIDENCE).** A complete design system and 85 screens in both modes. A React Native app implementing all of them, running on a physical Android phone. Eight verification gates, including 15 product rules that encode things a reviewer would otherwise have to remember: that no completeness score exists anywhere, that a location is stored as coordinates and never as a link, that comment actions are long-press only. Each of those rules exists because it was got wrong at least once.

**What does not exist.** The backend. The download transport, the photo picker and map rendering. Externalised strings. Any evidence that a real traveller finds this useful.

**What I expect, and why (ASSUMPTION).** If the Trip Readiness assumption holds, the measurable outcome should be time-to-decision on a destination page, because the design's entire bet is that access and conditions above the fold let someone decide without scrolling. If it does not hold, the component is over-engineered and the page should lead with the photographs like everything else does. I have no data either way, and the honest position is that the most prominent component in the product rests on the least tested assumption.

---

## Reflection

**What worked: making the design checkable.** Generating the Figma file meant the app could be verified against it automatically, and that caught real drift. It also made the counts in this case study exact rather than estimated, which is a small thing that matters when someone asks.

**What did not: trusting the gates too much.** Everything above about the untapped feed card, the inert social links, and the carousel filling the screen happened while eight automated checks reported green. The checks verify what they were written to verify and nothing else, and I had started reading a passing build as a working one. The most useful hour of the whole project was the one spent tapping through the app on a real phone.

**What I would do next.** Test the Trip Readiness assumption before building anything else. It is the most prominent component in the product and the least evidenced, and five people at a trailhead would tell me more than another week of implementation.
