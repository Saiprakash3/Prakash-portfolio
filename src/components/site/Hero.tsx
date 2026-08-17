"use client";

import { motion, useReducedMotion } from "motion/react";
import { MaskedLine } from "@/components/motion/Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

// No imagery here by decision. The reference carries an animated figure; that is
// tied to his own material and does not transfer. Type, two actions, whitespace.
// Do not fill this with an illustration or a 3D scene.
// See Fable/01-system/05-components.md, Media scope.
export function Hero() {
  const reduced = useReducedMotion();

  const rise = (delay: number) =>
    reduced
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.2 } }
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE },
        };

  return (
    <section className="mx-auto w-full max-w-[1120px] px-s4 pt-s10 pb-s16 md:px-[64px]">
      <h1 className="font-display text-display font-semibold tracking-[-0.02em] text-bone">
        <MaskedLine delay={0}>Gaddangi Sai Prakash.</MaskedLine>
      </h1>

      <p className="font-display text-h2 font-medium tracking-[-0.01em] text-ash mt-s2">
        <MaskedLine delay={0.08}>Interaction designer.</MaskedLine>
      </p>

      <motion.p
        {...rise(0.22)}
        className="text-lead text-bone mt-s6 max-w-[52ch]"
      >
        I design for the moment someone has to trust what a screen is telling
        them. I take it all the way through: research, architecture, the design
        system, and a build that runs.
      </motion.p>

      <motion.div {...rise(0.32)} className="mt-s6 flex flex-wrap gap-s4">
        <a
          href="#work"
          className="font-mono text-meta uppercase tracking-[0.08em] text-[var(--signal)] border-b border-[var(--signal)] pb-[3px] transition-colors hover:text-bone hover:border-bone"
        >
          See the work
        </a>
        <a
          href="/about"
          className="font-mono text-meta uppercase tracking-[0.08em] text-ash border-b border-steel pb-[3px] transition-colors hover:text-bone hover:border-bone"
        >
          Read the long version
        </a>
      </motion.div>
    </section>
  );
}
