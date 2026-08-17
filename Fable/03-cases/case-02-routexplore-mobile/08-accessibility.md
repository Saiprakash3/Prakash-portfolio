# Accessibility

Mobile only. Counts below are measured from the source rather than estimated.

**The most important thing in this document is at the top, not buried at the bottom: no screen reader has ever been run against this app.** Not TalkBack on the Android device it was built for, not VoiceOver on iOS, where it has never run at all. Everything described here is implemented and none of it is verified by use. A label that reads correctly in source can still land in the wrong order, say the wrong thing at the wrong moment, or be announced twice.

I am stating that first because an accessibility document that opens with 176 labels and closes with a quiet admission has the emphasis backwards.

---

## What is implemented

| Affordance | Files | Occurrences |
|---|---|---|
| `accessibilityLabel` | 81 | 176 |
| `accessibilityRole` | 78 | 134 |
| `hitSlop` | 19 | 28 |
| `accessibilityState` | 14 | 16 |
| `accessibilityElementsHidden` | 15 | 15 |
| `accessibilityLiveRegion` | 8 | 9 |
| `maxFontSizeMultiplier` | 2 | 5 |
| `accessibilityActions` | 1 | 2 |
| `accessibilityHint` | 1 | 1 |

Two of those rows are deliberately low.

**One hint, on purpose.** A hint is read after a delay and repeats on every focus, so a component that needs one is usually a component whose label is wrong. Fixing the label is the better move nearly every time.

**Two files set a font-scale cap**, because the cap is set once per type token rather than per component. Every `Txt` resolves `maxFontSizeMultiplier` from `fontScaleCap[type]` unless a specific instance overrides it.

---

## Touch targets

The rule is **keep the pixels, extend the behaviour**. A 24pt icon stays 24pt and gains a 44pt target through hit slop. Growing icons to meet the minimum would break the visual rhythm of a header to solve a problem that padding solves.

`layout.minTouchTarget` is 44 and is referenced rather than retyped, so the number cannot drift between components.

### Actual measurements

Taken from the running app with `uiautomator`, not from the design file.

| Element | Measured | Density | Result |
|---|---|---|---|
| Settings row | 136 px tall | 2.625 (emulator) | **52dp** |
| Screen inset | 42 px | 2.625 | **16dp** |
| Tab bar cell | 144 px wide | 2.0 (device) | **72dp** |

The settings row is 52dp rather than the 44dp floor, which is the design's own value and comfortably above the minimum. It is worth noting how that number was checked: the row originally shipped at `minHeight: 44`, the touch-target floor, when the design specifies 52. Measuring found the discrepancy that reading did not.

The tab bar measurement is the one that revealed the device runs at 360dp, not 390: five cells of 72dp across the full width.

---

## Screen reader labels

Every interactive element carries a label. The ones worth describing are where the label does something a generic one would not.

**Composite rows are one announcement, not several.** A comment row is marked `accessible` with a label combining handle and text, because "priya_i" followed by "Is the pool safe to swim in July?" is one sentence, not two list items.

**Labels say where a link goes, not what it is.** A social chip announces "Open natgeo on Instagram" rather than "Instagram, natgeo". The label changes based on whether the chip is actually pressable: in Edit Profile no press handler is passed, so it announces as a thing being edited rather than a way out of the app.

**Decorative content is hidden rather than described.** The icon in an empty state is wrapped in `accessibilityElementsHidden` because the title already says everything the icon does. Fifteen files do this.

**State is announced, not only shown.** A disabled button carries `accessibilityState` so it is announced as disabled rather than merely appearing dim.

### TalkBack and VoiceOver

Implemented identically through React Native's cross-platform accessibility props. Neither has been tested.

Two things I would expect to be wrong on first contact with a real screen reader, based on where the risk concentrates rather than on observation:

- **Focus order on the destination page**, which has eight content blocks in one scroll. Source order is correct, but source order and useful reading order are not the same thing when a Trip Readiness summary sits between a title and a route list.
- **The feed card**, which has five nested pressables inside a card that is itself partly pressable. That is the structure most likely to produce a confusing swipe order.

---

## Gesture alternatives

This is the part of the implementation I am most confident about, because it was designed rather than retrofitted.

**Long press has a published alternative.** Comment actions are long-press only, which is unreachable by a screen reader user and difficult for anyone with a motor impairment. The same actions are exposed as `accessibilityActions` on the comment row, so they appear in the rotor on iOS and the local context menu on Android without the gesture.

That is the only gesture in the product without a tap equivalent, and it is the only place custom actions were needed.

**Everything else has a tap path.** Sheets dismiss by drag and by a close control and by system back. The carousel pages by swipe and by nothing else, which is acceptable because paging past a photo is not a task, it is browsing.

---

## Motor accessibility

Targets are 44dp minimum, expanded by hit slop rather than by growing the visual element.

Destructive confirmations are centred dialogs rather than bottom sheets, so the most dangerous action in the product is deliberately **not** in the easiest place to hit with a thumb. That decision was made for accident-prevention and it helps tremor and precision impairments for the same reason.

There is no double-tap, no drag-and-drop, no pinch, and no timed interaction anywhere in the product. Nothing requires sustained pressure except the single long press, which has the alternative described above.

---

## Screen reader announcements

**Errors announce once, politely.** The full-screen error state is a live region with `accessibilityLiveRegion="polite"` and a single label combining title and body. Polite rather than assertive: the user is told when they finish what they are reading rather than being interrupted, and a failed page load is not urgent in the way an assertive announcement implies.

Nine live regions exist across eight files. They are used for state that changes without the user acting: errors, offline transitions, and write confirmations.

**Validation errors are announced, not only coloured.** Every field error renders as text below the field. Colour is never the only carrier of meaning.

---

## Focus order

Focus follows source order, which follows visual order, because the layout is built with flex rather than absolute positioning. No component reorders itself visually against its source position, so the two cannot diverge.

The exception is deliberate: a bottom sheet sets `accessibilityViewIsModal`, trapping focus inside it so a screen reader cannot wander into the screen behind an open sheet.

Untested, as above. Focus order is the single most likely thing to be wrong.

---

## Contrast

70 pairings checked across light and dark, all passing, enforced on every build.

```
70 pairings checked across Light and Dark · 70 pass · 0 fail
Exempt: Text/Disabled (WCAG 1.4.3), Brand/* (fixed by each platform)
```

The exemptions are worth stating because an exemption list is where contrast checks usually hide their failures. Disabled text is exempt under WCAG 1.4.3 itself, which excludes inactive components. Brand colours are fixed by each platform's own guidelines and are not ours to adjust.

Dark mode is a full theme rather than an inversion. Shadow colour changes with it, because the specified warm shadow is lighter than the dark canvas and would paint a glow rather than a shadow.

Contrast has been checked by calculation, and in dark mode on a real device, but never in the condition the product is actually used in. Bright direct sunlight at a trailhead is on the release checklist and remains unverified.

---

## Dynamic Type at 200%

Text scales and the layout is built to absorb it. Rows use `minHeight` rather than fixed heights, so a row grows with its content instead of clipping it. Text wraps rather than shrinking: there is no `adjustsFontSizeToFit` anywhere, because a smaller phone or a larger type setting should produce more lines, never smaller type.

Scaling is capped per type token rather than globally. A display heading at 200% on a 360dp screen would consume the viewport before the body text it introduces, so the cap is tighter for large tokens and looser for body text, which is what people actually raise the setting to read.

**Never tested at 200%.** It is in the release checklist and it has not happened. Of everything in this document, this is the item I would expect to break most visibly, because caps chosen by reasoning rather than by looking are caps chosen badly.

---

## Reduced motion

Honoured at the source. `useMotion` reads `AccessibilityInfo.isReduceMotionEnabled()` and subscribes to changes, so enabling the setting mid-session takes effect without restarting the app.

Reduced motion makes transitions **instant rather than merely faster**. A quick animation is still an animation to someone who gets motion sick from it, and halving a duration is a compromise that helps nobody.

Three looping animations exist in the product and all resolve through the same hook, so none of them can escape the setting.
