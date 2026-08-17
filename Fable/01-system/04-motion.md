# Motion

Measured from `michaeltsirakis.com` and adapted. Values below were read out of the
running site rather than estimated. See the analysis for method.

## Library

**`motion` only.** No GSAP, no scroll library, no three.js.

The reference achieves everything described here with framer-motion alone and
native CSS `scroll-behavior: smooth`. The project has `gsap`, `@gsap/react`,
`three` and the React Three Fiber stack installed from scaffolding; **none of them
are required by this design**. Do not reach for them to solve a problem `motion`
already solves.

If a scene eventually justifies three.js, that is a new decision with its own
rationale, not a default.

**Confirmed by the author 2026-08-09, after the question was reopened.** GSAP and
three.js were both offered and both declined. Do not raise this again mid-build.
Every motion in this document is a blur reveal, a masked line reveal, or a hover
state, and `motion` does all three. A second animation library doing the same job
costs bundle size and gains nothing.

## Reveal tiers

One entrance pattern, three magnitudes. Blur runs at roughly one fifth of travel
distance at every tier, which is what makes it read as a single system.

| Tier | Applies to | From |
|---|---|---|
| Text | Body copy, list items | `opacity 0` · `blur(6px)` · `y 12px` · 450ms |
| Section | Headings, work rows, apparatus blocks | `opacity 0` · `blur(8px)` · `y 28px` · 800ms |
| Media | Work row frames, case study evidence, system specimens | `opacity 0` · `blur(12px)` · `y 70px` · `scale(0.97)` · 800ms |

The hero carries no media (`05-components.md`, *Media scope*), so it uses the
masked line reveal below and nothing else. Work rows and system specimens both use
the media tier.

Resist compensating for the empty hero with extra animation. A hero that moves too
much to fill space reads as generated, and the restraint is what will make it read
as designed.

All reveals fire **once** and never replay. `viewport={{ once: true }}`.

Scrolling back up must not re-trigger anything. On a page this long, replaying
reveals is what makes a site feel twitchy.

## Easing

| Curve | Use |
|---|---|
| `cubic-bezier(.22, 1, .36, 1)` | Every entrance. Fast departure, long settle. |
| `cubic-bezier(.4, 0, .1, 1)` | State changes and exits. Symmetric. |

Two curves. The reference uses three; the third is close enough to the first to be
noise.

## Durations

Two groups, nothing between them:

- **800ms** for anything entering the page
- **250 to 450ms** for anything responding to the user

Springs are for interaction only, at `stiffness: 520, damping: 25`. Stiff, barely
bouncy. Entrances use tweens; interactions use springs. Do not mix.

## The one orchestrated moment

**The apparatus arrives after its claim.**

When a block reveals, its margin marker fades in ~120ms behind the text it
annotates. The claim lands, then its provenance.

This is the only choreographed sequence in the system and it exists because it says
something true: provenance is a property of a claim, not a decoration beside it.
It happens once per block, it is nearly subliminal, and it is the reason not to
spend motion budget anywhere else.

## Hero load

Four elements, on mount, staggered:

| Element | From | Delay |
|---|---|---|
| Name | `translateY(110%)` inside an overflow-hidden mask | 0 |
| Role line | `translateY(110%)`, same mask | 80ms |
| Status line | `opacity 0` · `y 12px` | 220ms |
| Actions | `opacity 0` · `y 12px` | 320ms |

The masked line reveal, where type slides up from behind a clipping edge instead of
fading, is the reference's strongest single technique and it survives the swap to
this typeface. It depends on the type being set well; if the mask looks wrong, the
leading is wrong.

## Video

**Deferred. No loops exist yet, so none of this is currently in use.** Kept
documented so it slots in without a redesign when loops are produced.

Copied from the reference outright, because it is why a page with 31 videos stays
fast:

```
autoplay loop muted playsInline
preload="none"
```

Paused until scrolled into view. No poster images, because the media-tier reveal
covers the first-frame gap, so the blur-in doubles as a loading mask. Motion doing
two jobs.

Which evidence artifacts become loops is a content decision, tracked in
`00-brief/ia.md` open decisions.

## Reduced motion

**Required. The reference has none, and that is its clearest failure.**

`useReducedMotion` appears nowhere in its application code and
`prefers-reduced-motion` appears zero times across its 181 KB stylesheet, on a
page carrying 31 autoplaying videos and blur transitions throughout.

Under `prefers-reduced-motion: reduce`:

| Normally | Reduced |
|---|---|
| Blur + travel + scale reveal | Opacity only, 200ms, or no transition |
| Masked hero reveal | Static, already in position |
| Apparatus 120ms delay | No delay |
| Autoplaying video | Paused, with a visible play control |
| `scroll-behavior: smooth` | `auto` |

The video rule is the one that matters most and the one most often skipped.
An autoplaying loop with no way to stop it is the problem; add the control.

## Performance

`filter: blur()` on large media is GPU-expensive. The reference gets away with it
because `once: true` means each blur runs exactly one time, and it declares
`will-change` almost nowhere.

Do the same: do not add `will-change` prophylactically. If a specific reveal drops
frames on a mid-range Android, fix that one case rather than the system. The
RouteXplore test device is a realme NARZO N61, so that hardware is available.
