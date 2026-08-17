import { Marker } from "@/components/apparatus/Marker";
import { Pending } from "@/components/site/Pending";
import { Reveal } from "@/components/motion/Reveal";
import { ProofCarousel } from "@/components/case/ProofCarousel";
import type { CaseSection } from "@/lib/case-sections";

// The twelve-section spine. Headings are sentences; sections without written
// copy render their heading and a pending slot naming the source file, so the
// page reads as a structured draft rather than a hole.
export function CaseSections({ sections }: { sections: CaseSection[] }) {
  return (
    <div className="mt-s16 grid gap-s10">
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="scroll-mt-[72px]">
          <Reveal tier="section">
            <div className="grid gap-s4 sm:grid-cols-[160px_1fr] sm:gap-x-s6">
              <div className="grid content-start gap-s3">
                {s.grade ? (
                  <Marker grade={s.grade.grade}>{s.grade.detail}</Marker>
                ) : null}
              </div>

              <div className="max-w-[64ch]">
                <h2 className="font-display text-h2 font-medium tracking-[-0.01em] text-bone">
                  {s.heading}
                </h2>

                {s.body ? (
                  <div className="mt-s4 grid gap-s3">
                    {s.body.map((p) => (
                      <p key={p.slice(0, 32)} className="text-body text-ash">
                        {p}
                      </p>
                    ))}
                  </div>
                ) : null}

                {s.pendingSource ? (
                  <div className="mt-s4">
                    <Pending>
                      Copy pending, to be written from {s.pendingSource}.
                    </Pending>
                  </div>
                ) : null}
              </div>
            </div>
          </Reveal>

          {s.carousel ? (
            <Reveal tier="media" className="mt-s6">
              <ProofCarousel label={s.carousel.label} slides={s.carousel.slides} />
            </Reveal>
          ) : null}
        </section>
      ))}
    </div>
  );
}
