# The light surface and the specimen

Two decisions made by the author on 2026-08-09, both reversing earlier
recommendations in this system. Recorded with their consequences so the build does
not discover them halfway.

## 1. The work section sits on a light ground

The image section gets a light background. Everything else stays Nightwing.

### Why this is not a second mode

Single mode means there is no light/dark toggle and no second palette to verify.
A light surface inside a one-mode site is still one mode. Nothing here reintroduces
`.dark`.

It also solves a real problem. Most of the evidence is light-mode UI, and a light
screenshot on a near-black ground glares. On a light ground it sits naturally, and
the matting specified in `05-components.md` becomes unnecessary for this section.

Thematically it reads as an examination surface: the place where evidence is put
under light. That is on-theme without being a costume.

### Tokens for the light band

```
--paper        #E6EDF3   the band's ground (the bone token, promoted to a surface)
--paper-sunk   #D6E0E8   raised/inset panels inside the band
--paper-rule   #B8C6D1   hairlines inside the band
--paper-ink    #0A0F16   primary text (the night token, inverted into text)
--paper-ash    #46586A   secondary text
--signal-deep  #1866A8   the band's accent. Exists because of the correction below.
```

### The trap: blue fails on light

**Corrected 2026-08-09 during the build.** An earlier version of this section
estimated the ratios and named `signal-dim` as the band's accent at an estimated
~5.2:1. The live contrast table computed the real values and both estimates were
wrong in the unsafe direction:

| Pairing | Computed | Verdict |
|---|---|---|
| `paper-ink` on `paper` | 16.26:1 | AAA |
| `paper-ash` on `paper` | 6.20:1 | AA |
| `signal` (#2E9FFF) on `paper` | 2.36:1 | Fails. Never used. |
| `signal-dim` (#1B6FB8) on `paper` | **4.43:1** | **Fails AA for normal text by 0.07.** Not used on the band. |
| `signal-deep` (#1866A8) on `paper` | 5.07:1 | AA with margin. The band's accent. |

**Inside the light band, the accent is `signal-deep`.** Links, focus rings, and
the `EVIDENCE` grade rule all use it. `signal-dim` stays on the dark ground only,
where its 3.67:1 passes as a non-text rule and its text role is carried by `ash`.

The near-miss is the lesson: 4.43 looks fine and fails. Computed values only.

### The apparatus on light

The grade system keeps its logic and swaps its values:

| Grade | Dark ground | Light band |
|---|---|---|
| `EVIDENCE` | solid `signal` | solid `signal-deep` |
| `TESTIMONY` | solid `signal` | solid `signal-deep` |
| `INFERENCE` | solid `signal-dim` | solid `paper-ash` |
| `ASSUMPTION` | dashed `steel`, `ash` text | dashed `paper-rule`, `paper-ash` text |

Solid still means settled, dashed still means open. The shape cue is unchanged,
which is what keeps the system readable in greyscale on both surfaces.

### The honest cost

This reintroduces part of the two-mode expense that single mode was chosen to
avoid: two surface contexts, two sets of pairings to verify, and every component
used in both needing a surface variant. That is a real price and it buys a section
where the evidence reads properly.

Keep the number of components that cross the boundary as small as possible.
`Marker` and `WorkRow` are the two that must. Nothing else should need a light
variant, and if a third appears, question whether the band is growing beyond the
work section.

### Boundaries

The band starts and ends with a hard edge, not a gradient. Full bleed horizontally.
Nav stays dark and sticky above it. Do not fade between grounds: a soft transition
reads as a rendering fault, a hard edge reads as a deliberate surface.

## 2. The specimen: a 3D object on the home page

An earlier version of `01-principles.md` banned this. That ban is lifted for one
element, deliberately placed, with the constraints below.

### What it is

A slowly rotating **wireframe of an interface, exploded in Z**. Layout layers
separated in depth, drawn as lines rather than solids, turning at a speed that
reads as ambient rather than animated.

It refers to design directly: this is what a screen looks like taken apart and
examined. It is on-theme because it is an exhibit under inspection, and it avoids
every banned motif.

### What it is not

The prohibitions in `01-principles.md` still hold. No magnifying glass, no
fingerprint, no chalk outline, no evidence bag, no red string, no floating question
marks, no rotating crime-scene props.

Also, from the AI-slop hazards in the same file: no particle field, no glowing
orb, no abstract blob, no shader noise, no starfield. A generic WebGL object in a
dark hero is the single most recognisable "AI-generated portfolio" tell in
existence, and shipping one would undo the argument the rest of the site makes.

If the object cannot be recognised as an interface, it is not the specimen and
should not ship.

### Where it goes

**The systems section**, not the hero.

The hero's emptiness is load-bearing and is argued for in three separate documents.
It is also the highest-cost surface on the page: anything there blocks first paint
and is the first thing a recruiter sees on a bad connection.

The systems section is the right home. It is currently a placeholder, it is the
section about how things are built, and an exhibit belongs in the room where the
exhibits are. It also sits below the fold, so it costs nothing until scrolled to.

If the author wants it in the hero instead, that overrides this, and the
performance constraints below become stricter rather than optional.

### Library

**React Three Fiber**, already installed with `three`, `drei` and
`postprocessing`. No new dependency.

Spline and Rive were both offered. Both need a scene authored in their own editor
first, and both add a hosted runtime. R3F is already in `package.json`, gives full
control over the wireframe, and keeps the object in the same codebase as everything
else. Revisit only if hand-building the geometry proves harder than authoring it.

Note that `04-motion.md` says `motion` is the only animation library. That still
holds for **page motion**: reveals, hovers, the masked line. The specimen is a
rendered object rather than page animation, and R3F drives its own loop. Do not use
R3F for anything else on the site.

### Constraints

| Rule | Why |
|---|---|
| `next/dynamic` with `ssr: false`, inside a Client Component | three.js touches `window` at import. The existing `SceneCanvas.tsx` is the reference pattern. |
| Lazy: do not mount until the section is near the viewport | It must not cost anything on first paint |
| `frameloop="demand"` or pause when off-screen | A canvas rendering continuously off-screen drains battery for nothing |
| Under `prefers-reduced-motion: reduce`, the rotation stops | It holds a static angle. Do not simply hide it. |
| Mobile below 768px falls back to a static render | A WebGL scene on a mid-range Android is the wrong trade. The RouteXplore test device is a realme NARZO N61. |
| Lines in `signal`, ground stays `night` | It sits on the dark surface, not the light band |
| No postprocessing, no bloom, no glow | Glow on blue against near-black is the generic-tech-landing-page look `01-principles.md` warns about |

### The test before it ships

Turn it off and look at the page. If the section is worse without it, it earned its
place. If the page is merely quieter, it was decoration and the rest of this system
says to cut it.
