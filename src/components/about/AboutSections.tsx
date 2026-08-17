"use client";

import { Pending } from "@/components/site/Pending";
import { Reveal, MaskedLine } from "@/components/motion/Reveal";

// The about page components, mapped one to one against the reference in
// Fable/01-system/09-about-page.md. Components are built; copy stays pending
// with its gap number visible. Nothing here invents biography.

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-badge uppercase tracking-[0.08em] text-ash">
      {children}
    </p>
  );
}

// The reference's opening: three short declaratives stacked as one block, each
// a complete sentence ending in a full stop. Pure typography, no photograph.
// The three lines are gap 5. The structure renders; the copy is visibly absent.
export function StatementBlock() {
  const pendingLines = ["Line one · gap 5", "Line two · gap 5", "Line three · gap 5"];

  return (
    <header className="pt-s10">
      <Eyebrow>
        <MaskedLine delay={0}>Gaddangi Sai Prakash, Visakhapatnam, 2026</MaskedLine>
      </Eyebrow>

      <div className="mt-s6 grid gap-s3" role="presentation">
        {pendingLines.map((l, i) => (
          <MaskedLine key={l} delay={0.08 * (i + 1)}>
            <span className="flex h-[1.1em] max-w-[16ch] items-center rounded-[4px] border border-dashed border-steel px-s3 font-mono text-meta normal-case tracking-normal text-ash/60 [font-size:12px]">
              {l}
            </span>
          </MaskedLine>
        ))}
      </div>

      <div className="mt-s6 max-w-[52ch]">
        <Pending>
          Opening paragraph pending. Gap 5: who you are and what you are doing
          now, three to five sentences, first person.
        </Pending>
      </div>
    </header>
  );
}

// "How I work." on the reference: a 2x2 grid of short title plus paragraph.
// The drafted material carries two unverified inferences (gaps 18, 19), so all
// four cards hold pending slots until the author confirms them.
export function ApproachGrid() {
  const cards = [1, 2, 3, 4];
  return (
    <section className="border-t border-steel pt-s10">
      <Eyebrow>Approach</Eyebrow>
      <h2 className="font-display text-h2 font-medium tracking-[-0.01em] text-bone mt-s3">
        How I work.
      </h2>
      <div className="mt-s6 grid gap-s6 sm:grid-cols-2">
        {cards.map((n, i) => (
          <Reveal key={n} tier="text" delay={i * 0.05}>
            <div className="border-t border-steel pt-s4">
              <div className="h-[1.4em] w-[14ch] rounded-[3px] bg-slate" aria-hidden="true" />
              <div className="mt-s3">
                <Pending>
                  Card {n} pending. Drafted in 03-about.md, held until gaps 18
                  and 19 are confirmed.
                </Pending>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// "A working decade." adapted: there is no decade, but there is a real
// sequence, and four true entries read better than a padded timeline.
const timeline = [
  {
    range: "2021 – 2025",
    entry: "B.Tech, Computer Science & Engineering",
    detail: "MVGR College of Engineering, Vizianagaram",
  },
  {
    range: "2026",
    entry: "Google UX Design Professional Certificate",
    detail: "Coursera",
  },
  {
    range: "2026",
    entry: "Automated timetable generator",
    detail: "Interaction design through to a running build",
  },
  {
    range: "2026",
    entry: "RouteXplore",
    detail: "Product design through to a running build",
  },
];

export function Timeline() {
  return (
    <section className="border-t border-steel pt-s10">
      <Eyebrow>The record so far</Eyebrow>
      <h2 className="font-display text-h2 font-medium tracking-[-0.01em] text-bone mt-s3">
        A short sequence, honestly dated.
      </h2>
      <dl className="mt-s6 grid gap-0">
        {timeline.map((t, i) => (
          <Reveal key={t.entry} tier="text" delay={i * 0.05}>
            <div className="grid gap-s2 border-t border-steel py-s4 sm:grid-cols-[160px_1fr] sm:gap-x-s6">
              <dt className="font-mono text-meta uppercase tracking-[0.08em] text-ash tabular">
                {t.range}
              </dt>
              <dd>
                <p className="text-body text-bone">{t.entry}</p>
                <p className="font-mono text-meta text-ash mt-[2px]">{t.detail}</p>
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

// The reference's "Off the clock.", eyebrow BEYOND THE SCREEN. Built to take
// two to six items so the honest version does not look like a broken grid.
// All items are gap 7 and may not exist; with none, the section shows one
// pending slot and will be cut if no material arrives.
export function BeyondScreen({
  items = [],
}: {
  items?: { label: string; detail: string }[];
}) {
  return (
    <section className="border-t border-steel pt-s10">
      <Eyebrow>Beyond the screen</Eyebrow>
      <h2 className="font-display text-h2 font-medium tracking-[-0.01em] text-bone mt-s3">
        Off the clock.
      </h2>
      {items.length === 0 ? (
        <div className="mt-s6 max-w-[52ch]">
          <Pending>
            Section pending. Gap 7: two to six real items, each a label and a
            detail, or the section is cut. See the RouteXplore riding thread in
            03-about.md.
          </Pending>
        </div>
      ) : (
        <div
          className={`mt-s6 grid gap-s6 sm:grid-cols-2 ${
            items.length > 2 ? "lg:grid-cols-3" : ""
          }`}
        >
          {items.map((it, i) => (
            <Reveal key={it.label} tier="text" delay={i * 0.05}>
              <div>
                <p className="text-body text-bone">{it.label}</p>
                <p className="font-mono text-meta text-ash mt-[2px]">{it.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}

// Same shape as DeckLink. Blocked on gap 24: the resume contradicts the case
// studies, and this page does not link a file that disagrees with it.
export function ResumeDownload() {
  return (
    <section className="border-t border-steel pt-s10">
      <Eyebrow>Resume</Eyebrow>
      <div className="mt-s4 max-w-[52ch]">
        <Pending>
          Download blocked. Gap 24: the resume and the case studies disagree on
          user interviews and on the RouteXplore stack, and nothing ships here
          until they agree. The panel becomes a real download with format, page
          count and size once the corrected PDF exists.
        </Pending>
      </div>
    </section>
  );
}

// The reference's centred closing. Heading depends on gap 12.
export function ClosingCTA() {
  return (
    <section className="border-t border-steel py-s16 text-center">
      <div className="mx-auto max-w-[52ch]">
        <Pending>Closing heading pending. Gap 12: what you want to happen next.</Pending>
      </div>
      <div className="mt-s6 flex flex-wrap items-center justify-center gap-s4">
        <a
          href="mailto:gaddangisaiprakash123@gmail.com"
          className="font-mono text-meta uppercase tracking-[0.08em] text-[var(--signal)] border-b border-[var(--signal)] pb-[3px] transition-colors hover:text-bone hover:border-bone"
        >
          Say hello
        </a>
        <span className="font-mono text-meta uppercase tracking-[0.08em] text-ash/50">
          Download resume · gap 24
        </span>
      </div>
      <a
        href="/#work"
        className="mt-s6 inline-block font-mono text-meta uppercase tracking-[0.08em] text-ash transition-colors hover:text-bone"
      >
        ← Back to work
      </a>
    </section>
  );
}
