// A slot still waiting on the author. Rendered visibly rather than filled with
// invented text. See Fable/02-content/05-gaps.md.
export function Pending({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-meta text-ash/60 border border-dashed border-steel px-s3 py-s2 rounded-[4px]">
      {children}
    </p>
  );
}
