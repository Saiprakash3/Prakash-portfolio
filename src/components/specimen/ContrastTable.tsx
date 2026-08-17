"use client";

// The systems intro claims the contrast figures are computed in the browser as
// you read them. This makes that claim true: WCAG ratios calculated at render
// time from the same hex values the stylesheet uses, nothing pasted in.

const tokens = {
  night: "#0a0f16",
  bone: "#e6edf3",
  ash: "#8a9ba8",
  signal: "#2e9fff",
  "signal-dim": "#1b6fb8",
  "signal-deep": "#1866a8",
  paper: "#e6edf3",
  "paper-ink": "#0a0f16",
  "paper-ash": "#46586a",
} as const;

type TokenName = keyof typeof tokens;

function luminance(hex: string): number {
  const c = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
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

const pairs: { fg: TokenName; bg: TokenName; use: string; excluded?: boolean }[] = [
  { fg: "bone", bg: "night", use: "body text on the ground" },
  { fg: "ash", bg: "night", use: "secondary text on the ground" },
  { fg: "signal", bg: "night", use: "the accent on the ground" },
  { fg: "signal-dim", bg: "night", use: "inference on the ground" },
  { fg: "paper-ink", bg: "paper", use: "body text on the light band" },
  { fg: "paper-ash", bg: "paper", use: "secondary on the light band" },
  { fg: "signal-deep", bg: "paper", use: "the accent on the light band" },
  {
    fg: "signal-dim",
    bg: "paper",
    use: "the first pick for that accent",
    excluded: true,
  },
  {
    fg: "signal",
    bg: "paper",
    use: "brand blue on the light band",
    excluded: true,
  },
];

export function ContrastTable() {
  return (
    <div className="border border-steel rounded-[4px] p-s4">
      <h3 className="text-h3 font-semibold text-bone">
        The system this site runs on
      </h3>
      <p className="font-mono text-meta text-ash mt-s1">
        Ratios computed in your browser at render time.
      </p>

      <div className="mt-s4 overflow-x-auto">
        <table className="w-full font-mono text-meta tabular">
          <thead>
            <tr className="text-left text-ash uppercase tracking-[0.08em]">
              <th className="py-s2 pr-s3 font-medium">Pairing</th>
              <th className="py-s2 pr-s3 font-medium">Used for</th>
              <th className="py-s2 pr-s3 font-medium">Ratio</th>
              <th className="py-s2 font-medium">Verdict</th>
            </tr>
          </thead>
          <tbody>
            {pairs.map((p) => {
              const r = ratio(tokens[p.fg], tokens[p.bg]);
              return (
                <tr
                  key={`${p.fg}-${p.bg}`}
                  className={`border-t border-steel ${p.excluded ? "text-ash/70" : "text-bone"}`}
                >
                  <td className="py-s2 pr-s3 whitespace-nowrap">
                    <span
                      aria-hidden="true"
                      className="mr-s2 inline-flex h-[18px] w-[18px] items-center justify-center rounded-[3px] border border-steel align-middle text-[11px] leading-none"
                      style={{ background: tokens[p.bg], color: tokens[p.fg] }}
                    >
                      A
                    </span>
                    {p.fg} / {p.bg}
                  </td>
                  <td className="py-s2 pr-s3 text-ash">{p.use}</td>
                  <td className="py-s2 pr-s3">{r.toFixed(2)}:1</td>
                  <td className="py-s2">
                    {p.excluded ? "not used, and this is why" : verdict(r)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
