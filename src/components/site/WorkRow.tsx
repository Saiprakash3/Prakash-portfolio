"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Marker } from "@/components/apparatus/Marker";
import type { CaseEntry } from "@/lib/cases";

// WorkRow renders inside the light band only, so light-surface colours are
// hardcoded here rather than passed down. The accent inside the band is
// signal-deep: signal and signal-dim both fail AA on paper, computed at 2.36
// and 4.43. See 07-light-surface-and-specimen.md.

// The frame matches each project's real platform, documented in its meta file:
// desktop at 1440 for the timetable admin shell, portrait phone at 390x844 for
// RouteXplore. A phone bezel around a desktop tool would be decoration.
function Frame({ entry }: { entry: CaseEntry }) {
  const phone = entry.frame === "phone";

  return (
    <div
      className={`relative mx-auto bg-[#05080c] shadow-[0_20px_44px_-24px_rgba(10,15,22,0.4)] ${
        phone
          ? "w-[62%] max-w-[250px] rounded-[26px] p-[8px]"
          : "w-full rounded-[10px] p-[7px]"
      }`}
    >
      <div
        className={`relative w-full overflow-hidden bg-black ${
          phone
            ? "rounded-[19px] aspect-[390/844]"
            : "rounded-[5px] aspect-[16/10]"
        }`}
      >
        {phone ? (
          <div className="absolute left-1/2 top-[6px] z-10 h-[3px] w-10 -translate-x-1/2 rounded-full bg-white/25" />
        ) : null}

        <Image
          src={entry.image.src}
          alt={entry.image.alt}
          fill
          sizes="(max-width: 900px) 90vw, 480px"
          className="object-cover object-top"
        />

        {/* Hover: dim, slight blur, pill slides up. From the reference. On
            coarse pointers hover does not exist, so the pill stays visible. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[rgba(10,15,22,0.35)] backdrop-blur-[2px] opacity-0 transition-opacity duration-300 group-hover/frame:opacity-100 group-focus-visible/frame:opacity-100"
        />
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <span className="inline-flex translate-y-2 items-center gap-s2 rounded-full bg-[var(--paper-ink)] px-5 py-2.5 font-mono text-meta uppercase tracking-[0.08em] text-[var(--paper)] opacity-0 transition-all duration-300 group-hover/frame:translate-y-0 group-hover/frame:opacity-100 group-focus-visible/frame:translate-y-0 group-focus-visible/frame:opacity-100 pointer-coarse:translate-y-0 pointer-coarse:opacity-100">
            Read the case
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export function WorkRow({ entry, flip }: { entry: CaseEntry; flip: boolean }) {
  return (
    <article className="border-t border-[var(--paper-rule)] py-s10">
      <div
        className={`grid gap-s6 lg:grid-cols-2 lg:items-center lg:gap-[64px] ${
          flip ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <Reveal tier="media">
          <Link
            href={`/work/${entry.slug}`}
            aria-label={`Read the case: ${entry.heading}`}
            className="group/frame block outline-none"
          >
            <Frame entry={entry} />
          </Link>
        </Reveal>

        <Reveal tier="section" delay={0.05}>
          <div className="grid gap-s4 sm:grid-cols-[160px_1fr] sm:gap-x-s6">
            <div className="grid content-start gap-s3">
              {entry.grades.map((g) => (
                <Marker key={g.grade} grade={g.grade} surface="light">
                  {g.detail}
                </Marker>
              ))}
            </div>

            <div className="max-w-[52ch]">
              <p className="font-mono text-meta uppercase tracking-[0.08em] text-paper-ash">
                {entry.meta}
              </p>

              <h3 className="font-display text-h1 font-semibold tracking-[-0.015em] text-paper-ink mt-s3 [font-variation-settings:'wdth'_90]">
                {entry.heading}
              </h3>

              <p className="text-body text-paper-ash mt-s4">{entry.summary}</p>

              <p className="font-mono text-figure text-paper-ink tabular mt-s4">
                {entry.figures.join("  ·  ")}
              </p>

              <Link
                href={`/work/${entry.slug}`}
                className="group mt-s4 inline-flex items-center gap-s2 font-mono text-meta uppercase tracking-[0.08em] text-[var(--signal-deep)] border-b border-[var(--signal-deep)] pb-[3px] transition-colors hover:text-paper-ink hover:border-paper-ink"
              >
                Read the case
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-[3px]"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
