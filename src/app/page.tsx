import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { WorkRow } from "@/components/site/WorkRow";
import { Contact, Footer } from "@/components/site/Contact";
import { Pending } from "@/components/site/Pending";
import { Legend } from "@/components/apparatus/Marker";
import { Reveal } from "@/components/motion/Reveal";
import { SpecimenCanvas } from "@/components/specimen/SpecimenCanvas";
import { cases } from "@/lib/cases";

function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-s4 md:px-[64px]">
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Nav />

      <main id="content" className="flex-1">
        <Hero />

        {/* The light band. A surface, not a mode: hard edges, full bleed, and
            the evidence sits under light. Accent inside is signal-dim. */}
        <section id="work" className="scroll-mt-[72px] bg-paper">
          <Container>
            <div className="pt-s10 pb-s6">
              <Reveal tier="text">
                <p className="font-mono text-badge uppercase tracking-[0.08em] text-paper-ash">
                  Selected work
                </p>
                <p className="text-body text-paper-ash mt-s3 max-w-[52ch]">
                  Two projects, both solo. Each one went from an audit through
                  research, architecture and a design system to a build that
                  runs. Each case says what it proved and what it didn&rsquo;t.
                </p>
                <div className="mt-s6">
                  <Legend grades={["evidence", "assumption"]} surface="light" />
                </div>
              </Reveal>
            </div>

            <div className="pb-s10">
              {cases.map((entry, i) => (
                <WorkRow key={entry.slug} entry={entry} flip={i % 2 === 1} />
              ))}
            </div>
          </Container>
        </section>

        <Container>
          <section id="systems" className="scroll-mt-[72px] pt-s10">
            <Reveal tier="text">
              <p className="font-mono text-badge uppercase tracking-[0.08em] text-ash">
                Systems
              </p>
              <p className="text-body text-ash mt-s3 max-w-[52ch]">
                Both projects needed a system before they needed screens. These
                are rendered live rather than screenshotted, so the components
                below are real components, and the contrast figures are computed
                in your browser as you read them.
              </p>
            </Reveal>

            <div className="mt-s6">
              <Reveal tier="media">
                <SpecimenCanvas />
              </Reveal>
            </div>

            <div className="mt-s10 grid gap-s6 md:grid-cols-2">
              <Reveal tier="section">
                <div className="border-t border-steel pt-s4">
                  <h3 className="text-h3 font-semibold text-bone">
                    The RouteXplore system
                  </h3>
                  <p className="text-body-sm text-ash mt-s3">
                    49 component sets in light and dark. Colour, spacing,
                    radius, motion and type are closed token unions, so an
                    invalid name fails to compile. 70 colour pairings verified
                    at AA and AAA in both modes.
                  </p>
                  <a
                    href="/systems/routexplore"
                    className="mt-s3 inline-block font-mono text-meta uppercase tracking-[0.08em] text-[var(--signal)] border-b border-[var(--signal)] pb-[3px] transition-colors hover:text-bone hover:border-bone"
                  >
                    Explore the full system
                  </a>
                </div>
              </Reveal>

              <Reveal tier="section" delay={0.05}>
                <div className="border-t border-steel pt-s4">
                  <h3 className="text-h3 font-semibold text-bone">
                    The timetable system
                  </h3>
                  <p className="text-body-sm text-ash mt-s3">
                    Foundations, components, domain components and patterns,
                    written before the screens were drawn: 22 generic and 13
                    domain components, a 20-rule conflict taxonomy, and five
                    verified status solids.
                  </p>
                  <a
                    href="/systems/timetable"
                    className="mt-s3 inline-block font-mono text-meta uppercase tracking-[0.08em] text-[var(--signal)] border-b border-[var(--signal)] pb-[3px] transition-colors hover:text-bone hover:border-bone"
                  >
                    Explore the full system
                  </a>
                </div>
              </Reveal>
            </div>
          </section>

          <section
            id="about"
            className="scroll-mt-[72px] mt-s16 border-t border-steel pt-s10"
          >
            <Reveal tier="text">
              <p className="font-mono text-badge uppercase tracking-[0.08em] text-ash">
                About
              </p>
              <div className="mt-s3 max-w-[52ch]">
                <Pending>
                  Opening paragraph pending. Gap 5: two or three sentences, who
                  you are and what you are doing now. Resume download pending
                  gap 24.
                </Pending>
              </div>

              <ul className="mt-s4 flex flex-wrap gap-s2 font-mono text-meta text-ash">
                {[
                  "Visakhapatnam, Andhra Pradesh",
                  "2 case studies, 144 screens",
                ].map((chip) => (
                  <li
                    key={chip}
                    className="border border-steel px-s2 py-[3px] rounded-[4px]"
                  >
                    {chip}
                  </li>
                ))}
              </ul>

              <div className="mt-s6 flex flex-wrap gap-s4">
                <a
                  href="/about"
                  className="font-mono text-meta uppercase tracking-[0.08em] text-[var(--signal)] border-b border-[var(--signal)] pb-[3px] transition-colors hover:text-bone hover:border-bone"
                >
                  More about me
                </a>
                <a
                  href="#contact"
                  className="font-mono text-meta uppercase tracking-[0.08em] text-ash border-b border-steel pb-[3px] transition-colors hover:text-bone hover:border-bone"
                >
                  Say hello
                </a>
              </div>
            </Reveal>
          </section>

          <div className="mt-s16">
            <Reveal tier="text">
              <Contact />
            </Reveal>
            <Footer />
          </div>
        </Container>
      </main>
    </>
  );
}
