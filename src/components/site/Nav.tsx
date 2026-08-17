import Link from "next/link";

const items = [
  { label: "Work", href: "#work" },
  { label: "Systems", href: "#systems" },
  { label: "About", href: "#about" },
  { label: "Say hello", href: "#contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 bg-night/85 backdrop-blur-md border-b border-steel">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1120px] items-center justify-between px-s4 py-s3 md:px-[64px]"
      >
        {/* The period is part of the mark, not punctuation. */}
        <Link
          href="/"
          className="font-display text-h3 font-semibold tracking-[-0.01em] text-bone transition-colors hover:text-[var(--signal)]"
        >
          Prakash.
        </Link>

        <ul className="flex items-center gap-s3 sm:gap-s4">
          {items.map((i) => (
            <li key={i.href}>
              <a
                href={i.href}
                className="font-mono text-meta uppercase tracking-[0.08em] text-ash transition-colors hover:text-bone"
              >
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
