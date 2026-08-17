# Home page copy

Slots marked `[NEEDS: …]` need a fact I do not have. They are collected in
`05-gaps.md`.

The **hero** carries no imagery, so its three lines do all the work there. Work
rows are image-led, with a device frame matched to each project's real platform.
See `01-system/05-components.md`.

## Hero

Resolved 2026-08-09. Draft A is the hero. Role is interaction designer.

```
Gaddangi Sai Prakash.

Interaction designer.

I design for the moment someone has to trust what a screen is telling
them. I take it all the way through: research, architecture, the design
system, and a build that runs.
```

Drafts B and C are kept below as a record of what was considered. Do not ship them.

### The framing rule

The hero states a practice rather than a record. Present tense, what I do.

Two earlier versions were wrong in opposite directions. The first led with absence
("no user has used either"), which undersold running software. The second replaced
it with volume ("144 screens, two design systems"), which is worse in a quieter
way. Screen count is an effort metric. A senior reader hears *did you need 144
screens?* when you were hoping they would hear *this person has judgment*.

Both versions failed because the hero was trying to be a résumé.

| Layer | Job |
|---|---|
| Hero | What I do and how I work. Present tense, no counts. |
| Work cards | The proof. Specific decisions, scope figures, `EVIDENCE` and `ASSUMPTION` grades. |
| Case studies | The full argument, limits included. |

A practice statement also solves two things for free. It does not age when a third
case lands, and it does not invite anyone to count how few projects there are.

The cost is that the work cards now carry all the evidence. If they are thin, the
hero reads as talk.

### Draft A, practice (chosen)

States a point of view and a working range in one breath, with nothing to count.
"A build that runs" is the load-bearing phrase, because most design portfolios stop
at Figma and a lead knows it. It also leaves card 1's sharpest line on card 1.

### Draft B, practice with a specimen (not used)

```
Gaddangi Sai Prakash.

Interaction designer.

I design for the moment someone has to trust what a screen is telling
them. That usually means an opinion with teeth: a conflict that blocks
the save rather than warning about it, carried through to code that runs.
```

Same statement, plus one concrete decision as proof the position is real. "Blocks
the save rather than warning about it" is the strongest nine words available. It is
an opinionated call most designers would not make, and it demonstrates the trust
thesis instead of explaining it.

The risk is that it spends a card's best material in the hero.

### Draft C, leanest (not used)

```
Gaddangi Sai Prakash.

Interaction designer.

I design for the moment someone has to trust what a screen is telling
them, and I take it through to code that runs.
```

Two clauses, nothing spare. Works if the work section backs it up immediately.

### Actions

```
See the work           →  #work
Read the long version  →  /about
```

Not "View my work" or "About me". Both come from the reference and both are generic.

### Hero marker

None. Cut deliberately.

The apparatus annotates claims that can be checked. A practice statement cannot be,
so a badge next to it would be decoration, and `01-principles.md` rules that out.

So the apparatus starts at the work section, next to the legend, where there is
something to grade. A visitor meets it while it is doing real work, which is a
better introduction anyway.

## Selected work

### Section eyebrow
`SELECTED WORK`

### Section intro
```
Two projects, both solo. Each one went from an audit through research,
architecture and a design system to a build that runs. Each case says
what it proved and what it didn't.
```

That last sentence carries the honesty at section level, in a confident register,
and it sets up the grades without apologising for them.

### Card 1, timetable generator

```
meta      INTERNAL TOOLS, INTERACTION DESIGN · 2026
heading   Nobody could tell a draft from the live one
summary   A department's scheduling tool let an admin edit with no conflict
          detection and showed status nowhere. I made status a fixed part of
          the shell and replaced the accept-or-adjust binary with a three-tier
          model where blocking conflicts cannot be saved at all.
figures   59 screens · 20-rule conflict model · 13 enforced in code
grades    EVIDENCE    runs against a live Postgres database
          ASSUMPTION  never tested with a real admin
```

Two grades in that order. `EVIDENCE` establishes this is working software before
`ASSUMPTION` qualifies it. Solid rule then dashed rule, settled then open.

If the heading reads too oblique on a card, the alternative is
`Redesigning a scheduling tool around state, safety, and setup`.

### Card 2, RouteXplore

```
meta      MOBILE, PRODUCT DESIGN · 2026
heading   Travel apps tell you a place is beautiful
summary   They do not tell you whether the road in is passable this week, who
          last checked, or what survives when the signal drops. I put access,
          safety and freshness above the photographs, dated every condition
          report, and refused any completeness score.
figures   85 screens · 49 component sets · 15 rules enforced by a checker
grades    EVIDENCE    running React Native build on a physical device
          ASSUMPTION  no user has used it; the backend does not exist
```

## Systems

### Section eyebrow
`SYSTEMS`

### Section intro
```
Both projects needed a system before they needed screens. These are
rendered live rather than screenshotted, so the components below are real
components, and the contrast figures are computed in your browser as you
read them.
```

The last clause is the section's argument. Keep it.

### Specimen 1
```
heading   The timetable system
body      Foundations, components, domain components and patterns, written
          before the screens were drawn.
link      Read how it was built  →  /work/timetable-generator-redesign#system
```

`[NEEDS: component and token counts for this system. RouteXplore's figures are in
its meta file, these are not.]`

### Specimen 2
```
heading   The RouteXplore system
body      49 component sets in light and dark. Colour, spacing, radius, motion
          and type are closed token unions, so an invalid name fails to compile.
          70 colour pairings verified at AA and AAA in both modes.
link      Read how it was built  →  /work/routexplore-mobile#system
```

## About, short

### Section eyebrow
`ABOUT`

```
[NEEDS: two or three sentences. Who you are, where you are, what you are
doing now. There is no template for this one. It has to be true.]
```

### Stat chips

Four, mono, in the reference's shape but factual:

```
Visakhapatnam, Andhra Pradesh
[NEEDS: one thing about background or training]
2 case studies, 144 screens
[NEEDS: one personal detail, or cut to three chips]
```

`144` is 59 + 85. Verify before use.

### Actions

Three, following the reference's arrangement:

```
More about me     →  /about
Download resume   →  /prakash-gaddangi-resume.pdf
Say hello         →  #contact
```

Three rather than one because they serve three different people: someone browsing,
someone screening, and someone ready to get in touch. Collapsing them into a single
link loses that.

`Download resume` states its size, per `04-microcopy.md`.

## Contact

### Section eyebrow
`SAY HELLO`, or `CONTACT` if the reference's warmth is not wanted.

```
EMAIL       gaddangisaiprakash123@gmail.com
ELSEWHERE   LinkedIn  https://www.linkedin.com/in/prakash-gaddangi
BASED IN    Visakhapatnam, Andhra Pradesh
```

### Footer
```
© 2026 Gaddangi Sai Prakash
[NEEDS: a closing line, or cut it. The reference uses "DESIGNED AND BUILT
IN LAS VEGAS", which only works because the place means something to him.]
```
