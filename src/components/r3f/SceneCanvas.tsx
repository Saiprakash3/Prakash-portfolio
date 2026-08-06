"use client";

import dynamic from "next/dynamic";

// three.js reaches for window/document at import time, so the canvas is loaded
// client-side only. `ssr: false` is only legal inside a Client Component, which
// is why this wrapper exists instead of importing Scene straight into the page.
const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => (
    <div className="size-full animate-pulse bg-neutral-200 dark:bg-neutral-800" />
  ),
});

export default function SceneCanvas() {
  return <Scene />;
}
