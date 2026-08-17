import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Alegreya, DM_Sans, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Contact";
import { Marker } from "@/components/apparatus/Marker";
import { Reveal } from "@/components/motion/Reveal";
import {
  ArchitectureDiagram,
  ComponentGrid,
  DomainCards,
  Eyebrow,
  LiveContrast,
  SectionHeading,
  SystemNav,
  TokenRamp,
  TokenTable,
  TypeSpecimen,
} from "@/components/systems/SystemsKit";
import { getSystem, systems } from "@/lib/systems";
import type { TypeRow } from "@/lib/systems";

// The project faces load on this route only. Rendering a type specimen in a
// substitute font would be a false exhibit, so the real families are worth
// their bytes here and nowhere else.
const alegreya = Alegreya({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--f-alegreya",
  display: "swap",
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--f-jakarta",
  display: "swap",
});
const dmsans = DM_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--f-dm",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--f-inter",
  display: "swap",
});

export function generateStaticParams() {
  return systems.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/systems/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const sys = getSystem(slug);
  if (!sys) return {};
  return {
    title: `${sys.name} · Gaddangi Sai Prakash`,
    description: sys.intro,
  };
}

// Real strings from the project's own screens, not lorem.
function sampleFor(system: string) {
  return (t: TypeRow): string => {
    if (system === "routexplore") {
      if (t.serif && t.size >= 22) return "Katiki Waterfalls";
      if (t.italic) return "We walked the last stretch before the light went.";
      if (t.serif) return "Araku Valley, Andhra Pradesh. Waterfalls.";
      if (t.tabular) return "14.6 km · 3 h 40 · 320 m";
      if (t.size <= 11) return "Verified 6 days ago by Arjun M.";
      if (t.weight >= 700) return "Trip readiness";
      return "Open · Permit not required";
    }
    if (t.token === "H1") return "Draft timetable";
    if (t.token === "H2") return "Setup checklist";
    if (t.token === "H3") return "Subject to faculty mapping";
    if (t.token === "Label") return "Send for approval";
    return "3 conflicts remaining · Jump to first";
  };
}

function fontVarFor(): (t: TypeRow) => string {
  return (t) => {
    if (t.serif) return "var(--f-alegreya)";
    if (t.family === "DM Sans") return "var(--f-dm)";
    if (t.family === "Inter") return "var(--f-inter)";
    return "var(--f-jakarta)";
  };
}

const sections = [
  { id: "colour", label: "Colour" },
  { id: "type", label: "Type" },
  { id: "tokens", label: "Tokens" },
  { id: "architecture", label: "Architecture" },
  { id: "components", label: "Components" },
  { id: "domain", label: "Domain" },
  { id: "patterns", label: "Patterns" },
  { id: "contrast", label: "Contrast" },
];

export default async function SystemPage({
  params,
}: PageProps<"/systems/[slug]">) {
  const { slug } = await params;
  const sys = getSystem(slug);
  if (!sys) notFound();

  const genericCount = sys.genericGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div
      className={`${alegreya.variable} ${jakarta.variable} ${dmsans.variable} ${inter.variable}`}
    >
      <Nav />
      <main
        id="content"
        className="mx-auto w-full max-w-[1120px] flex-1 px-s4 md:px-[64px]"
      >
        <header className="pt-s10">
          <Reveal tier="section">
            <Eyebrow>Systems · {sys.project}</Eyebrow>
            <h1 className="font-display text-h1 font-semibold tracking-[-0.015em] text-bone mt-s3 max-w-[24ch] [font-variation-settings:'wdth'_90]">
              {sys.name}
            </h1>
            <p className="text-body text-ash mt-s4 max-w-[64ch]">{sys.intro}</p>

            <dl className="mt-s6 flex flex-wrap gap-x-s6 gap-y-s3">
              {sys.counts.map((c) => (
                <div key={c.label}>
                  <dt className="font-mono text-meta uppercase tracking-[0.08em] text-ash">
                    {c.label}
                  </dt>
                  <dd className="font-mono text-figure text-bone tabular mt-[2px]">
                    {c.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-s6 max-w-[64ch]">
              <Marker grade={sys.evidenceNote.grade}>
                {sys.evidenceNote.text}
              </Marker>
            </div>

            <SystemNav ids={sections} />
          </Reveal>
        </header>

        <div className="mt-s16 grid gap-s16 pb-s16">
          <section id="colour" className="scroll-mt-[72px]">
            <Reveal tier="section">
              <SectionHeading>Every colour is a named token.</SectionHeading>
              <div className="mt-s6 grid gap-s6">
                {sys.ramps.map((r) => (
                  <TokenRamp key={r.title} ramp={r} />
                ))}
              </div>
            </Reveal>
          </section>

          <section id="type" className="scroll-mt-[72px]">
            <Reveal tier="section">
              <SectionHeading>Two families, documented to the pixel.</SectionHeading>
              <p className="text-body-sm text-ash mt-s3 max-w-[64ch]">
                Rendered here in the real faces at the documented sizes, with
                strings from the project&rsquo;s own screens rather than
                placeholder text.
              </p>
              <div className="mt-s6">
                <TypeSpecimen
                  rows={sys.type}
                  sample={sampleFor(sys.slug)}
                  fontVar={fontVarFor()}
                />
              </div>
            </Reveal>
          </section>

          <section id="tokens" className="scroll-mt-[72px]">
            <Reveal tier="section">
              <SectionHeading>Space, radius and motion are closed scales.</SectionHeading>
              <div className="mt-s6 grid gap-s6 lg:grid-cols-2">
                <TokenTable title="Space" rows={sys.space} />
                <TokenTable title="Radius" rows={sys.radius} />
                <TokenTable title="Duration" rows={sys.motion} />
                <TokenTable title="Easing" rows={sys.easing} />
              </div>
            </Reveal>
          </section>

          <section id="architecture" className="scroll-mt-[72px]">
            <Reveal tier="section">
              <SectionHeading>Components never touch base tokens.</SectionHeading>
              <div className="mt-s6">
                <ArchitectureDiagram arch={sys.arch} />
              </div>
            </Reveal>
          </section>

          <section id="components" className="scroll-mt-[72px]">
            <Reveal tier="section">
              <SectionHeading>
                {genericCount} generic components carry the ordinary work.
              </SectionHeading>
              <div className="mt-s6">
                <ComponentGrid groups={sys.genericGroups} />
              </div>
            </Reveal>
          </section>

          <section id="domain" className="scroll-mt-[72px]">
            <Reveal tier="section">
              <SectionHeading>
                The domain components are where the judgment is.
              </SectionHeading>
              <p className="text-body-sm text-ash mt-s3 max-w-[64ch]">
                Anyone can build a button. These exist because the problem
                demanded them, and each carries the decision behind it.
              </p>
              <div className="mt-s6">
                <DomainCards system={sys} />
              </div>
            </Reveal>
          </section>

          <section id="patterns" className="scroll-mt-[72px]">
            <Reveal tier="section">
              <SectionHeading>Patterns write down what repeats.</SectionHeading>
              <div className="mt-s6 flex flex-wrap gap-s2">
                {sys.patterns.map((p) => (
                  <span
                    key={p}
                    className="rounded-[4px] border border-steel px-s2 py-[3px] font-mono text-meta text-ash"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </Reveal>
          </section>

          <section id="contrast" className="scroll-mt-[72px]">
            <Reveal tier="section">
              <SectionHeading>The numbers check themselves.</SectionHeading>
              <div className="mt-s6">
                <LiveContrast contrast={sys.contrast} />
              </div>
            </Reveal>
          </section>

          <div className="border-t border-steel pt-s6">
            <Link
              href={`/work/${sys.caseSlug}`}
              className="group inline-flex items-center gap-s2 font-mono text-meta uppercase tracking-[0.08em] text-[var(--signal)] border-b border-[var(--signal)] pb-[3px] transition-colors hover:text-bone hover:border-bone"
            >
              Read the case this system serves
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-[3px]"
              >
                →
              </span>
            </Link>
          </div>
        </div>

        <Footer />
      </main>
    </div>
  );
}
