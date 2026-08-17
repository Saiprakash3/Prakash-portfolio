import type { Grade } from "@/lib/cases";

type Surface = "dark" | "light";

// Solid means settled, dashed means open. The shape difference is the primary
// cue, not the colour, so the grade survives greyscale and forced-colours mode.
// On the light band the accent drops to signal-dim: full signal fails AA there.
// See Fable/01-system/07-light-surface-and-specimen.md.
const style: Record<Surface, Record<Grade, string>> = {
  dark: {
    evidence: "border-solid border-l-[var(--signal)] text-bone",
    testimony: "border-solid border-l-[var(--signal)] text-bone",
    inference: "border-solid border-l-[var(--signal-dim)] text-ash",
    assumption: "border-dashed border-l-[var(--steel)] text-ash",
  },
  light: {
    evidence: "border-solid border-l-[var(--signal-deep)] text-paper-ink",
    testimony: "border-solid border-l-[var(--signal-deep)] text-paper-ink",
    inference: "border-solid border-l-[var(--paper-ash)] text-paper-ash",
    assumption: "border-dashed border-l-[var(--paper-rule)] text-paper-ash",
  },
};

const detailColor: Record<Surface, string> = {
  dark: "text-ash",
  light: "text-paper-ash",
};

export function Marker({
  grade,
  surface = "dark",
  children,
}: {
  grade: Grade;
  surface?: Surface;
  children: React.ReactNode;
}) {
  return (
    <div className={`border-l-2 pl-s2 ${style[surface][grade]}`}>
      <div className="font-mono text-badge font-medium uppercase tracking-[0.08em]">
        {grade}
      </div>
      <div className={`font-mono text-meta tabular mt-[2px] ${detailColor[surface]}`}>
        {children}
      </div>
    </div>
  );
}

export function Legend({
  grades,
  surface = "dark",
}: {
  grades: Grade[];
  surface?: Surface;
}) {
  const meaning: Record<Grade, string> = {
    evidence: "Counted or verified. A number or an artifact exists behind this.",
    testimony: "Someone said it. Only where a person was actually asked.",
    inference: "Reasoned from evidence, with the reasoning stated.",
    assumption:
      "Nothing behind this. Recorded so it is not mistaken for a finding.",
  };

  const accent =
    surface === "light" ? "text-[var(--signal-deep)]" : "text-[var(--signal)]";
  const muted = surface === "light" ? "text-paper-ash" : "text-ash";

  return (
    <dl className="font-mono text-meta grid gap-s2 sm:grid-cols-[auto_1fr] sm:gap-x-s4">
      {grades.map((g) => (
        <div key={g} className="contents">
          <dt
            className={`uppercase tracking-[0.08em] font-medium ${
              g === "assumption" ? muted : accent
            }`}
          >
            {g}
          </dt>
          <dd className={`${muted} mb-s2 sm:mb-0`}>{meaning[g]}</dd>
        </div>
      ))}
    </dl>
  );
}
