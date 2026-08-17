// Sourced from Fable/03-cases/*/01-meta.json, 02-summary.md, and
// Fable/02-content. Copy is verbatim: figures are scope, never impact, and the
// status and confidence lines are the case's own words, not a rewrite.

export type Grade = "evidence" | "testimony" | "inference" | "assumption";

export type CaseEntry = {
  slug: string;
  meta: string;
  heading: string;
  summary: string;
  figures: string[];
  grades: { grade: Grade; detail: string }[];
  image: { src: string; alt: string };
  frame: "desktop" | "phone";
  // Case page fields
  fullTitle: string;
  status: string;
  confidence: string;
  problem: string;
  move: string;
  result: string;
  pageTitle: string;
  pageDescription: string;
};

export const cases: CaseEntry[] = [
  {
    slug: "timetable-generator-redesign",
    meta: "Internal tools, interaction design · 2026",
    heading: "Nobody could tell a draft from the live one",
    summary:
      "A department's scheduling tool let an admin edit with no conflict detection and showed status nowhere. I made status a fixed part of the shell and replaced the accept-or-adjust binary with a three-tier model where blocking conflicts cannot be saved at all.",
    figures: ["59 screens", "20-rule conflict model", "13 enforced in code"],
    grades: [
      { grade: "evidence", detail: "runs against a live Postgres database" },
      { grade: "assumption", detail: "never tested with a real admin" },
    ],
    image: {
      src: "/work/timetable-hero.png",
      alt: "The admin timetable draft under review, with conflicting cells flagged in the grid and the draft status shown in the shell.",
    },
    frame: "desktop",
    fullTitle:
      "Automated timetable generator: redesigning an internal scheduling tool around state, safety, and setup",
    status:
      "Design complete. Implementation working end to end against a live database. Not yet validated with users.",
    confidence:
      "Research for this project had no access to real Faculty, Students, Admin, HOD or Lab Coordinators. Findings are tagged throughout as EVIDENCE, TESTIMONY, INFERENCE or ASSUMPTION. The audit findings Prakash confirmed directly are the only Category A user evidence in the case.",
    problem:
      "A department's timetable tool let an admin edit a schedule with no conflict detection, and showed no status anywhere, so nobody could tell a draft from the live one. Setup was ten flat menu items with no sense of progress.",
    move:
      "I framed three problems from the audit, then made status a fixed part of the shell, replaced the accept-or-adjust binary with a three-tier severity model where blocking conflicts cannot be saved at all, and turned setup into a checklist with visible completion.",
    result:
      "59 prototype screens, a 20-rule conflict taxonomy with 13 enforced in code, and a working implementation on a live database. Never tested with a real admin. That is the honest limit.",
    pageTitle:
      "A scheduling tool that never said what was live · Gaddangi Sai Prakash",
    pageDescription:
      "A scheduling tool where a blocking conflict cannot be saved at all. 59 screens, a 20-rule conflict model, 13 rules enforced in code.",
  },
  {
    slug: "routexplore-mobile",
    meta: "Mobile, product design · 2026",
    heading: "Travel apps tell you a place is beautiful",
    summary:
      "They do not tell you whether the road in is passable this week, who last checked, or what survives when the signal drops. I put access, safety and freshness above the photographs, dated every condition report, and refused any completeness score.",
    figures: ["85 screens", "49 component sets", "15 rules enforced by a checker"],
    grades: [
      { grade: "evidence", detail: "running React Native build on a physical device" },
      { grade: "assumption", detail: "no user has used it; the backend does not exist" },
    ],
    image: {
      src: "/work/routexplore-hero.png",
      alt: "A RouteXplore destination page in dark mode on a phone, leading with access and condition information above the photographs.",
    },
    frame: "phone",
    fullTitle:
      "RouteXplore: designing a destination discovery app around access, conditions, and what still works without signal",
    status:
      "Design complete: 85 screens, 49 component sets, light and dark. Frontend complete and running on fixtures on a physical device. Backend specified in full but not built. Not tested with users.",
    confidence:
      "No user has used this product. There was no usability testing, because the backend is not finished and testing a fixture-backed build would mostly measure the fixtures. Findings are tagged EVIDENCE, INFERENCE or ASSUMPTION throughout. TESTIMONY does not appear anywhere in this case: there is no separate product owner and no user was interviewed, so there is nobody whose statement could carry the tag. Its absence is the honest result rather than an oversight.",
    problem:
      "Travel apps tell you a place is beautiful. They do not tell you whether the road in is passable this week, who last checked, or what survives when the signal drops. Fragile places also get ruined by being found.",
    move:
      "I put access, safety and freshness above the photographs, dated every condition report and named who filed it, let contributors publish a place while withholding its coordinates, and refused any completeness score. Routes download before you leave.",
    result:
      "85 screens, 49 component sets, a working React Native build on a physical phone. Fifteen product rules are enforced by a checker, not a style guide. No user has used it. The backend does not exist yet.",
    pageTitle: "RouteXplore · Gaddangi Sai Prakash",
    pageDescription:
      "Access, conditions and offline survival above the photographs. 85 screens, 49 component sets, 15 product rules enforced by a checker, not a style guide.",
  },
];

export function nextCase(slug: string): CaseEntry {
  const i = cases.findIndex((c) => c.slug === slug);
  return cases[(i + 1) % cases.length];
}
