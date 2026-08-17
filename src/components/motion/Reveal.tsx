"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

// Three magnitudes of one entrance. Blur runs at roughly a fifth of travel
// distance at every tier, which is what makes it read as a single system.
// See Fable/01-system/04-motion.md.
const tiers = {
  text: { blur: 6, y: 12, scale: 1, duration: 0.45 },
  section: { blur: 8, y: 28, scale: 1, duration: 0.8 },
  media: { blur: 12, y: 70, scale: 0.97, duration: 0.8 },
} as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  tier = "section",
  delay = 0,
  className,
}: {
  children: ReactNode;
  tier?: keyof typeof tiers;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const t = tiers[tier];

  // Under reduced motion the reveal degrades to opacity only. No blur, no
  // travel, no scale. The reference ships none of this, which is its clearest
  // failure.
  const from = reduced
    ? { opacity: 0 }
    : { opacity: 0, filter: `blur(${t.blur}px)`, y: t.y, scale: t.scale };

  const to = reduced
    ? { opacity: 1 }
    : { opacity: 1, filter: "blur(0px)", y: 0, scale: 1 };

  return (
    <motion.div
      className={className}
      initial={from}
      whileInView={to}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: reduced ? 0.2 : t.duration,
        delay: reduced ? 0 : delay,
        ease: EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

// Type sliding up from behind a clipping edge, rather than fading. The
// reference's strongest single technique. It depends on the leading being set
// correctly: if the mask looks wrong, the line-height is wrong.
export function MaskedLine({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) return <span className={className}>{children}</span>;

  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className={`block ${className ?? ""}`}
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.8, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}
