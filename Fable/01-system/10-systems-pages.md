# The systems pages

Build priority 3. Written 2026-08-09 for Fable.

**Correction to the current build.** The systems section on the home page currently
renders the *portfolio's own* contrast table. That is self-referential and proves
nothing about the author's work. It is replaced by the two project design systems.

**Correction to `00-brief/ia.md`.** That file says no `/systems/{slug}` routes in
v1, because "the system is already part of the case, and duplicating it would
create thin pages". The author has since asked for the whole design system to be
shown, and these pages will not be thin: there are 35 components in one system and
48 in the other, with full token scales behind both. The reasoning no longer holds
and the routes are added.

## Routes

```
/#systems                     home section: teaser, specimen, two entry cards
/systems/routexplore          full design system
/systems/timetable            full design system
```

The home section stays short. Two cards, the 3D specimen, and a link into each
system. A full token scale on the home page would swallow everything around it.

`/systems/{slug}` keeps the site nav, like `/about` and unlike case study pages.

## Source of truth

Not Figma. The Figma files are the output; these documents are the source, and they
carry the reasoning that a screenshot cannot.

| System | Path |
|---|---|
| Timetable | `D:\Automated Timetable generator\Design System\` |
| RouteXplore | `D:\Routexplore - Claude\Design System\` |

```
Timetable                        RouteXplore
FOUNDATIONS.md          603      15_design_foundations.md
DESIGN_PRINCIPLES.md    279      16_design_principles.md
INTERACTION_DECISIONS.md 616     17_interaction_decisions.md
COMPONENTS.md           725      18_components.md
DOMAIN_COMPONENTS.md    643      19_domain_components.md
PATTERNS.md             712      20_patterns.md
ACCESSIBILITY.md        368      21_accessibility.md
FIGMA_BUILD_CHECKLIST.md 697     22_conflict_resolution.md
                                 23_figma_build_checklist.md
4,643 lines                      nine documents
```

Read the real values out of these files. Do not approximate a swatch, and do not
retype a hex by hand: an inaccurate token on a page arguing for rigour is the worst
possible error.

## Page structure

Same spine for both, so a reader who has seen one can navigate the other.

| # | Section | Timetable | RouteXplore |
|---|---|---|---|
| 1 | What it is for | `DESIGN_PRINCIPLES.md` | `16_design_principles.md` |
| 2 | Token architecture | `FOUNDATIONS.md` §1 | `15_design_foundations.md` §9 |
| 3 | Colour | §10 | §2 |
| 4 | Typography | §11 | §3 |
| 5 | Space, radius, elevation, motion | §2 to §6 | §4 to §7 |
| 6 | Components | `COMPONENTS.md` | `18_components.md` |
| 7 | Domain components | `DOMAIN_COMPONENTS.md` | `19_domain_components.md` |
| 8 | Patterns | `PATTERNS.md` | `20_patterns.md` |
| 9 | Accessibility | `ACCESSIBILITY.md` | `21_accessibility.md` |
| 10 | What is unverified | evidence status headers | `01-meta.json` confidence note |

## The counts, verified

Read out of the source documents today. **This closes gap 14.**

| | Timetable | RouteXplore |
|---|---|---|
| Generic components | 22 | 25+ |
| Domain components | 13 | 23 |
| **Total** | **35** | **48** |
| Component sets in Figma | | 49 |
| Screens | 59 | 85, each with a dark twin |
| Colour pairings verified | | 70, at AA and AAA, both modes |

The 49 component sets in RouteXplore's Figma against 48 documented components is a
near match and worth a footnote rather than a fudge. Check which is right before
publishing both numbers on the same page.

## Section 7 is the one that matters

**Domain components are where the judgment shows.** Anyone can build a Button. A
senior designer skims the generic inventory and stops at the domain list, because
that is where a designer either understood the problem or did not.

Lead with these. Give them more room than the generic components, and pair each
with the decision behind it rather than just a specimen.

**Timetable, 13 domain components:**

```
Status Pill                    Timetable Cell, read + edit
Setup Progress Summary         Conflict Badge
Setup Checklist Row            Cell Edit Drawer
Timestamp Caption              Post-Generation Summary Panel
Timetable Grid, read + edit    Bulk Import Stepper
View Controls                  Review Note
```

`Conflict Badge` and `Cell Edit Drawer` carry the three-tier severity model where a
blocking conflict cannot be saved. That is the strongest thing in either system.

**RouteXplore, 23 domain components:**

```
Trip Readiness Summary         Access Card
Feed Card                      Preparation Checklist
Route Card                     Offline Package Card
Freshness Badge                Emergency Safety Card
Attribution Chip               Verification Badge
Access Status Badge            Creator Accuracy Score
Safety Level Chip              Download State Indicator
Vehicle Suitability Row        Caption Display
Comment Component              Regional Banner
Conflict Pair                  Editor's Pick Badge
Condition Update Item          Contributor Story Card
Safety Card
```

`Freshness Badge`, `Attribution Chip` and `Verification Badge` are the trust
apparatus: a claim, its age, and who filed it. They are the product's whole thesis
expressed as three components, and they are the direct ancestor of the evidence
grades this portfolio uses. Say so on the page.

## Rendering the tokens

Live, not screenshotted. The claim is already on the home page and the components
must earn it.

**Colour.** RouteXplore's ramps are two families: a teal accent at 15 steps across
light and dark, and a 20-step neutral. Render each step as a swatch showing its
name, hex, and role, in the ramp order the document uses. Real values, for example:

```
Teal 9   #087A6D   Primary accent solid (light)
Teal D9  #14B8A0   Primary accent solid (dark)
N10      #101917   Text primary (light)
D10      #E8EFEC   Text primary (dark)
```

**Contrast, computed at render.** Reuse the luminance and ratio functions already in
`src/components/specimen/ContrastTable.tsx`, pointed at project tokens instead of
portfolio tokens. RouteXplore verified 70 pairings at AA and AAA in both modes;
recomputing them in the browser turns that from a claim into a demonstration, and
it is the single most persuasive thing available on these pages.

**Light-mode swatches on a dark page.** Same rule as `Figure` in `05-components.md`:
mat them in a `slate` panel with a `steel` hairline and a caption naming the mode.
Do not recolour a token to suit this site. The site's mode is not the work's modes.

## Token architecture is section 2 for a reason

Both systems use base tokens plus semantic aliases, and the timetable file explains
why in its own words:

> Base tokens are the raw scale, named by position. Semantic aliases reference base
> tokens and give them a role. Components consume semantic aliases, not base tokens
> directly. Skipping the semantic layer forces a rewrite of every component.

Show that as a small diagram: a base token, the alias pointing at it, the component
consuming the alias. Two layers, three boxes. It takes thirty seconds to read and it
is the clearest systems-thinking signal on the page.

## Honesty carries over

The timetable `FOUNDATIONS.md` opens with its own evidence status:

> Category B: every value below is a design judgment, grounded in shadcn/ui
> conventions, Tailwind's scale defaults, and the domain constraints. **None of
> these values have been user-validated.**

Put that on the page, graded `ASSUMPTION`. A design system page that states its
values are unvalidated judgments is more credible than one that presents them as
findings, and it is consistent with everything else on this site.

## Components to build

| Component | Job |
|---|---|
| `SystemNav` | In-page section jump list. These pages are long. |
| `TokenRamp` | A colour scale: swatch, name, hex, role, per step |
| `TokenTable` | Space, radius, elevation, motion: token, value, Tailwind equivalent, use |
| `TypeSpecimen` | Each type token rendered at its real size with its metrics |
| `ComponentGrid` | Generic inventory, compact, grouped by category |
| `DomainCard` | One domain component: name, what it does, the decision behind it |
| `ArchitectureDiagram` | Base token to alias to component, three boxes |
| `LiveContrast` | The existing table, repointed at project tokens |

`DomainCard` is the one to spend time on. It is the reason a senior designer stays
on the page.

## Motion

From `04-motion.md`, unchanged. These pages are long and dense, so section-tier
reveals only, staggered 40ms across grid children. No media-tier reveals on
swatches: eighty swatches each travelling 70px is noise, not motion.
