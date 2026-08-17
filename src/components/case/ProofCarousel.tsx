"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import type { Slide } from "@/lib/case-sections";

// The proof carousel, measured from the reference. Full bleed, scroll-snap,
// slides at 66 to 88 percent so the next one always peeks, two-part captions,
// 44x44 controls that disable at the ends rather than looping. Spec:
// Fable/01-system/08-case-study-page.md.

function Arrow({ flip }: { flip?: boolean }) {
  return (
    <span aria-hidden="true" className={flip ? "inline-block rotate-180" : ""}>
      →
    </span>
  );
}

export function ProofCarousel({
  label,
  slides,
}: {
  label: string;
  slides: Slide[];
}) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState<Slide | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  const onScroll = useCallback(() => {
    const el = track.current;
    if (!el || !el.children.length) return;
    const first = el.children[0] as HTMLElement;
    const step = first.offsetWidth + 12;
    setIndex(Math.min(slides.length - 1, Math.max(0, Math.round(el.scrollLeft / step))));
  }, [slides.length]);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el || !el.children.length) return;
    const first = el.children[0] as HTMLElement;
    el.scrollTo({
      left: i * (first.offsetWidth + 12),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (zoom && !d.open) d.showModal();
    if (!zoom && d.open) d.close();
  }, [zoom]);

  const closeZoom = () => {
    setZoom(null);
    // Focus returns to the slide that opened the lightbox.
    opener.current?.focus();
  };

  return (
    <div className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden">
      <div
        ref={track}
        onScroll={onScroll}
        className="no-scrollbar -my-4 flex snap-x snap-mandatory items-start gap-2 overflow-x-auto py-4 pl-[max(24px,calc((100vw-1120px)/2+24px))] pr-6 sm:gap-3 motion-safe:scroll-smooth"
      >
        {slides.map((s) => (
          <figure
            key={s.src}
            className="flex shrink-0 snap-start flex-col gap-2 basis-[calc(100%-48px)] sm:basis-[88%] md:basis-[80%] lg:basis-[72%] xl:basis-[66%]"
          >
            <button
              type="button"
              aria-label={`View full screen: ${s.lead} ${s.rest}`}
              onClick={(e) => {
                opener.current = e.currentTarget;
                setZoom(s);
              }}
              className="group relative w-full cursor-zoom-in overflow-hidden rounded-[4px] border border-steel bg-slate p-s2 outline-none focus-visible:outline-2 focus-visible:outline-[var(--signal)]"
            >
              <span className="relative block aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-black">
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 900px) 92vw, 760px"
                  className="object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />
              </span>
              {s.rejected ? (
                <span className="absolute left-s3 top-s3 rounded-[3px] border border-dashed border-steel bg-night/85 px-s2 py-[3px] font-mono text-meta uppercase tracking-[0.08em] text-ash">
                  Rejected
                </span>
              ) : null}
            </button>
            <figcaption className="mx-auto max-w-[56ch] text-center text-body-sm">
              <span className="font-semibold text-bone">{s.lead}</span>{" "}
              <span className="text-ash">{s.rest}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mx-auto mt-s4 flex max-w-[1120px] items-center justify-center gap-s3 px-s4">
        <button
          type="button"
          aria-label={`Previous ${label}`}
          disabled={index === 0}
          onClick={() => goTo(index - 1)}
          className="grid h-11 w-11 touch-manipulation place-items-center rounded-full border border-bone/15 text-bone/70 transition-all hover:border-bone/35 active:scale-90 disabled:cursor-not-allowed disabled:opacity-40 md:h-10 md:w-10"
        >
          <Arrow flip />
        </button>

        <div className="flex items-center gap-1" role="group" aria-label={`${label} position`}>
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-label={`Go to ${label} ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => goTo(i)}
              className="grid h-8 w-8 touch-manipulation place-items-center rounded-full transition-transform active:scale-90"
            >
              <span
                className={`block h-2.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-[26px] bg-[var(--signal)]" : "w-2.5 bg-steel"
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label={`Next ${label}`}
          disabled={index === slides.length - 1}
          onClick={() => goTo(index + 1)}
          className="grid h-11 w-11 touch-manipulation place-items-center rounded-full border border-bone/15 text-bone/70 transition-all hover:border-bone/35 active:scale-90 disabled:cursor-not-allowed disabled:opacity-40 md:h-10 md:w-10"
        >
          <Arrow />
        </button>
      </div>

      {/* Native dialog: focus trap and Escape come free. */}
      <dialog
        ref={dialog}
        onClose={closeZoom}
        onClick={(e) => {
          if (e.target === dialog.current) closeZoom();
        }}
        className="m-auto w-[min(96vw,1400px)] bg-transparent p-0 outline-none backdrop:bg-[rgba(5,8,12,0.92)]"
      >
        {zoom ? (
          <div className="relative">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={zoom.src}
                alt={zoom.alt}
                fill
                sizes="96vw"
                className="object-contain"
              />
            </div>
            <p className="mx-auto mt-s3 max-w-[64ch] text-center text-body-sm">
              <span className="font-semibold text-bone">{zoom.lead}</span>{" "}
              <span className="text-ash">{zoom.rest}</span>
            </p>
            <button
              type="button"
              onClick={closeZoom}
              className="absolute -top-s2 right-0 grid h-11 w-11 -translate-y-full place-items-center rounded-full border border-bone/25 font-mono text-meta uppercase text-bone/80 transition-colors hover:border-bone/60 hover:text-bone"
            >
              <span aria-hidden="true">✕</span>
              <span className="sr-only">Close</span>
            </button>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
