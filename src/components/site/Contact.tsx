const rows = [
  {
    label: "Email",
    value: "gaddangisaiprakash123@gmail.com",
    href: "mailto:gaddangisaiprakash123@gmail.com",
  },
  {
    label: "Elsewhere",
    value: "LinkedIn",
    href: "https://www.linkedin.com/in/prakash-gaddangi",
  },
  { label: "Based in", value: "Visakhapatnam, Andhra Pradesh", href: null },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-[72px] border-t border-steel pt-s10">
      <p className="font-mono text-badge uppercase tracking-[0.08em] text-ash">
        Say hello
      </p>

      <dl className="mt-s6 grid gap-s4 sm:grid-cols-[120px_1fr] sm:gap-x-s6">
        {rows.map((r) => (
          <div key={r.label} className="contents">
            <dt className="font-mono text-meta uppercase tracking-[0.08em] text-ash">
              {r.label}
            </dt>
            <dd className="text-body text-bone mb-s3 sm:mb-0">
              {r.href ? (
                <a
                  href={r.href}
                  className="border-b border-steel pb-[2px] transition-colors hover:text-[var(--signal)] hover:border-[var(--signal)]"
                  {...(r.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener" }
                    : {})}
                >
                  {r.value}
                </a>
              ) : (
                r.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mt-s16 border-t border-steel py-s6">
      <p className="font-mono text-meta uppercase tracking-[0.08em] text-ash">
        © 2026 Gaddangi Sai Prakash
      </p>
    </footer>
  );
}
