// The two project design systems, read from their source documents. Values are
// transcribed from the markdown, not approximated: an inaccurate token on a
// page arguing for rigour would be the worst possible error.
//
// Sources:
//   D:\Automated Timetable generator\Design System\  (FOUNDATIONS.md et al)
//   D:\Routexplore - Claude\Design System\           (15..23_*.md)

export type Swatch = { name: string; css: string; display: string; role: string };
export type Ramp = { title: string; note?: string; mode: "light" | "dark" | "both"; swatches: Swatch[] };
export type TokenRow = { token: string; value: string; use: string };
export type TypeRow = {
  token: string;
  family: string;
  weight: number;
  size: number;
  lineHeight: number;
  use: string;
  serif?: boolean;
  italic?: boolean;
  tabular?: boolean;
};
export type DomainHero = { name: string; what: string; decision: string };
export type ContrastPair = { fg: string; bg: string; fgName: string; bgName: string; use: string; docRange?: string };

export type SystemData = {
  slug: string;
  name: string;
  project: string;
  caseSlug: string;
  intro: string;
  counts: { label: string; value: string }[];
  evidenceNote: { grade: "assumption" | "evidence"; text: string };
  ramps: Ramp[];
  space: TokenRow[];
  radius: TokenRow[];
  motion: TokenRow[];
  easing: TokenRow[];
  type: TypeRow[];
  arch: { base: { name: string; value: string }; alias: string; component: string };
  genericGroups: { group: string; items: string[] }[];
  domainHero: DomainHero[];
  domainRest: string[];
  patterns: string[];
  contrast: { note: string; pairs: ContrastPair[] };
};

export const systems: SystemData[] = [
  {
    slug: "routexplore",
    name: "The RouteXplore system",
    project: "RouteXplore",
    caseSlug: "routexplore-mobile",
    intro:
      "A mobile system for a trust-first travel app: 390x844 reference frame, light and dark from the first token, and the product thesis expressed as components. Colour, spacing, radius, motion and type are closed token unions in the implementation, so an invalid name fails to compile.",
    counts: [
      { label: "generic components", value: "25" },
      { label: "domain components", value: "23" },
      { label: "component sets in Figma", value: "49" },
      { label: "screens, each with a dark twin", value: "85" },
      { label: "colour pairings verified", value: "70" },
      { label: "documented patterns", value: "18" },
    ],
    evidenceNote: {
      grade: "assumption",
      text: "No user has used the product this system serves. The pairings and rules are machine-verified; the design judgments behind them are not user-validated.",
    },
    ramps: [
      {
        title: "Teal, the accent",
        note: "Fifteen steps across light and dark. The dark accent is not the light accent inverted; it is redrawn to hold contrast.",
        mode: "both",
        swatches: [
          { name: "Teal 2", css: "#F0FAF8", display: "#F0FAF8", role: "Accent tint bg (light)" },
          { name: "Teal 3", css: "#E2F5F1", display: "#E2F5F1", role: "Subtle accent surface (light)" },
          { name: "Teal 5", css: "#C7EAE3", display: "#C7EAE3", role: "Accent border (light)" },
          { name: "Teal 7", css: "#A3DBD1", display: "#A3DBD1", role: "Accent border hover (light)" },
          { name: "Teal 9", css: "#087A6D", display: "#087A6D", role: "Primary accent solid (light)" },
          { name: "Teal 10", css: "#066458", display: "#066458", role: "Accent hover (light)" },
          { name: "Teal 11", css: "#054F46", display: "#054F46", role: "Accent pressed (light)" },
          { name: "Teal 12", css: "#0A3A34", display: "#0A3A34", role: "Accent high emphasis (light)" },
          { name: "Teal D2", css: "#0C1F1C", display: "#0C1F1C", role: "Accent tint bg (dark)" },
          { name: "Teal D3", css: "#0C2B27", display: "#0C2B27", role: "Subtle accent surface (dark)" },
          { name: "Teal D5", css: "#0F3B35", display: "#0F3B35", role: "Accent border (dark)" },
          { name: "Teal D7", css: "#17544B", display: "#17544B", role: "Accent border hover (dark)" },
          { name: "Teal D9", css: "#14B8A0", display: "#14B8A0", role: "Primary accent solid (dark)" },
          { name: "Teal D10", css: "#23CCB3", display: "#23CCB3", role: "Accent hover (dark)" },
          { name: "Teal D11", css: "#3ED8BC", display: "#3ED8BC", role: "Accent text, active icons (dark)" },
        ],
      },
      {
        title: "Neutrals",
        note: "A twenty-step scale, ten per mode, from app canvas to primary text.",
        mode: "both",
        swatches: [
          { name: "N1", css: "#FBFDFC", display: "#FBFDFC", role: "App canvas (light)" },
          { name: "N2", css: "#F1F4F3", display: "#F1F4F3", role: "Card background (light)" },
          { name: "N3", css: "#EAEEED", display: "#EAEEED", role: "Input background (light)" },
          { name: "N4", css: "#DBE1DF", display: "#DBE1DF", role: "Border subtle (light)" },
          { name: "N5", css: "#CDD5D3", display: "#CDD5D3", role: "Border default (light)" },
          { name: "N6", css: "#B7C1BE", display: "#B7C1BE", role: "Border strong (light)" },
          { name: "N8", css: "#6B7772", display: "#6B7772", role: "Text muted (light)" },
          { name: "N9", css: "#57635F", display: "#57635F", role: "Text secondary (light)" },
          { name: "N10", css: "#101917", display: "#101917", role: "Text primary (light)" },
          { name: "D1", css: "#0D1211", display: "#0D1211", role: "App canvas (dark)" },
          { name: "D2", css: "#151B19", display: "#151B19", role: "Card background (dark)" },
          { name: "D3", css: "#1C2422", display: "#1C2422", role: "Surface raised, sheets (dark)" },
          { name: "D4", css: "#222B29", display: "#222B29", role: "Input background (dark)" },
          { name: "D5", css: "#2A3432", display: "#2A3432", role: "Border subtle (dark)" },
          { name: "D6", css: "#35403D", display: "#35403D", role: "Border default (dark)" },
          { name: "D7", css: "#465350", display: "#465350", role: "Border strong (dark)" },
          { name: "D8", css: "#8B9894", display: "#8B9894", role: "Text muted (dark)" },
          { name: "D9", css: "#B7C4C0", display: "#B7C4C0", role: "Text secondary (dark)" },
          { name: "D10", css: "#E8EFEC", display: "#E8EFEC", role: "Text primary (dark)" },
        ],
      },
    ],
    space: [
      { token: "--space-1", value: "4px", use: "Icon-to-text gap, tight grouping" },
      { token: "--space-2", value: "8px", use: "Compact stacked elements" },
      { token: "--space-3", value: "12px", use: "Related content grouping" },
      { token: "--space-4", value: "16px", use: "Default rhythm, screen edge inset" },
      { token: "--space-5", value: "20px", use: "Card interior padding" },
      { token: "--space-6", value: "24px", use: "Section spacing within page" },
      { token: "--space-7", value: "32px", use: "Major section separation" },
      { token: "--space-8", value: "40px", use: "Large gaps, hero padding" },
      { token: "--space-10", value: "64px", use: "Feature-page hero sections only" },
    ],
    radius: [
      { token: "--radius-none", value: "0", use: "Full-bleed images, edge-to-edge dividers" },
      { token: "--radius-sm", value: "4px", use: "Small badges, trip readiness rows" },
      { token: "--radius-md", value: "8px", use: "Buttons, input fields" },
      { token: "--radius-lg", value: "12px", use: "Cards, feed cards, list items" },
      { token: "--radius-xl", value: "16px", use: "Bottom sheets, modals" },
      { token: "--radius-full", value: "9999px", use: "Chips, avatars, toggle pills" },
    ],
    motion: [
      { token: "--motion-instant", value: "0ms", use: "State changes that should not draw attention" },
      { token: "--motion-fast", value: "120ms", use: "Micro-interactions, button press, toggle" },
      { token: "--motion-medium", value: "220ms", use: "Sheet open, page transition, modal" },
      { token: "--motion-slow", value: "320ms", use: "Deliberate reveals, hero load" },
    ],
    easing: [
      { token: "--ease-out", value: "cubic-bezier(0.16, 1, 0.3, 1)", use: "Entrances, reveals" },
      { token: "--ease-in-out", value: "cubic-bezier(0.65, 0, 0.35, 1)", use: "Expand and collapse" },
      { token: "--ease-in", value: "cubic-bezier(0.55, 0.05, 0.9, 0.5)", use: "Exits only" },
    ],
    type: [
      { token: "--type-display-lg", family: "Alegreya", weight: 700, size: 34, lineHeight: 1.1, use: "Destination hero names", serif: true },
      { token: "--type-display-md", family: "Alegreya", weight: 700, size: 26, lineHeight: 1.15, use: "Section display headings", serif: true },
      { token: "--type-display-sm", family: "Alegreya", weight: 500, size: 22, lineHeight: 1.2, use: "Card-level destination titles", serif: true },
      { token: "--type-caption", family: "Alegreya", weight: 400, size: 15, lineHeight: 1.55, use: "Feed card captions", serif: true },
      { token: "--type-story", family: "Alegreya", weight: 400, size: 16, lineHeight: 1.6, use: "Contributor long-form stories only", serif: true, italic: true },
      { token: "--type-heading-lg", family: "Plus Jakarta Sans", weight: 700, size: 20, lineHeight: 1.3, use: "Screen titles, Trip Readiness header" },
      { token: "--type-heading-md", family: "Plus Jakarta Sans", weight: 600, size: 17, lineHeight: 1.35, use: "Section titles within pages" },
      { token: "--type-body-lg", family: "Plus Jakarta Sans", weight: 400, size: 15, lineHeight: 1.55, use: "Body copy, trip readiness rows" },
      { token: "--type-label-sm", family: "Plus Jakarta Sans", weight: 600, size: 11, lineHeight: 1.35, use: "Badges, status chips, nav labels" },
      { token: "--type-data-lg", family: "Plus Jakarta Sans", weight: 700, size: 20, lineHeight: 1.3, use: "Distance, duration, elevation", tabular: true },
    ],
    arch: {
      base: { name: "--teal-9", value: "#087A6D" },
      alias: "--color-accent",
      component: "Trip Readiness row",
    },
    genericGroups: [
      { group: "Actions", items: ["Button", "Icon Button", "Overflow Menu"] },
      { group: "Content", items: ["Card", "Chip", "Badge", "Avatar", "Photo Carousel", "Filter Chips Row"] },
      { group: "Input", items: ["Input", "Text Area", "Comment Input", "Segmented Control", "Toggle", "Theme Selector"] },
      { group: "Overlay", items: ["Bottom Sheet", "Modal", "Toast", "Snackbar", "Loading Overlay"] },
      { group: "Navigation", items: ["Tab Bar", "Top Bar", "Status Bar"] },
      { group: "Feedback", items: ["Progress Bar", "Skeleton Loader", "Spinner", "Alert Banner", "Notification Badge", "Notification Item"] },
    ],
    domainHero: [
      {
        name: "Freshness Badge",
        what: "Shows how old a condition report is.",
        decision:
          "Information decays, so every claim carries its age. A route documented two years ago is still the best information about that road, and the badge says so instead of hiding it.",
      },
      {
        name: "Attribution Chip",
        what: "Names who filed a report.",
        decision:
          "Contributions outlive contributors. When somebody stops posting, their routes stay published, and the chip keeps the credit attached.",
      },
      {
        name: "Verification Badge",
        what: "Marks a claim somebody checked.",
        decision:
          "With Freshness and Attribution, this is the product thesis as three components: a claim, its age, and who stands behind it. The evidence grades on this portfolio are their direct descendant.",
      },
      {
        name: "Trip Readiness Summary",
        what: "Opens every destination with access, safety and conditions.",
        decision:
          "Readiness sits above the photographs, not below them. The app answers whether you can get in before it shows you why you would want to.",
      },
    ],
    domainRest: [
      "Feed Card", "Route Card", "Access Status Badge", "Safety Level Chip",
      "Vehicle Suitability Row", "Comment Component", "Conflict Pair",
      "Editor's Pick Badge", "Condition Update Item", "Contributor Story Card",
      "Safety Card", "Access Card", "Preparation Checklist", "Offline Package Card",
      "Emergency Safety Card", "Creator Accuracy Score", "Download State Indicator",
      "Caption Display", "Regional Banner",
    ],
    patterns: [
      "Empty state", "Loading state", "Error state", "Save action",
      "Download for offline", "Contribution submission", "Limited route information",
      "Condition update", "Post-trip prompt", "Comment (long-press)", "Overflow menu",
      "Delete exploration", "Notification", "Sync banner", "Offline detection",
      "Trip readiness expand", "Sensitive location", "Merge notification",
    ],
    contrast: {
      note:
        "A sample of the system's pairings, recomputed in your browser at render time. The full set is 70 pairings verified at AA and AAA in both modes by the project's own check:a11y gate, which fails the build otherwise.",
      pairs: [
        { fg: "#101917", bg: "#FBFDFC", fgName: "N10", bgName: "N1", use: "text primary on canvas (light)" },
        { fg: "#57635F", bg: "#FBFDFC", fgName: "N9", bgName: "N1", use: "text secondary on canvas (light)" },
        { fg: "#087A6D", bg: "#FBFDFC", fgName: "Teal 9", bgName: "N1", use: "accent on canvas (light)" },
        { fg: "#E8EFEC", bg: "#0D1211", fgName: "D10", bgName: "D1", use: "text primary on canvas (dark)" },
        { fg: "#B7C4C0", bg: "#0D1211", fgName: "D9", bgName: "D1", use: "text secondary on canvas (dark)" },
        { fg: "#3ED8BC", bg: "#0D1211", fgName: "Teal D11", bgName: "D1", use: "accent text on canvas (dark)" },
      ],
    },
  },

  {
    slug: "timetable",
    name: "The timetable system",
    project: "Automated timetable generator",
    caseSlug: "timetable-generator-redesign",
    intro:
      "A desktop system for a reading-heavy, table-dense internal tool with three shells: admin at 1440, HOD at 1024, and read-only views. Foundations, components, domain components and patterns were written before the screens were drawn, across 4,643 lines of documentation.",
    counts: [
      { label: "generic components", value: "22" },
      { label: "domain components", value: "13" },
      { label: "total components", value: "35" },
      { label: "screens in the prototype", value: "59" },
      { label: "conflict rules, 13 in code", value: "20" },
      { label: "documented patterns", value: "7" },
    ],
    evidenceNote: {
      grade: "assumption",
      text: "The system's own foundations open with their evidence status: every value is a design judgment, grounded in shadcn/ui conventions, Tailwind's scale defaults, and the domain constraints. None of these values have been user-validated.",
    },
    ramps: [
      {
        title: "Primary, seeded from #3454D1",
        note: "Documented as HSL triplets in the shadcn convention. Eleven steps; the 600 is the seed.",
        mode: "light",
        swatches: [
          { name: "primary-50", css: "hsl(240 40% 98%)", display: "240 40% 98%", role: "Tint background" },
          { name: "primary-100", css: "hsl(230 50% 95%)", display: "230 50% 95%", role: "Subtle surface" },
          { name: "primary-200", css: "hsl(228 51% 89%)", display: "228 51% 89%", role: "Border tint" },
          { name: "primary-300", css: "hsl(228 54% 81%)", display: "228 54% 81%", role: "Border" },
          { name: "primary-400", css: "hsl(227 56% 70%)", display: "227 56% 70%", role: "Hover border" },
          { name: "primary-500", css: "hsl(228 60% 60%)", display: "228 60% 60%", role: "Active elements" },
          { name: "primary-600", css: "hsl(228 63% 51%)", display: "228 63% 51%", role: "Primary solid, the seed" },
          { name: "primary-700", css: "hsl(228 58% 37%)", display: "228 58% 37%", role: "Pressed" },
          { name: "primary-800", css: "hsl(228 53% 25%)", display: "228 53% 25%", role: "High emphasis" },
          { name: "primary-900", css: "hsl(229 49% 15%)", display: "229 49% 15%", role: "Deep emphasis" },
        ],
      },
      {
        title: "Neutrals, seeded from #5B6472",
        mode: "light",
        swatches: [
          { name: "neutral-50", css: "hsl(180 9% 98%)", display: "180 9% 98%", role: "App background" },
          { name: "neutral-100", css: "hsl(210 7% 95%)", display: "210 7% 95%", role: "Card, accent alias" },
          { name: "neutral-200", css: "hsl(220 9% 87%)", display: "220 9% 87%", role: "Border" },
          { name: "neutral-300", css: "hsl(216 8% 76%)", display: "216 8% 76%", role: "Border strong" },
          { name: "neutral-400", css: "hsl(217 10% 64%)", display: "217 10% 64%", role: "Disabled text" },
          { name: "neutral-500", css: "hsl(215 10% 51%)", display: "215 10% 51%", role: "Muted text" },
          { name: "neutral-600", css: "hsl(217 11% 40%)", display: "217 11% 40%", role: "Secondary text, the seed" },
          { name: "neutral-700", css: "hsl(218 11% 30%)", display: "218 11% 30%", role: "Body text" },
          { name: "neutral-800", css: "hsl(216 10% 20%)", display: "216 10% 20%", role: "Headings" },
          { name: "neutral-900", css: "hsl(220 10% 12%)", display: "220 10% 12%", role: "Primary text" },
        ],
      },
      {
        title: "Status solids, verified",
        note: "The five solid fills the system permits, each documented with its white-text contrast range.",
        mode: "light",
        swatches: [
          { name: "danger-700", css: "#A72E2E", display: "#A72E2E", role: "Destructive actions, blocking conflicts" },
          { name: "success-700", css: "#247143", display: "#247143", role: "Published, resolved" },
          { name: "warning-700", css: "#8C431C", display: "#8C431C", role: "Soft conflicts, cautions" },
          { name: "info-600", css: "#2964A0", display: "#2964A0", role: "Informational states" },
          { name: "teal-600", css: "#41605F", display: "#41605F", role: "Domain accent, never a button" },
        ],
      },
    ],
    space: [
      { token: "--space-1", value: "4px", use: "Icon padding, chip content" },
      { token: "--space-2", value: "8px", use: "Small button padding, tight gaps" },
      { token: "--space-3", value: "12px", use: "Between related items in a group" },
      { token: "--space-4", value: "16px", use: "Standard component padding, form field gaps" },
      { token: "--space-5", value: "20px", use: "Card padding" },
      { token: "--space-6", value: "24px", use: "Between sections in a page" },
      { token: "--space-8", value: "32px", use: "Between major blocks" },
      { token: "--space-10", value: "40px", use: "Page-level breathing room" },
    ],
    radius: [
      { token: "--radius-none", value: "0", use: "Timetable cells, tables: crisp edges" },
      { token: "--radius-sm", value: "4px", use: "Small pills, badges" },
      { token: "--radius", value: "6px", use: "Default: buttons, inputs, cards" },
      { token: "--radius-lg", value: "8px", use: "Dialogs, drawers" },
      { token: "--radius-full", value: "9999px", use: "Status pills, avatars" },
    ],
    motion: [
      { token: "--duration-instant", value: "75ms", use: "Button press, hover on visible elements" },
      { token: "--duration-fast", value: "150ms", use: "Tooltip appear, checkbox toggle" },
      { token: "--duration-default", value: "200ms", use: "Most transitions: dropdown, panel, colour" },
      { token: "--duration-moderate", value: "300ms", use: "Drawer slide-in, modal appear" },
      { token: "--duration-slow", value: "500ms", use: "Rare: page transitions" },
    ],
    easing: [
      { token: "--ease-standard", value: "cubic-bezier(0.4, 0, 0.2, 1)", use: "Default, most transitions" },
      { token: "--ease-enter", value: "cubic-bezier(0, 0, 0.2, 1)", use: "Modal opens, drawer slides in" },
      { token: "--ease-exit", value: "cubic-bezier(0.4, 0, 1, 1)", use: "Modal closes, toast dismisses" },
    ],
    type: [
      { token: "H1", family: "DM Sans", weight: 600, size: 32, lineHeight: 1.2, use: "Page titles" },
      { token: "H2", family: "DM Sans", weight: 600, size: 24, lineHeight: 1.2, use: "Section headings" },
      { token: "H3", family: "DM Sans", weight: 500, size: 20, lineHeight: 1.4, use: "Card and panel titles" },
      { token: "Body", family: "Inter", weight: 400, size: 16, lineHeight: 1.5, use: "Running text" },
      { token: "Body Small", family: "Inter", weight: 400, size: 14, lineHeight: 1.5, use: "Table cells, compact copy" },
      { token: "Label", family: "DM Sans", weight: 500, size: 12, lineHeight: 1.4, use: "Form labels, badges" },
    ],
    arch: {
      base: { name: "--primary-600", value: "hsl(228 63% 51%)" },
      alias: "--primary",
      component: "Button",
    },
    genericGroups: [
      { group: "Actions", items: ["Button", "Icon Button"] },
      { group: "Inputs", items: ["Input", "Select", "Checkbox / Radio / Switch"] },
      { group: "Feedback", items: ["Toast / Alert", "Tooltip", "Progress Bar", "Skeleton Loader"] },
      { group: "Overlays", items: ["Dialog", "Drawer / Side Panel", "Confirmation Dialog"] },
      { group: "Containers", items: ["Card", "Empty State", "Error Screen"] },
      { group: "Navigation", items: ["Tab Group", "Breadcrumb"] },
      { group: "Data display", items: ["Table", "Badge / Pill", "Login Form"] },
      { group: "Shells", items: ["Admin Shell", "HOD Shell", "Read-Only Shell"] },
    ],
    domainHero: [
      {
        name: "Conflict Badge",
        what: "Marks a cell by conflict severity.",
        decision:
          "Three tiers decide whether an edit saves, warns, or is refused. A blocking conflict cannot be saved at all: the badge is the visible end of a rule the code enforces.",
      },
      {
        name: "Cell Edit Drawer",
        what: "Edits one cell beside the grid.",
        decision:
          "A modal was rejected because it hides the very grid an edit has to be checked against. The drawer keeps the whole timetable in view while one cell changes.",
      },
      {
        name: "Status Pill",
        what: "Shows draft, pending, approved or published.",
        decision:
          "The original tool gave nobody a way to tell whether what they saw was live. Status became a fixed part of the shell, visible wherever a timetable is.",
      },
      {
        name: "Setup Checklist Row",
        what: "One configuration step, with its completion state.",
        decision:
          "Setup was ten flat menu items with no sense of progress. A checklist with visible completion replaced a forced wizard, keeping order without taking control.",
      },
    ],
    domainRest: [
      "Setup Progress Summary", "Timestamp Caption", "Timetable Grid (read)",
      "Timetable Grid (edit)", "Timetable Cell (read)", "Timetable Cell (edit)",
      "Post-Generation Summary Panel", "Bulk Import Stepper", "View Controls",
      "Review Note",
    ],
    patterns: [
      "Destructive and irreversible confirmations", "Live validation feedback",
      "Bulk import error handling", "Read-only to editable transitions",
      "Empty and loading states", "Status transitions", "Login and credential errors",
    ],
    contrast: {
      note:
        "The system's own contrast verification, recomputed in your browser. The documented ranges come from FOUNDATIONS.md section 10.3; the computed value should land inside each.",
      pairs: [
        { fg: "#FFFFFF", bg: "#A72E2E", fgName: "white", bgName: "danger-700", use: "destructive buttons", docRange: "6.28 to 6.83" },
        { fg: "#FFFFFF", bg: "#247143", fgName: "white", bgName: "success-700", use: "published state", docRange: "5.65 to 5.97" },
        { fg: "#FFFFFF", bg: "#8C431C", fgName: "white", bgName: "warning-700", use: "soft conflict fills", docRange: "6.64 to 7.16" },
        { fg: "#FFFFFF", bg: "#2964A0", fgName: "white", bgName: "info-600", use: "informational fills", docRange: "5.66 to 6.13" },
        { fg: "#FFFFFF", bg: "#41605F", fgName: "white", bgName: "teal-600", use: "domain accent fills", docRange: "6.42 to 6.86" },
      ],
    },
  },
];

export function getSystem(slug: string): SystemData | undefined {
  return systems.find((s) => s.slug === slug);
}
