"use client";

import type { SystemData } from "@/lib/systems";

// WCAG ratios computed at render time from the system's own documented values.
// Where the source documents a range, the computed number should land inside
// it, and showing both side by side is the demonstration.

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}

function parseColor(c: string): [number, number, number] {
  if (c.startsWith("#")) return hexToRgb(c);
  // hsl(H S% L%) from the timetable's shadcn-convention triplets
  const m = c.match(/hsl\((\d+)\s+(\d+)%\s+(\d+)%\)/);
  if (!m) return [0, 0, 0];
  const [h, s, l] = [+m[1] / 360, +m[2] / 100, +m[3] / 100];
  if (s === 0) return [l * 255, l * 255, l * 255];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const f = (t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
}

function luminance(c: string): number {
  const ch = parseColor(c).map((v) => {
    const x = v / 255;
    return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

function ratio(fg: string, bg: string): number {
  const [a, b] = [luminance(fg), luminance(bg)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

function verdict(r: number): string {
  if (r >= 7) return "AAA";
  if (r >= 4.5) return "AA";
  if (r >= 3) return "AA large only";
  return "fails";
}

export function LiveContrast({ contrast }: { contrast: SystemData["contrast"] }) {
  const hasDoc = contrast.pairs.some((p) => p.docRange);
  return (
    <div className="rounded-[4px] border border-steel p-s4">
      <p className="font-mono text-meta text-ash max-w-[72ch]">{contrast.note}</p>
      <div className="mt-s4 overflow-x-auto">
        <table className="w-full font-mono text-meta tabular">
          <thead>
            <tr className="text-left text-ash uppercase tracking-[0.08em]">
              <th className="py-s2 pr-s3 font-medium">Pairing</th>
              <th className="py-s2 pr-s3 font-medium">Used for</th>
              <th className="py-s2 pr-s3 font-medium">Computed now</th>
              {hasDoc ? (
                <th className="py-s2 pr-s3 font-medium">Documented</th>
              ) : null}
              <th className="py-s2 font-medium">Verdict</th>
            </tr>
          </thead>
          <tbody>
            {contrast.pairs.map((p) => {
              const r = ratio(p.fg, p.bg);
              return (
                <tr key={`${p.fgName}-${p.bgName}`} className="border-t border-steel text-bone">
                  <td className="py-s2 pr-s3 whitespace-nowrap">
                    <span
                      aria-hidden="true"
                      className="mr-s2 inline-flex h-[18px] w-[18px] items-center justify-center rounded-[3px] border border-steel align-middle text-[11px] leading-none"
                      style={{ background: p.bg, color: p.fg }}
                    >
                      A
                    </span>
                    {p.fgName} / {p.bgName}
                  </td>
                  <td className="py-s2 pr-s3 text-ash">{p.use}</td>
                  <td className="py-s2 pr-s3">{r.toFixed(2)}:1</td>
                  {hasDoc ? (
                    <td className="py-s2 pr-s3 text-ash">{p.docRange ?? ""}</td>
                  ) : null}
                  <td className="py-s2">{verdict(r)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
