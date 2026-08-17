# Evidence index

Every artefact in this case study, with its path and what it shows.

**Every file listed in a table below exists on disk.** Filenames that appear in a "to fill" instruction are the names to save future exports under, and are marked as such rather than claimed as present.

Capture context matters for reading the device images, so it is stated per item. Two devices were used:

- **Emulator**: Pixel-class AVD, 1080 x 2400 at 2.625 density, giving 411dp of width. Rendered in software after the hardware graphics path failed, so it says nothing about performance.
- **Device**: realme NARZO N61, Android 15, 720 x 1600 at 2.0 density, giving **360dp**. Every device capture is therefore 30pt narrower than the 390pt design canvas, and the layout held.

Two folders sit outside the standard six. Both are deliberate and are explained where they appear: `07-process-board`, which is the working board, and `08-build-findings`, which is what using the app on hardware turned up.

---

## 01 Wireframes

Seven of eight. The layouts that were carried into hi-fi, exported from the `Lo-Fi Wireframes` page of the design file.

| File | Screen | What won |
|---|---|---|
| `01-home-feed-single-column-cards-chosen.png` | 8.7 | Single column, because the caption is a serif trip account that only reads at full width |
| `02-search-results-bottom-sheet-filters-over-results-chosen.png` | 8.12 | Filters in a sheet, because the button reads "Show 12 results" and a live count needs visible results |
| `03-destination-page-hero-continuous-scroll-chosen.png` | 8.14 | One scroll, because tabs would put conditions and safety one tap away |
| `04-route-detail-map-first-chosen.png` | 8.15 | Map first, because readiness was already answered on the destination page |
| `05-create-step-1-stepped-wizard-chosen.png` | 8.21 | Six steps, because per-step validation can stop a bad submission early |
| `06-comment-thread-separate-screen-chosen.png` | 8.18 | Own screen, because replies nest and a sheet caps height |
| `07-my-profile-stats-header-segmented-control-chosen.png` | 8.32 | Segmented control, because Saved needs two levels of segmentation |

**Missing: the eighth.** `8.33 Saved / A — Flat list plus All and Downloaded ✓ chosen`, node `93:14896`.

It was lost during the export sort, and the cause is recorded rather than hidden: the frame label originally contained a slash (`All/Downloaded`), Figma reads a slash in a frame name as a folder separator, so that one frame nested a level deeper than the other 22 and a fixed-depth file glob missed it. The label has since been changed in the plugin source so a re-export produces a flat structure.

**To restore it:** re-run Phase 12 in Figma so the rename applies, select that frame, export PNG at 2x, and save here as `08-saved-flat-list-chosen.png`.

---

## 02 Explorations

Fifteen rejected alternates. This is the folder that shows the decision space rather than the outcome.

| File | Rejected because |
|---|---|
| `01-home-feed-alt-two-column-grid.png` | Caption runs two lines at 358pt and will not fit a 173pt tile |
| `02-home-feed-alt-map-first-with-card-tray.png` | Drops contributor attribution and chronology, which is where provenance lives |
| `03-search-results-alt-full-screen-filter-page.png` | Removes the results while you choose, so the live count describes nothing |
| `04-search-results-alt-inline-chip-filters.png` | Five filter groups become three chip rows, a third of the viewport |
| `05-destination-page-alt-tabbed-sections.png` | Puts conditions and safety one tap away, which the product claims is not optional |
| `06-destination-page-alt-sticky-summary-collapsible-blocks.png` | Collapses the freshness evidence that makes readiness trustworthy |
| `07-route-detail-alt-readiness-first.png` | Repeats what the destination page answered one screen earlier |
| `08-route-detail-alt-waypoint-timeline-spine.png` | Optimises for riding rather than choosing, and gives no way to compare routes |
| `09-create-step-1-alt-single-scrolling-form.png` | Cannot gate a bad submission until submit, after six photos are entered |
| `10-create-step-1-alt-progressive-bottom-sheets.png` | Keyboard takes 43% of the viewport, measured on the test device |
| `11-comment-thread-alt-inline-below-content.png` | An unbounded list on a page that already carries eight blocks never ends |
| `12-comment-thread-alt-bottom-sheet-over-content.png` | A sheet caps height exactly when a thread gets long enough to matter |
| `13-my-profile-alt-single-chronological-feed.png` | No home for Saved, and none at all for its Downloaded sub-level |
| `14-saved-alt-collection-folders.png` | Organising work before saving has paid off, front-loaded onto the cheapest action |
| `15-saved-alt-map-pinned-saves.png` | A map cannot represent a destination whose coordinates are withheld |

Every rejection has an objective reason recorded in `05-exploration.yaml`. Two examples of the standard applied: the two-column grid lost because the caption runs two lines at 358pt and will not fit a 173pt tile, and map-pinned saves lost because a map cannot represent a destination whose coordinates are deliberately withheld.

Profile has one alternate rather than two, deliberately. A third layout would have varied cosmetics rather than structure, and the exploration's own rule disqualifies options that reconcile by moving a component.

---

## 03 Final screens

Five captures of the running application.

| File | Shows | Capture |
|---|---|---|
| `01-home-feed-light-emulator.png` | Feed: filter chips, creator header, location line, carousel with page dots, access badge, caption, comment previews, inline input | Emulator, 411dp, light |
| `02-destination-page-light-emulator.png` | Katiki Waterfalls: hero carousel, Saved and Share, Trip Readiness with three status rows and a dated attribution line | Emulator, 411dp, light |
| `03-destination-page-dark-device.png` | The same page in dark mode on hardware. Status colours holding against deep tints. **Hero image for this case study** | Device, 360dp, dark |
| `04-my-profile-merge-notice.png` | Profile: stats, identity, social chips, segmented control, and the merge notice naming both the submitted title and its new home | Emulator, 411dp, light |
| `05-home-feed-light-device.png` | The feed on hardware at 360dp, 30pt narrower than the canvas | Device, 360dp, light |

---

## 04 Flow diagrams

| File | Shows |
|---|---|
| `01-flow-discovery-to-offline.svg` | First run to a route saved for offline use. 15 nodes, 14 edges, primary path solid and failure paths dashed, every node carrying its confidence tag |
| `02-flow-contribution.svg` | Contributing a destination. 16 nodes, 15 edges, six steps with their validation states, duplicate detection at step 1, both moderator outcomes |

Generated by script from the same node lists as `04-flow.yaml`, so the diagrams cannot drift from the document they illustrate. Geometry validated: 0 overlapping nodes, 0 outside the canvas.

---

## 05 State captures

Nine files. One captured from the running application, eight exported from the design file at 2x.

| File | Shows | Source |
|---|---|---|
| `01-destination-page-coordinates-protected.png` | The hidden-location state. "Hidden, coordinates protected by the contributor" on a destination that stays fully discoverable | Emulator, 411dp |
| `02-home-feed-empty-filtered.png` | Empty because a filter excluded everything. Names the cause, and the only action is Clear filters | Design, 8.10 |
| `03-search-no-results.png` | Empty because the query matched nothing. A different cause from `02`, so a different message and a different action | Design, 8.13 |
| `04-home-feed-offline.png` | The feed with cached content and an offline banner. Content stays readable rather than being replaced by an error | Design, 8.43 |
| `05-search-offline.png` | Search offline, where the honest answer is that results cannot be fetched | Design, 8.11a |
| `06-error-blocking.png` | The blocking error, used only when nothing useful can be shown | Design, 8.50 |
| `07-create-step-1-validation-errors.png` | Three invalid fields at once: a summary at the top, then per-field messages that each name the fix. Continue stays enabled rather than dead | Design, 8.21b |
| `08-saved-downloaded.png` | Saved items with download and sync state per item | Design, 8.34 |
| `09-destination-page-limited-route-info.png` | A destination whose route data is incomplete, showing what is known instead of hiding the page | Design, 8.14a |

The pairs are the point. `02` and `03` are both empty screens, but one is empty because of a filter and the other because of a query, so they say different things and offer different actions. `04` and `05` are both offline, but the feed has cached content to fall back on and search does not, so only one of them degrades gracefully.

`07` is the most useful single image. Three fields fail at once and each error names the correction rather than reporting failure, which is the standard `06-interactions.md` sets for validation.

Every state screen has a dark-mode twin in the design file, not exported here to keep the folder readable.

Ninety UI states are documented in `07-states.csv`. These nine are the ones a reviewer would want to see.

This folder previously held four build defects that were not product states. They now sit in `08-build-findings` under an accurate label.

---

## 06 Recordings

**Empty.**

No screen recordings were captured. `adb screenrecord` was available while the device was attached and was not used, which is an omission rather than a decision. The two interactions that would most benefit are the sheet lifting as the keyboard opens, and the feed-to-destination transition. Both are motion that a still image cannot show.

---

## 07 Process board

Thirteen files. The working board, exported section by section. Source: [FigJam · RouteXplore](https://www.figma.com/board/MHxyKN4I3GXu2Q0Tfd1dyK/RouteXplore), 131 stickies.

Outside the standard six folders on purpose. The board is not a wireframe, an exploration, a screen, a flow, a state or a recording, and filing it under any of those would put it where nobody looks for it.

| File | Section | What it holds |
|---|---|---|
| `00-board-overview.png` | Whole board | The three bands at once. Framing before any design, decisions while designing, reality after it was built |
| `01-problem-space.png` | 1 | Nine documented failures of the platforms people use today, each paired with what was designed against it |
| `02-research-and-the-line-through-it.png` | 2 | Real secondary sources on one side, the simulated participant panel on the other, with the line between them stated rather than blurred |
| `03-four-assumptions.png` | 3 | Four unvalidated assumptions, each with the bet and what breaks if it is wrong |
| `04-journey-map.png` | 4 | One weekend, six stages, the emotional curve, and the five moments that decide whether the trip happens |
| `05-information-architecture.png` | 5 | Five tabs, 85 screens, six principles, and the one navigation decision that cost the most later |
| `06-scope-line.png` | 6 | What ships in v1 and what waits, with the reason on every cut |
| `07-layout-exploration.png` | 7 | Eight screens, three layouts each, what won and what lost, with the measurement that decided it |
| `08-interaction-decisions.png` | 8 | Five interaction decisions, each stated with what it costs rather than only what it gains |
| `09-conflict-resolution.png` | 9 | Forty-seven places where my own documents contradicted each other, the disagreement and the resolution side by side |
| `10-decisions-that-changed.png` | 10 | Four decisions I got wrong first, each reading left to right as a trail with the superseded entries kept in grey |
| `11-what-building-it-found.png` | 11 | Ten defects, every one of them live in a build where all eight automated checks passed, and why the checks missed them |
| `12-still-open.png` | 12 | What is unvalidated, what was never looked at, known open defects, and what I would do next in order |

Sections 10 and 11 are the ones worth opening first, and they are the reason this folder exists.

Section 10 keeps superseded decisions in grey rather than deleting them, so each row reads as a trail. The tablet row shows two reversals in sequence. Every entry names what changed my mind, not only what changed.

Section 11 states that ten defects were found in builds where every automated check reported green, and then accounts for why. It is the same argument `08-build-findings` makes with images.

Exported at 2x, except the overview, which the export clamps to 4096px on its long edge.

---

## 08 Build findings

Four captures of defects found by using the app on a physical phone. Outside the standard six folders for the same reason as `07`: these are neither product states nor final screens.

| File | Shows | Capture |
|---|---|---|
| `01-defect-keyboard-covers-save-button.png` | The Add social link sheet with the URL typed and detection succeeded, and Save completely behind the keyboard with nothing indicating it is there | Device, 360dp |
| `02-fix-sheet-lifts-above-keyboard.png` | The same sheet after the fix. Save at y≈840 against a keyboard starting at y≈1030 | Device, 360dp |
| `03-regression-feed-card-media-fills-screen.png` | A regression introduced while making the feed photo tappable. The carousel fills the entire screen because its wrapper did not stretch. All eight verification gates passed on this build | Emulator, 411dp |
| `04-render-error-caught-on-device.png` | A render error caught during development, with the component stack | Device, 360dp |

`01` and `02` are a before and after pair and should be shown together. They are the clearest evidence in this case study that the interaction work was tested rather than assumed, because the fix was verified by tapping Save with the keyboard still open rather than dismissing it first.

`03` is the most useful single image here. Eight automated checks reported green while that was on screen, which is the standing argument for looking at a build rather than trusting it.

---

## Source documents referenced

Not evidence exports, but every claim in this case study traces to one of these.

| Area | Location |
|---|---|
| Problem framing | `Project files/01_problem_statement.md`, nine documented failures and four product goals |
| Research and its limits | `Project files/02_ux_research.md`, including the statement that the participant panel is simulated |
| Journey map | `Project files/08_user_journey_map.md`, six stages and the emotional curve |
| Information architecture | `Project files/09_information_architecture.md` |
| Flows | `Project files/10_flow_discovery.md` through `14_flow_moderation.md` |
| Responsive decision | `Project files/24_responsive_layout.md`, all three revisions recorded |
| Design system | `Design System/15_design_foundations.md` through `21_accessibility.md` |
| Conflict resolution | `Design System/22_conflict_resolution.md`, 47 resolved conflicts |
| API contract | `Backend/API Contract.md`, 18 sections |
| Implementation review | `Frontend/docs/Design Fidelity.md`, `Screen Review Gate.md`, and eleven screen review documents |
| Design file | [Figma · RouteXplore](https://www.figma.com/design/6eMBYA8fENZXUkOz2JHnaS/RouteXplore) |
| Process board | [FigJam · RouteXplore](https://www.figma.com/board/MHxyKN4I3GXu2Q0Tfd1dyK/RouteXplore) |

---

## Reproducible measurements

Every number in this case study can be regenerated. From `Frontend/`:

```bash
npm run verify
```

Eight gates: type checking, tokens, 15 product rules, motion, screen coverage, component coverage, prototype links, and 70 colour pairings.

```bash
node tools/figma-spec/graph.js
```

Prints the navigation graph, 206 edges across 85 screens.

Device measurements came from `uiautomator dump` while the app was running, converted from physical pixels by the device density.

---

## Index integrity

55 files across seven of eight folders. Every file named in a table resolves, and every evidence path cited anywhere else in this case study resolves. One folder remains empty, `06-recordings`, and says what belongs there and how to produce it. One wireframe is still missing and is documented above.
