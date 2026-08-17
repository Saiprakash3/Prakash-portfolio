import type { Grade } from "@/lib/cases";

// The case study body. Twelve-section spine from Fable/01-system/08-case-study-page.md,
// problem first. Sections with written sources carry real copy; the rest render
// as pending slots naming their source file. Nothing here is invented: every
// factual line traces to a case file, and captions describe documented decisions.

export type Slide = {
  src: string;
  alt: string;
  lead: string;
  rest: string;
  rejected?: boolean;
};

export type CaseSection = {
  id: string;
  heading: string;
  body?: string[];
  pendingSource?: string;
  grade?: { grade: Grade; detail: string };
  carousel?: { label: string; slides: Slide[] };
};

export const caseSections: Record<string, CaseSection[]> = {
  "timetable-generator-redesign": [
    {
      id: "tool",
      heading: "One tool, five roles, one grid they all read",
      pendingSource: "03-cases/case-01/03-narrative.md",
    },
    {
      id: "confirmed",
      heading: "The audit found three things I could confirm myself",
      pendingSource: "03-cases/case-01/03-narrative.md and RESEARCH_SYNTHESIS.md",
    },
    {
      id: "wrong",
      heading: "Where I was wrong, on the record",
      body: [
        "The project brief locked the stack as React, Node and SQL, and said it was not to be revisited without critical reason. The backend that exists is FastAPI in Python, and no decision record explains the change. The case file carries it as an unexplained deviation rather than presenting it as the plan.",
        "The sample data has a naming collision: the lab coordinator and a faculty member share an initial and surname despite being different people from different pools. Copy templates in three documents name a faculty member who does not match the record in the file. They are templates rather than data, but a reader has no way to know that.",
      ],
      grade: {
        grade: "evidence",
        detail: "recorded in the project's own files, not reconstructed",
      },
    },
    {
      id: "decision",
      heading: "Every rejected layout is still on file",
      pendingSource: "03-cases/case-01/05-exploration.yaml",
      carousel: {
        label: "exploration",
        slides: [
          {
            src: "/work/timetable/01-setup-overview-alt-a-wizard.png",
            alt: "Wireframe of the setup overview as a forced step-by-step wizard.",
            lead: "Setup as a forced wizard.",
            rest: "Rejected. Setup shipped as a checklist with free navigation and visible completion.",
            rejected: true,
          },
          {
            src: "/work/timetable/05-timetable-draft-alt-a-day-at-a-time.png",
            alt: "Wireframe of the timetable draft reviewed one day at a time.",
            lead: "Reviewing the draft one day at a time.",
            rest: "Rejected. The draft ships as a full grid with conflicts flagged in place.",
            rejected: true,
          },
          {
            src: "/work/timetable/06-timetable-draft-alt-b-conflict-worklist.png",
            alt: "Wireframe of the draft as a conflict worklist beside a small grid.",
            lead: "Conflicts as a separate worklist.",
            rest: "Rejected. Conflicts stay in the grid, where the context that caused them is.",
            rejected: true,
          },
          {
            src: "/work/timetable/07-cell-edit-alt-a-modal-overlay.png",
            alt: "Wireframe of cell editing inside a modal that covers the grid.",
            lead: "Editing a cell in a modal.",
            rest: "Rejected. A modal hides the very grid the edit has to be checked against.",
            rejected: true,
          },
          {
            src: "/work/timetable/08-cell-edit-alt-b-inline-expansion.png",
            alt: "Wireframe of cell editing as an inline expansion inside the grid row.",
            lead: "Editing inline, inside the grid.",
            rest: "Rejected for a drawer beside the grid: the timetable stays visible while a cell changes.",
            rejected: true,
          },
        ],
      },
    },
    {
      id: "built",
      heading: "Status in the shell, severity in the save",
      pendingSource: "03-cases/case-01/06-interactions.md",
      carousel: {
        label: "screen",
        slides: [
          {
            src: "/work/timetable/09-admin-timetable-draft-post-generation.png",
            alt: "The draft timetable immediately after generation, with a summary of what was placed.",
            lead: "Generation ends in a draft, not a decision.",
            rest: "The post-generation summary says what was placed and what still conflicts, before anyone commits.",
          },
          {
            src: "/work/timetable/11-admin-cell-edit-drawer-open.png",
            alt: "The cell edit drawer open beside the timetable grid.",
            lead: "Editing happens beside the grid, not over it.",
            rest: "The drawer keeps the whole timetable visible while a single cell changes.",
          },
          {
            src: "/work/timetable/12-admin-cell-edit-time-slot-picker.png",
            alt: "The time slot picker inside the cell edit drawer, with conflict states on the options.",
            lead: "A blocking conflict cannot be saved.",
            rest: "Three severity tiers decide whether an edit saves, warns, or is refused outright.",
          },
          {
            src: "/work/timetable/13-admin-send-for-approval-modal.png",
            alt: "The send for approval modal summarising the draft before it goes to the HOD.",
            lead: "Approval is asked for in the open.",
            rest: "Send for approval is fully in-app. The email hand-off the research found was deliberately dropped.",
          },
          {
            src: "/work/timetable/17-admin-publish-confirmation.png",
            alt: "The publish confirmation dialog requiring the admin to type to confirm.",
            lead: "Publishing is typed, not clicked.",
            rest: "The one irreversible action in the tool is gated behind type-to-confirm.",
          },
          {
            src: "/work/timetable/19-hod-approvals-list.png",
            alt: "The HOD approvals list in its own 1024 shell.",
            lead: "The HOD reviews in a shell of their own.",
            rest: "Approvals live at 1024 in a separate shell, not squeezed into the admin's tools.",
          },
        ],
      },
    },
    {
      id: "hood",
      heading: "It runs against a live database",
      body: [
        "The frontend is React 19.2 on Vite 8, TypeScript 6 and Tailwind CSS 4, with React Router 7 and shadcn/ui. The backend is FastAPI with SQLAlchemy and Alembic on Neon Postgres.",
        "Automated tests cover the conflict detection and security units, the auth and setup flows as integrations, and the admin timetable workflow as a regression suite.",
      ],
      grade: { grade: "evidence", detail: "stack and tests recorded in 01-meta.json" },
    },
    {
      id: "states",
      heading: "Forty-odd states, written down before they were drawn",
      pendingSource: "03-cases/case-01/07-states.csv and 09-responsive.md",
    },
    {
      id: "a11y",
      heading: "Accessibility was a requirement, not a pass",
      pendingSource: "03-cases/case-01/08-accessibility.md",
    },
    {
      id: "checker",
      heading: "Thirteen of twenty conflict rules are enforced in code",
      body: [
        "The conflict taxonomy has twenty rules. Thirteen are enforced by the implementation: a rule either blocks a save, warns on one, or allows it, and the tiering is code rather than convention.",
      ],
      grade: { grade: "evidence", detail: "unit tests cover the conflict engine" },
    },
    {
      id: "notdone",
      heading: "No admin has touched it, and that is the honest limit",
      body: [
        "Design complete. Implementation working end to end against a live database. Not yet validated with users.",
        "Research for this project had no access to real faculty, students, admin, HOD or lab coordinators. Findings are tagged throughout as evidence, testimony, inference or assumption, and the audit findings confirmed directly are the only category A user evidence in the case.",
      ],
      grade: { grade: "assumption", detail: "never tested with a real admin" },
    },
    {
      id: "learned",
      heading: "What this project taught me",
      pendingSource: "03-cases/case-01/12-outcome.md",
    },
  ],

  "routexplore-mobile": [
    {
      id: "tool",
      heading: "Built for the trailhead, not the feed",
      pendingSource: "03-cases/case-02/03-narrative.md",
    },
    {
      id: "confirmed",
      heading: "What the research could and could not know",
      pendingSource: "03-cases/case-02/03-narrative.md",
    },
    {
      id: "wrong",
      heading: "Where I was wrong, on the record",
      body: [
        "The Figma plugin that generated all 85 screens went uncommitted for the length of the project and disappeared from disk on 2026-08-05. It was recovered and committed the following day. The case file records it because the near miss is the useful part: the tool generating 85 screens was refined for days and backed up never.",
        "The research found a hybrid approval flow with a real email step outside the app. The design later stopped accommodating it, and the finding stays in the record with a note marking the change, because a later design decision cannot make a past observation untrue.",
      ],
      grade: {
        grade: "evidence",
        detail: "both recorded in the project's own files",
      },
    },
    {
      id: "decision",
      heading: "Every rejected layout is still on file",
      pendingSource: "03-cases/case-02/05-exploration.yaml",
      carousel: {
        label: "exploration",
        slides: [
          {
            src: "/work/routexplore/02-home-feed-alt-map-first-with-card-tray.png",
            alt: "Wireframe of the home feed as a map with a card tray beneath it.",
            lead: "The feed as a map with a card tray.",
            rest: "Rejected. The home feed shipped as single-column cards.",
            rejected: true,
          },
          {
            src: "/work/routexplore/05-destination-page-alt-tabbed-sections.png",
            alt: "Wireframe of the destination page split into tabbed sections.",
            lead: "The destination page as tabs.",
            rest: "Rejected. It shipped as a hero with one continuous scroll.",
            rejected: true,
          },
          {
            src: "/work/routexplore/07-route-detail-alt-readiness-first.png",
            alt: "Wireframe of the route detail opening on readiness rather than the map.",
            lead: "Route detail opening on readiness.",
            rest: "Rejected for map-first. Readiness leads on the destination page instead, where the decision is made.",
            rejected: true,
          },
          {
            src: "/work/routexplore/09-create-step-1-alt-single-scrolling-form.png",
            alt: "Wireframe of the contribution flow as one long scrolling form.",
            lead: "Contribution as one long form.",
            rest: "Rejected. Creating a route shipped as a stepped wizard.",
            rejected: true,
          },
          {
            src: "/work/routexplore/14-saved-alt-collection-folders.png",
            alt: "Wireframe of saved items organised into collection folders.",
            lead: "Saves as collection folders.",
            rest: "Rejected. Saved shipped as a flat list with All and Downloaded.",
            rejected: true,
          },
        ],
      },
    },
    {
      id: "built",
      heading: "Access, safety and freshness above the photographs",
      pendingSource: "03-cases/case-02/06-interactions.md",
      carousel: {
        label: "screen",
        slides: [
          {
            src: "/work/routexplore/01-home-feed-light-emulator.png",
            alt: "The home feed in light mode: single-column destination cards.",
            lead: "A feed of places, not pictures.",
            rest: "Single-column cards carry conditions and attribution alongside the photograph.",
          },
          {
            src: "/work/routexplore/02-destination-page-light-emulator.png",
            alt: "A destination page in light mode with trip readiness above the photographs.",
            lead: "Readiness before beauty.",
            rest: "Access, safety and freshness open the page. The photographs come after.",
          },
          {
            src: "/work/routexplore/03-destination-page-dark-device.png",
            alt: "The same destination page in dark mode on a physical phone.",
            lead: "Every claim is dated and signed.",
            rest: "Conditions carry who verified them and how long ago, on a real device in dark mode.",
          },
          {
            src: "/work/routexplore/04-my-profile-merge-notice.png",
            alt: "The profile screen showing a merge notice for a duplicate contribution.",
            lead: "Duplicates are merged in the open.",
            rest: "A contributor sees when their report was merged, rather than watching it silently vanish.",
          },
          {
            src: "/work/routexplore/05-home-feed-light-device.png",
            alt: "The home feed in light mode running on a physical phone.",
            lead: "The build runs on a real phone.",
            rest: "Every screen shown here is the React Native build on a physical device, not a mockup.",
          },
        ],
      },
    },
    {
      id: "hood",
      heading: "The client is finished and has never made a request",
      body: [
        "The app is Expo SDK 57 and React Native 0.86, TypeScript in strict mode, React Navigation 7 and Reanimated 4. Colour, spacing, radius, motion and type are closed token unions, so an invalid name fails to compile.",
        "The backend is specified across eighteen sections of an API contract, including three integrity guarantees. It is not implemented. The client's API layer is complete and typed and has never made a request.",
      ],
      grade: { grade: "evidence", detail: "stack recorded in 01-meta.json" },
    },
    {
      id: "states",
      heading: "Portrait locked, fluid from 320 to 430",
      pendingSource: "03-cases/case-02/07-states.csv and 09-responsive.md",
    },
    {
      id: "a11y",
      heading: "Seventy colour pairings, verified in both modes",
      pendingSource: "03-cases/case-02/08-accessibility.md",
    },
    {
      id: "checker",
      heading: "Fifteen product rules are enforced by a checker, not a style guide",
      body: [
        "npm run verify runs eight gates and fails the build if any fails: typecheck, token usage, the product rules, motion values, screen coverage against the design, component coverage, prototype link validation, and the colour pairings at AA and AAA in both modes.",
        "The rules encode things a reviewer would otherwise have to remember: no completeness score exists anywhere, a location is stored as coordinates and never as a link, comment actions are long-press only. Each rule exists because it was got wrong at least once.",
      ],
      grade: { grade: "evidence", detail: "eight gates block the build on failure" },
    },
    {
      id: "notdone",
      heading: "No user has used it, and the backend does not exist",
      body: [
        "Design complete: 85 screens, 49 component sets, light and dark. Frontend complete and running on fixtures on a physical device. Backend specified in full but not built. Not tested with users.",
        "There was no usability testing, because testing a fixture-backed build would mostly measure the fixtures. Testimony appears nowhere in this case: no user was interviewed, so there is nobody whose statement could carry the tag. Its absence is the honest result rather than an oversight.",
      ],
      grade: {
        grade: "assumption",
        detail: "no user has used it; the backend does not exist",
      },
    },
    {
      id: "learned",
      heading: "What this project taught me",
      pendingSource: "03-cases/case-02/12-outcome.md",
    },
  ],
};
