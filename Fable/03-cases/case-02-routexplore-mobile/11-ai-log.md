# AI log

AI was used across the whole of this project, not at the edges of it. This document records where, what survived, what did not, and the mistakes on both sides.

I am writing it in detail because a portfolio that hides this is describing a way of working that no longer exists, and because the interesting material is in the failures rather than the output volume.

**Tool throughout:** Claude, via Claude Code, with direct access to the repository, the Android toolchain and a connected device.

---

## 1. Generating the Figma file

**Task.** Build the design system and all 85 screens in Figma, in light and dark, as a Figma plugin rather than by hand.

**Prompt summary.** Iterative. A build checklist covering tokens, text styles, effect styles, base components, domain components, screen components, placement, prototype flows and handoff notes, worked through phase by phase.

**Output kept.** The whole generator, around 336 KB of plugin source, structured as eleven phases with a menu entry per phase so any one could be re-run without touching the others.

**Output rejected.** Early attempts at generating screens directly without a component layer. Components had to exist and be instantiated, otherwise 85 screens become 85 unrelated drawings and changing a button means changing it 85 times.

**Verification.** A mock Figma API that runs the plugin in Node and extracts the resulting node tree to JSON. This meant the design could be inspected, diffed and asserted against without opening Figma.

**Final decision.** Generating rather than drawing was the right call and is the reason the counts in this case study are exact. It also produced the single worst outcome of the project, below.

**Mistake caught, too late, then survived by luck.** The plugin source was never committed to version control. On 2026-08-05 it disappeared from disk, and for several hours the position was that the Figma output survived and the generator did not. It reappeared the next day and is now committed.

This was not an AI error; it was mine, and the AI did not flag the risk either. Nothing in the working process asked whether the thing generating 85 screens was itself backed up. The recovery does not retire the lesson, and I have left the entry in rather than deleting it now that it ended well.

---

## 2. The design system in React Native

**Task.** Implement 49 component sets and 85 screens against the extracted spec.

**Output kept.** Effectively all of it, structured as closed token unions so that an invalid colour, spacing step, radius or duration fails to compile rather than rendering wrong.

**Output rejected.** A first pass that took colours as string props. Replaced with a union of 47 semantic token names, which moved a class of error from review time to compile time.

**Verification.** Type checking, plus a coverage gate asserting every screen in the design exists in the implementation.

**Final decision.** Kept. The compile-time constraint is the reason no colour drift exists anywhere in the app.

---

## 3. The verification gates

**Task.** Make the product's rules checkable rather than remembered.

**Output kept.** Eight gates, including 15 product rules. The rules encode things a reviewer would otherwise have to hold in their head: that no completeness score exists anywhere, that a location is stored as coordinates and never as a link, that comment actions are long-press only and expose a native alternative, that Save is a state rather than an action.

**Verification.** Each rule was negative-tested. A probe file reintroducing the violation was written, the rule was confirmed to fail, and the probe was deleted.

**Final decision.** The most valuable AI output in the project. Every one of the 15 rules exists because something was got wrong at least once, and the rule is what stops it recurring.

**Where it misled me.** The gates were too convincing. Section 8 covers that.

---

## 4. The `fill` prop, which the AI both caused and found

**Task.** Build a text primitive matching the design's `fillText` behaviour.

**Output kept, and it was wrong.** The prop sets `alignSelf: 'stretch'`. Stretch is always the cross axis, so in a column it fills width, which is correct and is the common case. In a row it stretches the text box vertically and top-aligns the glyphs.

The documentation the AI wrote around it made this worse. It said that inside any row with a growing child, text must use `fill`, which is the opposite of correct and reads like guidance.

**Mistake caught, then a second mistake in the catching.** The bug surfaced from a screenshot: a contributor name sitting visibly higher than the avatar beside it. The AI diagnosed the cross-axis cause correctly, fixed that instance, and reported that the defect was confined to one screen.

That report was wrong. It came from grepping for `chevron-forward`, the trailing element that happened to be on the reported screen, and generalising from it. The correct scan is every `Txt` with `fill` whose nearest enclosing `flexDirection` is a row. That found **53 sites**, not one.

**Verification.** A codemod migrated all of them, then rule 14 was added and negative-tested against both the bare and the dynamic prop forms.

**Final decision.** Fixed, ruled, and the misleading documentation rewritten. The lesson recorded here is that the AI stated a scope conclusion with more confidence than its evidence supported, and the correction only happened because the result was checked rather than accepted.

---

## 5. The carousel regression

**Task.** Make tapping a feed photo open the destination.

**Output kept, and it broke something else.** Wrapping the carousel in a press target worked. The wrapper did not stretch, so inside a column with `alignItems: 'flex-start'` the width became circular, and the aspect ratio turned that into a photograph filling the entire screen.

**Verification that failed.** All eight gates passed with that on screen. Type checking, 14 rules, screen coverage, contrast, all green.

**Verification that worked.** A screenshot from the device.

**Final decision.** Fixed by stretching the wrapper. Logged prominently because it is the cleanest available demonstration that automated checks cannot see geometry.

---

## 6. Finding what the design said and the code did not

**Task.** Investigate a report that tapping a post did nothing.

**Output kept.** The finding that `FeedCard` had five press handlers and none for the card itself, and that the design file contains the reaction `push 8.14 Destination Page via [Feed Card]`. The gap was between design and implementation, not a wiring error.

The same pass found sign out was a no-op, social link chips were inert, and `RouteDetailScreen` was rendering the server's developer message with a comment justifying it.

**Verification.** Each fix confirmed on the device rather than in code review: tapped a post and landed on the destination page, signed out and landed on the auth screen, added a social link and saw it appear on the profile.

**Final decision.** All kept. This was the most productive hour of the project.

---

## 7. Scope decisions where I overruled the AI

**Responsive layout.** The AI proposed a breakpoint at 768, then replaced it with a 600pt content cap that shipped. I decided there would be no tablet version at all. The cap was reverted and `supportsTablet` set to false. The AI's reasoning for the cap was sound about line length and wrong about scope: a cap is a tablet layout decided by default, and I did not want the code committed to a tablet design before one existed.

**Wireframe scope.** The AI proposed a narrow responsive wireframe set. I cut it further to tablet only, then removed it entirely when the tablet decision changed.

**Case study framing.** The AI was given a detective-themed brief for this portfolio. I instructed that the theme was for understanding the metaphors only and that none of its vocabulary should appear in the writing. It did not.

---

## 8. Where the AI's own tooling misled it

Worth its own entry, because it is a failure mode rather than a bug.

The prototype-link gate reports `514 reactions across 170 screens, all destinations resolve`. It passed on every build where tapping a post did nothing, because it proves that each reaction's **target screen exists** and never that the application implements the edge.

The AI wrote that gate, ran it, and read the green result as evidence of a working product. So did I. The gate is not wrong; the inference drawn from it was.

The same shape appeared in the fixtures. They threw plain errors with friendly sentences, so the entire error-handling layer looked correct while never having been exercised against the error taxonomy it was built for. The 404 and 403 states could not have appeared even if they had existed. Fixed by making the fixtures throw typed errors with real codes.

---

## 9. Writing this case study

**Task.** Produce the thirteen case study documents.

**Prompt summary.** A specification with per-file requirements, plus an instruction to remove AI writing patterns, plus the existing desktop case study as a voice reference.

**Output kept.** All thirteen documents, after validation.

**Output rejected.** A first summary at 129 words against a 120 limit, rewritten. Several evidence references written as bare filenames rather than full paths, corrected so every reference resolves.

**Verification.** Each file checked programmatically after writing: word counts, required sections present, YAML and JSON parsing, CSV column integrity, every referenced evidence path existing on disk, and a scan for em dashes and for AI vocabulary tells.

**Mistakes caught.** Two worth naming. A stray non-ASCII character from a bad string replacement, found by scanning rather than by reading. And a near-miss on evidence: a screenshot named `settings-fixed.png` is actually the My Profile screen, and would have been indexed under the wrong name if the images had been trusted by filename instead of opened and looked at.

**What the AI could not do.** It could not supply the project timeline, my role, or whether user testing had happened. It asked three times rather than inventing them, which is the correct behaviour and worth recording because the failure mode in the other direction produces a portfolio that collapses under one follow-up question.

---

## Summary

**What AI was good at.** Volume with consistency: 85 screens generated rather than drawn, 49 components implemented against a spec, and verification tooling that catches whole classes of error permanently. Also diagnosis, when pointed at a specific symptom.

**What it was bad at.** Knowing the limits of its own evidence. The scope claim in section 4 was stated confidently from a narrow grep. The regression in section 5 passed every check the AI itself had written. Both were caught by looking at the result rather than by reading the code.

**The division that worked.** AI proposes and implements, and every claim gets checked against something outside the AI: a screenshot, a device, a measurement, a negative test. Where I skipped that check, a defect shipped.
