import { Reveal } from "@/components/motion/Reveal";
import type { Ramp, SystemData, TokenRow, TypeRow } from "@/lib/systems";
import { LiveContrast } from "./LiveContrast";

// Components for the two project design system pages. Spec:
// Fable/01-system/10-systems-pages.md. Light-mode values render on matted
// slate panels: the site's mode is not the work's modes, and no token is
// recoloured to suit this page.

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-badge uppercase tracking-[0.08em] text-ash">
      {children}
    </p>
  );
}

export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-h2 font-medium tracking-[-0.01em] text-bone">
      {children}
    </h2>
  );
}

export function SystemNav({ ids }: { ids: { id: string; label: string }[] }) {
  return (
    <nav aria-label="Sections" className="mt-s6 flex flex-wrap gap-x-s4 gap-y-s2">
      {ids.map((i) => (
        <a
          key={i.id}
          href={`#${i.id}`}
          className="font-mono text-meta uppercase tracking-[0.08em] text-ash transition-colors hover:text-[var(--signal)]"
        >
          {i.label}
        </a>
      ))}
    </nav>
  );
}

export function TokenRamp({ ramp }: { ramp: Ramp }) {
  return (
    <div className="rounded-[4px] border border-steel bg-slate p-s4">
      <h3 className="text-h3 font-semibold text-bone">{ramp.title}</h3>
      {ramp.note ? (
        <p className="text-body-sm text-ash mt-s2 max-w-[64ch]">{ramp.note}</p>
      ) : null}
      <div className="mt-s4 grid gap-s2">
        {ramp.swatches.map((s) => (
          <div
            key={s.name}
            className="grid grid-cols-[44px_112px_1fr] items-center gap-s3 sm:grid-cols-[44px_128px_150px_1fr]"
          >
            <span
              aria-hidden="true"
              className="h-7 w-11 rounded-[3px] border border-steel"
              style={{ background: s.css }}
            />
            <span className="font-mono text-meta text-bone">{s.name}</span>
            <span className="font-mono text-meta text-ash tabular hidden sm:block">
              {s.display}
            </span>
            <span className="font-mono text-meta text-ash col-span-3 sm:col-span-1">
              {s.role}
            </span>
          </div>
        ))}
      </div>
      {ramp.mode !== "dark" ? (
        <p className="font-mono text-meta text-ash mt-s4">
          Light-mode values shown matted. The site is dark only; the work is not,
          and no token is recoloured to suit this page.
        </p>
      ) : null}
    </div>
  );
}

export function TokenTable({
  title,
  rows,
}: {
  title: string;
  rows: TokenRow[];
}) {
  return (
    <div className="border-t border-steel pt-s4">
      <h3 className="text-h3 font-semibold text-bone">{title}</h3>
      <div className="mt-s3 overflow-x-auto">
        <table className="w-full font-mono text-meta tabular">
          <thead>
            <tr className="text-left text-ash uppercase tracking-[0.08em]">
              <th className="py-s2 pr-s3 font-medium">Token</th>
              <th className="py-s2 pr-s3 font-medium">Value</th>
              <th className="py-s2 font-medium">Use</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.token} className="border-t border-steel">
                <td className="py-s2 pr-s3 whitespace-nowrap text-bone">{r.token}</td>
                <td className="py-s2 pr-s3 whitespace-nowrap text-ash">{r.value}</td>
                <td className="py-s2 text-ash">{r.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Each type token rendered at its documented size, in its real family, with
// real strings from the project's own screens rather than lorem.
export function TypeSpecimen({
  rows,
  sample,
  fontVar,
}: {
  rows: TypeRow[];
  sample: (t: TypeRow) => string;
  fontVar: (t: TypeRow) => string;
}) {
  return (
    <div className="grid gap-0">
      {rows.map((t) => (
        <div
          key={t.token}
          className="grid gap-s2 border-t border-steel py-s4 md:grid-cols-[260px_1fr] md:items-baseline md:gap-x-s6"
        >
          <div className="font-mono text-meta text-ash">
            <span className="text-bone">{t.token}</span>
            <br />
            {t.family}
            {t.italic ? " italic" : ""} {t.weight} · {t.size}px / {t.lineHeight}
            <br />
            {t.use}
          </div>
          <p
            className="text-bone"
            style={{
              fontFamily: fontVar(t),
              fontWeight: t.weight,
              fontSize: `${t.size}px`,
              lineHeight: t.lineHeight,
              fontStyle: t.italic ? "italic" : "normal",
              fontVariantNumeric: t.tabular ? "tabular-nums" : undefined,
            }}
          >
            {sample(t)}
          </p>
        </div>
      ))}
    </div>
  );
}

// Base token, semantic alias, component: three boxes. The clearest
// systems-thinking signal on the page, thirty seconds to read.
export function ArchitectureDiagram({ arch }: { arch: SystemData["arch"] }) {
  const Box = ({
    label,
    sub,
    swatch,
  }: {
    label: string;
    sub: string;
    swatch?: string;
  }) => (
    <div className="flex min-w-0 flex-col gap-s1 rounded-[4px] border border-steel bg-slate px-s3 py-s2">
      <span className="flex items-center gap-s2 font-mono text-meta text-bone">
        {swatch ? (
          <span
            aria-hidden="true"
            className="h-3 w-3 rounded-[2px] border border-steel"
            style={{ background: swatch }}
          />
        ) : null}
        {label}
      </span>
      <span className="font-mono text-meta text-ash">{sub}</span>
    </div>
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-s3">
        <Box label={arch.base.name} sub="base token, named by position" swatch={arch.base.value} />
        <span aria-hidden="true" className="font-mono text-ash">→</span>
        <Box label={arch.alias} sub="semantic alias, named by role" />
        <span aria-hidden="true" className="font-mono text-ash">→</span>
        <Box label={arch.component} sub="consumes the alias, never the base" />
      </div>
      <p className="text-body-sm text-ash mt-s3 max-w-[64ch]">
        Shift the palette and the alias updates every component downstream.
        Skipping the semantic layer forces a rewrite of every component, which is
        why neither system allows it.
      </p>
    </div>
  );
}

export function ComponentGrid({
  groups,
}: {
  groups: SystemData["genericGroups"];
}) {
  return (
    <div className="grid gap-s4 sm:grid-cols-2 lg:grid-cols-4">
      {groups.map((g) => (
        <div key={g.group} className="border-t border-steel pt-s3">
          <p className="font-mono text-badge uppercase tracking-[0.08em] text-ash">
            {g.group}
          </p>
          <ul className="mt-s2 grid gap-s1">
            {g.items.map((i) => (
              <li key={i} className="text-body-sm text-bone">
                {i}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function DomainCards({ system }: { system: SystemData }) {
  return (
    <div>
      <div className="grid gap-s6 sm:grid-cols-2">
        {system.domainHero.map((d, i) => (
          <Reveal key={d.name} tier="text" delay={i * 0.05}>
            <div className="border-t-2 border-[var(--signal)] pt-s3">
              <h3 className="text-h3 font-semibold text-bone">{d.name}</h3>
              <p className="font-mono text-meta text-ash mt-s1">{d.what}</p>
              <p className="text-body-sm text-ash mt-s3">{d.decision}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-s6 flex flex-wrap gap-s2">
        {system.domainRest.map((n) => (
          <span
            key={n}
            className="rounded-[4px] border border-steel px-s2 py-[3px] font-mono text-meta text-ash"
          >
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

export { LiveContrast };
