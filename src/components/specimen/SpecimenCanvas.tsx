"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

// three.js touches window at import, so the canvas loads client-side only,
// and not before it is near the viewport: it must cost nothing on first paint.
const Specimen = dynamic(() => import("./Specimen"), { ssr: false });

export function SpecimenCanvas() {
  const holder = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [fine, setFine] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;

    // Mount once, well before arrival.
    const mount = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          mount.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    // Spin only while actually on screen.
    const visible = new IntersectionObserver(
      ([e]) => setInView(e.isIntersecting),
      { threshold: 0.1 },
    );
    mount.observe(el);
    visible.observe(el);
    return () => {
      mount.disconnect();
      visible.disconnect();
    };
  }, []);

  // Below 768px and under reduced motion the scene renders one static frame.
  const spin = near && inView && fine && !reduced;

  return (
    <figure className="m-0">
      <div
        ref={holder}
        role="img"
        aria-label="Wireframe of the timetable interface pulled apart into layers: browser chrome at the back, then the app shell with its status badge, the timetable grid, and in front a blocking dialog with its two actions."
        className="h-[340px] md:h-[440px]"
      >
        <div aria-hidden="true" className="h-full w-full">
          {near ? <Specimen spin={spin} /> : null}
        </div>
      </div>
      <figcaption className="mt-s3 font-mono text-meta text-ash">
        Specimen: the timetable shell taken apart into layers. Chrome, shell,
        grid, and the dialog that blocks a conflicting save.
      </figcaption>
    </figure>
  );
}
