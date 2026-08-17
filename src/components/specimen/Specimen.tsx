"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

// The specimen: an interface taken apart and examined. Layers of the timetable
// shell separated in Z, drawn as lines. It has to be recognisable as an
// interface or it does not ship. No bloom, no particles, no glow.
// Spec: Fable/01-system/07-light-surface-and-specimen.md.

type Rect = [x: number, y: number, w: number, h: number];

function segmentsFromRects(rects: Rect[], z: number): Float32Array {
  const pts: number[] = [];
  for (const [x, y, w, h] of rects) {
    const x2 = x + w;
    const y2 = y + h;
    // four edges as segment pairs
    pts.push(x, y, z, x2, y, z);
    pts.push(x2, y, z, x2, y2, z);
    pts.push(x2, y2, z, x, y2, z);
    pts.push(x, y2, z, x, y, z);
  }
  return new Float32Array(pts);
}

// A 5x4 grid of cells: the timetable itself.
function gridRects(): Rect[] {
  const rects: Rect[] = [];
  const x0 = -1.32;
  const y0 = -1.26;
  const cols = 5;
  const rows = 4;
  const gap = 0.09;
  const w = 0.58;
  const h = 0.38;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      rects.push([x0 + c * (w + gap), y0 + r * (h + gap), w, h]);
    }
  }
  return rects;
}

const LAYERS: { rects: Rect[]; z: number; opacity: number }[] = [
  {
    // Browser chrome, furthest back: viewport, toolbar, url pill.
    rects: [
      [-2.1, -1.4, 4.2, 2.8],
      [-2.1, 1.06, 4.2, 0.34],
      [-1.46, 1.14, 1.7, 0.18],
    ],
    z: -0.55,
    opacity: 0.22,
  },
  {
    // App shell: top bar, sidebar, and the status badge that the whole
    // redesign exists for.
    rects: [
      [-2.1, -1.4, 4.2, 2.8],
      [-2.1, 0.74, 4.2, 0.32],
      [-2.1, -1.4, 0.62, 2.14],
      [1.24, 0.82, 0.74, 0.16],
    ],
    z: -0.18,
    opacity: 0.4,
  },
  {
    // The timetable grid.
    rects: [[-1.42, -1.36, 3.44, 2.02], ...gridRects()],
    z: 0.22,
    opacity: 0.62,
  },
  {
    // Front: the blocking dialog and its two actions. The save that cannot
    // happen, in wireframe.
    rects: [
      [-0.85, -0.5, 1.7, 1.06],
      [-0.65, 0.3, 1.3, 0.03],
      [-0.62, -0.36, 0.55, 0.22],
      [0.1, -0.36, 0.55, 0.22],
    ],
    z: 0.62,
    opacity: 1,
  },
];

// Corner posts tying the stack together: the exploded-view read.
const POSTS = new Float32Array(
  (
    [
      [-2.1, -1.4],
      [2.1, -1.4],
      [2.1, 1.4],
      [-2.1, 1.4],
    ] as const
  ).flatMap(([x, y]) => [x, y, -0.55, x, y, 0.22]),
);

function Layer({ rects, z, opacity }: { rects: Rect[]; z: number; opacity: number }) {
  const positions = useMemo(() => segmentsFromRects(rects, z), [rects, z]);
  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#2e9fff" transparent opacity={opacity} />
    </lineSegments>
  );
}

function Exhibit({ spin }: { spin: boolean }) {
  const group = useRef<Group>(null);

  useFrame((state) => {
    if (!spin || !group.current) return;
    // Ambient oscillation rather than a full spin: a 360 goes edge-on twice a
    // turn, and edge-on the object stops reading as an interface, which fails
    // the recognisability test in 07. This sways inside the front arc.
    const t = state.clock.elapsedTime;
    group.current.rotation.y = 0.55 + Math.sin(t * 0.14) * 0.32;
    group.current.rotation.x = -0.3 + Math.sin(t * 0.23) * 0.03;
  });

  return (
    <group ref={group} rotation={[-0.3, 0.55, 0]}>
      {LAYERS.map((l) => (
        <Layer key={l.z} {...l} />
      ))}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[POSTS, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#2e9fff" transparent opacity={0.28} />
      </lineSegments>
    </group>
  );
}

export default function Specimen({ spin }: { spin: boolean }) {
  return (
    <Canvas
      // demand renders exactly one frame when static: the mobile and
      // reduced-motion fallback is the same scene, held still.
      frameloop={spin ? "always" : "demand"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.4], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Exhibit spin={spin} />
    </Canvas>
  );
}
