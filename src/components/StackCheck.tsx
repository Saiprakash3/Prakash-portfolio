"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";

const libs = ["three", "@react-three/fiber", "@react-three/drei", "gsap", "motion"];

export default function StackCheck() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".stack-chip", {
        y: 12,
        opacity: 0,
        stagger: 0.08,
        duration: 0.5,
        ease: "power2.out",
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className="flex flex-wrap gap-2">
      {libs.map((lib) => (
        <motion.span
          key={lib}
          whileHover={{ y: -3 }}
          className="stack-chip rounded-full border px-3 py-1 font-mono text-sm"
        >
          {lib}
        </motion.span>
      ))}
    </div>
  );
}
