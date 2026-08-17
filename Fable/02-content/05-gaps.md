# Gaps

Every fact the content layer needs that I do not have. I have not invented any of
these. Each one is a slot in the files rather than a guess, because a portfolio
built on saying what it does not know should not open with fabricated biography.

## Blocking a build

| # | Needed | Used by |
|---|---|---|
| ~~1~~ | ~~The hero line.~~ **Resolved 2026-08-09: Draft A.** Applied to the hero, site title and meta description. | done |
| ~~2~~ | ~~How your name displays.~~ **Resolved 2026-08-09.** Two forms: `Prakash.` as the nav wordmark, `Gaddangi Sai Prakash` for the hero introduction, footer and all page titles. Full table in `04-microcopy.md`. | done |

**Nothing blocks a build any more.** Everything below can be filled while it is in
progress. The site can be built with the About and Contact slots empty and wired
up last.

## Biography

| # | Needed | Used by |
|---|---|---|
| ~~3~~ | ~~Location.~~ **Resolved 2026-08-09:** Visakhapatnam, Andhra Pradesh. Public. Used in the contact block and the first about chip. | done |
| ~~4~~ | ~~Background.~~ **Resolved 2026-08-09 from the resume:** B.Tech Computer Science & Engineering, MVGR College of Engineering, Vizianagaram, Aug 2021 to May 2025. Google UX Design Professional Certificate (Coursera). | done |
| 5 | Opening 3 to 5 sentences for `/about` | `/about` section 1 |
| 6 | One personal detail for a stat chip, or drop to three chips | Home about section |
| 7 | Material for **Beyond the screen**, or cut it. See the RouteXplore riding thread in `03-about.md`. | `/about` section 4 |

## Contact

| # | Needed | Used by |
|---|---|---|
| ~~8~~ | ~~Which email address.~~ **Resolved 2026-08-09:** `gaddangisaiprakash123@gmail.com`. Confirmed for public use. | done |
| ~~9~~ | ~~LinkedIn URL.~~ **Resolved 2026-08-09:** `https://www.linkedin.com/in/prakash-gaddangi`. Link text renders as `LinkedIn`, never the raw URL. | done |
| ~~10~~ | ~~Other profiles.~~ **Resolved 2026-08-09 from the resume:** GitHub `github.com/Saiprakash3`. Confirm whether it goes on the site. | done |
| 11 | Resume filename and whether it carries a date. Suggested `/prakash-gaddangi-resume.pdf`. Also decide whether the phone number stays in the hosted PDF. | `/about` section 5 |

## Positioning

| # | Needed | Used by |
|---|---|---|
| 12 | What you want to happen next: a role, freelance, or nothing stated | `/about` closing, availability copy |
| ~~13~~ | ~~Whether to name the discipline.~~ **Resolved 2026-08-09: interaction designer.** Applied to all three hero drafts and the site title. | done |

Question 12 changes the tone of the whole site more than it looks. A portfolio
aimed at a first role reads differently from one aimed at freelance clients, and
the honesty position plays differently to each.

## Content facts

| # | Needed | Used by |
|---|---|---|
| ~~14~~ | ~~Timetable component and token counts.~~ **Resolved 2026-08-09** from `Design System/COMPONENTS.md`: 22 generic plus 13 domain, 35 total. RouteXplore: 25 generic plus 23 domain, 48 total. | done |
| 15 | Verify `144` total screens, 59 + 85 from both meta files | Home about chip |
| 16 | Which evidence artifacts become video loops | **Deferred.** No video anywhere for now. Revisit when loops are produced. |
| 17 | Alt text for every artifact that ships. Around 150 exist; far fewer will be used. | Case study media. Still required, since case studies keep their evidence images. |
| 20 | Which evidence images each case study actually ships | Case study build. Home needs none. |
| 21 | **Export both decks to PDF**, compress under 5 MB, set a real document title, place in `/public/decks/`. Sources are recorded in `00-brief/ia.md`. | `DeckLink` on both case pages |
| 22 | Slide count and final file size for each deck | The `PDF · N slides · N MB` sublabel |
| 23 | Confirm each deck says nothing the case page does not. See `01-system/06-accessibility.md`. | Whether the PDF stays a convenience format |

## To verify, not supply

Things I inferred and marked rather than asserted.

| # | Claim | Where |
|---|---|---|
| 18 | That the confidence tagging began as a way to stay honest during research without user access | `03-about.md` section 2 |
| 19 | That both design systems existed as code before screens were drawn | `03-about.md` section 4 |

Both read well and both are consistent with the source files, but I reasoned them
from the material rather than being told. If either is wrong, they are the kind of
detail that would be embarrassing to have invented, so they are flagged rather than
left in quietly.

## Deliberately not asked

Recorded so it is clear these were decisions, not oversights.

- **Testimonials.** Cut in `03-about.md`. Both projects are solo; there is nobody
  to quote and soliciting one would undercut the site's premise.
- **Impact metrics.** No user data exists behind either project. Scope figures are
  used instead throughout.
- **Availability banner.** Not written until question 12 is answered.

## Blocking the About page

| # | Needed | Used by |
|---|---|---|
| 24 | **The resume contradicts both case studies** on user interviews, on Firebase, and on real-time maps. One of the two documents has to change. Full detail at the end of `03-about.md`. | All of `/about`, and the resume download |
| 25 | Answers to the seven personality questions, for sections 1 and 4 | `/about` opening and Beyond the screen |

Gap 24 is the only thing on this list that would actively damage the portfolio if
left alone. Everything else is an empty slot; this one is a claim that disagrees
with another claim on the same site.
