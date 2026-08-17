import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Marker, Legend } from "@/components/apparatus/Marker";
import { Pending } from "@/components/site/Pending";
import { Reveal } from "@/components/motion/Reveal";
import { CaseSections } from "@/components/case/CaseSections";
import { caseSections } from "@/lib/case-sections";
import { cases, nextCase } from "@/lib/cases";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = cases.find((c) => c.slug === slug);
  if (!entry) return {};
  return { title: entry.pageTitle, description: entry.pageDescription };
}

// No site navigation on case study pages. Three exits only: the wordmark home,
// the next case, and email. See Fable/00-brief/ia.md.
export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const entry = cases.find((c) => c.slug === slug);
  if (!entry) notFound();
  const next = nextCase(entry.slug);

  return (
    <div className="min-h-full">
      <header className="border-b border-steel">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between px-s4 py-s3 md:px-[64px]">
          <Link
            href="/"
            className="font-display text-h3 font-semibold tracking-[-0.01em] text-bone transition-colors hover:text-[var(--signal)]"
          >
            Prakash.
          </Link>
          <a
            href="mailto:gaddangisaiprakash123@gmail.com"
            className="font-mono text-meta uppercase tracking-[0.08em] text-ash transition-colors hover:text-bone"
          >
            Email me
          </a>
        </div>
      </header>

      <main id="content" className="mx-auto max-w-[1120px] px-s4 md:px-[64px]">
        <article className="pt-s10 pb-s16">
          <Reveal tier="text">
            <p className="font-mono text-meta uppercase tracking-[0.08em] text-ash">
              {entry.meta}
            </p>
            <h1 className="font-display text-h1 font-semibold tracking-[-0.015em] text-bone mt-s3 max-w-[26ch] [font-variation-settings:'wdth'_90]">
              {entry.fullTitle}
            </h1>
          </Reveal>

          {/* The case says what it is before it says what it did. Status and
              confidence are the case's own words from its meta file. */}
          <Reveal tier="section">
            <div className="mt-s6 grid gap-s4 md:grid-cols-2">
              <div className="border-l-2 border-solid border-l-[var(--signal)] pl-s3">
                <p className="font-mono text-badge font-medium uppercase tracking-[0.08em] text-bone">
                  Status
                </p>
                <p className="text-body-sm text-ash mt-s2">{entry.status}</p>
              </div>
              <div className="border-l-2 border-dashed border-l-[var(--steel)] pl-s3">
                <p className="font-mono text-badge font-medium uppercase tracking-[0.08em] text-ash">
                  Confidence
                </p>
                <p className="text-body-sm text-ash mt-s2">{entry.confidence}</p>
              </div>
            </div>
          </Reveal>

          <Reveal tier="section">
            <div className="mt-s6">
              <Pending>
                Deck PDF pending export from Figma Slides. Gap 21. The download
                sits here when it exists: format, slide count and size stated.
              </Pending>
            </div>
          </Reveal>

          <Reveal tier="media">
            <div className="mt-s10 rounded-[4px] border border-steel bg-slate p-s3">
              <div className="relative w-full overflow-hidden rounded-[4px] aspect-[16/10]">
                <Image
                  src={entry.image.src}
                  alt={entry.image.alt}
                  fill
                  sizes="(max-width: 900px) 92vw, 990px"
                  className={
                    entry.frame === "phone"
                      ? "object-contain bg-black"
                      : "object-cover object-top"
                  }
                  priority
                />
              </div>
              <p className="font-mono text-meta text-ash mt-s2">
                {entry.image.alt}
              </p>
            </div>
          </Reveal>

          {/* Problem, move, result: the summary's shape, without label
              headings. Headings are sentences or nothing. */}
          <Reveal tier="section">
            <div className="mt-s10 grid gap-s4 sm:grid-cols-[160px_1fr] sm:gap-x-s6">
              <div className="grid content-start gap-s3">
                {entry.grades.map((g) => (
                  <Marker key={g.grade} grade={g.grade}>
                    {g.detail}
                  </Marker>
                ))}
              </div>
              <div className="max-w-[64ch] grid gap-s4">
                <p className="text-lead text-bone">{entry.problem}</p>
                <p className="text-body text-ash">{entry.move}</p>
                <p className="text-body text-bone">{entry.result}</p>
                <p className="font-mono text-figure text-bone tabular">
                  {entry.figures.join("  ·  ")}
                </p>
              </div>
            </div>
          </Reveal>

          <CaseSections sections={caseSections[entry.slug] ?? []} />

          <Reveal tier="text">
            <div className="mt-s10 max-w-[64ch]">
              <Legend grades={["evidence", "assumption"]} />
            </div>
          </Reveal>
        </article>

        <footer className="border-t border-steel py-s10">
          <p className="font-mono text-badge uppercase tracking-[0.08em] text-ash">
            Next case study
          </p>
          <Link
            href={`/work/${next.slug}`}
            className="group mt-s3 block font-display text-h2 font-medium tracking-[-0.01em] text-bone transition-colors hover:text-[var(--signal)]"
          >
            {next.heading}
            <span
              aria-hidden="true"
              className="ml-s2 inline-block transition-transform duration-300 group-hover:translate-x-[4px]"
            >
              →
            </span>
          </Link>
          <p className="mt-s10 font-mono text-meta uppercase tracking-[0.08em] text-ash">
            © 2026 Gaddangi Sai Prakash
          </p>
        </footer>
      </main>
    </div>
  );
}
