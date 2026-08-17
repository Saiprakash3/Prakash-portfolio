# Responsive behaviour

The design frame is 390 x 844. The supported range is 320 to 430. Above that there is no tablet version, by decision rather than by omission.

The word "responsive" is doing no work in this product, because there is no breakpoint anywhere in it. That is the finding, not an evasion, and the rest of this document is what makes it true.

---

## The content column at each width

Horizontal padding is 16pt at every width. It is a thumb-reach measure, not a proportion of the screen, so it does not scale.

| Device width | Content column | Difference from the canvas |
|---|---|---|
| 320 | 288pt | 20% narrower |
| 360 (test device) | 328pt | 8% narrower |
| 390 (canvas) | 358pt | reference |
| 430 | 398pt | 11% wider |

Nothing branches between those rows. The same components render at all four, taking their width from the parent.

**What this costs at 320:** the feed card photo is 288pt wide rather than 358, about 20% smaller, and the caption below it reflows to more lines. That is the correct trade. The photograph is not the information in this product; access, conditions and freshness are, and those are text that wraps.

---

## Why there are no breakpoints between 320 and 430

The three widths differ by 110pt, which is less than one grid column of practical difference. Every layout that would be chosen at 320 is the layout already chosen at 430: a single column of full-width cards.

A breakpoint between them would introduce two additional states to design, review and test in exchange for no structural change. The exploration in `05-exploration.yaml` records the two-column grid as a rejected option, and it was rejected on content rather than on width: at 173pt per tile the caption and comment previews do not fit, which changes what the feed is for.

---

## The evidence this actually works

This is the part I would not have been able to write two days ago.

The app has been built, installed and exercised on a realme NARZO N61. That device reports **360dp of width**: 720 physical pixels at 2.0 density, confirmed by measuring the tab bar as five cells of 144 pixels.

So every screen in this product has been running **30pt narrower than the canvas it was drawn on**, and the discrepancy was not noticed because nothing broke. Captures in `evidence/03-final-screens/` are all at 360dp.

That was an accident rather than a plan, and it is still the strongest evidence available that the fluid approach holds. It is not proof at 320 or at 430, and those two remain unverified.

---

## What made this possible, and what nearly broke it

The layout is flex-based throughout. 65 source files use `alignSelf: 'stretch'`; widths come from the parent rather than from a constant.

Two tokens existed that would have undone this: `layout.frameWidth` at 390 and `layout.contentWidth` at 358. Both were declared and **used by zero components**. Their only plausible future was somebody reaching for a constant and hardcoding the reference device, so both were deleted.

That deletion is now enforced. Rule 15 in `check-rules.js` fails the build on two things:

- any width at or above 288 with no `maxWidth` in the same style object, 288 being a 320pt device minus its two insets, so anything wider cannot fit the narrowest supported screen
- any reference to `frameWidth` or `contentWidth`

`maxWidth: '100%'` is the deliberate escape hatch. `ConfirmModal` genuinely wants 320pt where there is room and less where there is not, and declaring the shrink is the difference between a considered width and an assumed one.

---

## Tablet

**There is no tablet version.** `supportsTablet` is `false` in `app.json`.

With that flag off, iPadOS runs the app in iPhone compatibility mode at phone dimensions rather than stretching a phone layout across 768pt or more. That is a better outcome than any adaptation I could have shipped in the time available, and it costs no design work.

The decision took three attempts and the two rejected ones are recorded because the reasoning improved each time.

**First: a breakpoint at 768.** Implementing it showed the branch did no work. It left everything between 600 and 768 uncapped and therefore unreadable, in exchange for a conditional requiring two states to maintain.

**Second: a 600pt content cap, centred, with no breakpoint.** This shipped. The reasoning was line length: at 768pt a paragraph runs to roughly 120 characters, against a readable range of 45 to 75. At 600pt with 16pt padding the measure lands inside it.

**Third: neither.** The cap came out, because a cap *is* a tablet layout, decided by default rather than by design. Committing the code to a centred phone column would make a real tablet design harder to introduce later. An inherited layout is harder to displace than an absent one.

A tablet-native layout for this product would be master-detail: destinations on the left, the selected destination on the right. It is deferred, and the reason is structural rather than a matter of effort. The destination screens are duplicated into all five tab stacks so that a destination reached from Search pops back to Search. Two-pane does not restyle screens, it changes what a screen *is*, and every one of those stacks would need a second navigation model. That is a navigation rebuild, not a layout pass.

---

## Safe areas

Handled by the `Screen` primitive rather than per screen, so it cannot be forgotten on a new one.

| Region | Behaviour |
|---|---|
| Top | `Screen` applies `insets.top`. Screens with media running under the status bar pass `floatingStatusBar` and take responsibility themselves |
| Bottom | The tab bar applies its own. Screens with a sticky footer and no tab bar use a `BottomInset` spacer |
| Left and right | **Not applied.** Only relevant in landscape, which is locked off |

**The rule for new screens is never to hardcode a status bar or home indicator height.** The design canvas draws a 47pt status bar because that is one device's measurement. The real inset replaces it. This is stated in `Screen.tsx` itself, at the point where somebody would be tempted to type 47.

That rule earned itself early. Removing a development-only toolbar also removed a context override that existed solely to stop the toolbar and each screen both applying the top inset, which had been double-padding every screen in the app.

---

## Display cut-outs, Dynamic Island, status bar

The top inset covers all three. Nothing in the product is positioned absolutely in the status bar band, so a notch, a hole-punch and a Dynamic Island are the same problem with different measurements, and the measurement comes from the platform.

Status bar content colour is set per screen rather than globally, because full-bleed screens put a photograph behind the clock and the theme surface cannot decide the contrast there. `Screen` takes a `statusBar` prop for exactly this case.

**Dynamic Island has never been seen.** It is iOS-only and this app has never run on iOS hardware. The inset handling is correct in principle and unobserved in practice.

The test device has a hole-punch camera and a gesture navigation bar, both of which the insets handled without incident.

---

## Navigation bar

Android gesture navigation is the mode the app was tested in. The home indicator area is covered by the bottom inset, and sticky actions sit above it rather than under it.

Three-button navigation was not tested. It produces a taller bottom inset, which the same mechanism should absorb, but "should" is doing real work in that sentence.

---

## Landscape

**Not handled.** The app is portrait-locked in `app.json`.

This is a scope decision, not an oversight. Landscape would require left and right safe-area insets, which are currently not applied, and a different reading of every scroll view. It would also change what a feed card is: a full-width photo in landscape is a very different component from the same card in portrait.

Rotation would be worth revisiting for one specific case, the full-screen route map, where landscape genuinely suits the content. That is the only screen where I think the lock costs anything.

---

## Keyboard overlap

Two different mechanisms, because one of them does not work everywhere.

**On ordinary screens**, `softwareKeyboardLayoutMode` is set to resize in `app.json`, and the platform shrinks the window so content scrolls above the keyboard.

**On bottom sheets, that setting does nothing**, because an Android `Modal` window does not honour the activity's `adjustResize`. The add-social-link sheet was the case that exposed it: the keyboard covered the Save button completely, with nothing on screen to indicate that dismissing the keyboard would reveal it.

The sheet now lifts by the keyboard height, driven from React Native's `Keyboard` events. Three details matter:

- the lift is clamped to `screenHeight - sheetHeight - insets.top`, so a full-height sheet leaves part of itself behind the keyboard rather than running its header off the top
- it subtracts the bottom inset, because the sheet already pads by it and the keyboard covers that area
- it folds into the sheet's existing drag transform rather than adding a second one, so dragging a sheet while the keyboard is open still tracks the finger

Verified by tapping Save with the keyboard still open, which is the only test that proves it.

Before: `evidence/08-build-findings/01-defect-keyboard-covers-save-button.png`
After: `evidence/08-build-findings/02-fix-sheet-lifts-above-keyboard.png`

Form fields set `keyboardType` and `returnKeyType` per field, so an email field gets an email keyboard and the last field in a form submits rather than inserting a newline.

---

## Bottom sheet behaviour

Heights are fractions of screen height rather than the 254, 422 and 760 the canvas drew. Those three numbers are only correct on an 844pt device; the fractions reproduce them exactly there and hold everywhere else.

Sheets are anchored to the bottom at every width. There is no tablet form and no centred-dialog form, which follows from there being no tablet version.

---

## What remains unverified

Stated plainly, because the reasoning above is sound and reasoning is not testing.

- **320pt.** Never seen. The narrowest supported width and the most likely to reveal a cramped row.
- **430pt.** Never seen.
- **Tablet.** Never seen, and by decision does not need to be, though the iPhone compatibility mode claim is itself untested.
- **Dynamic Island and any iOS inset.** Never seen.
- **Three-button Android navigation.** Never seen.
- **200% text at any width.** Never seen, and this is the combination most likely to break, since a narrow screen and large type compound.

Rule 15 can prove that no component hardcodes a device width. It cannot prove the result looks right at any of them. This project has already produced one regression that passed all eight automated gates while filling the screen with a single photograph, which is the standing argument for looking rather than checking.
