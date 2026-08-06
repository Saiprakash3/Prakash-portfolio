import SceneCanvas from "@/components/r3f/SceneCanvas";
import StackCheck from "@/components/StackCheck";
import { Button } from "@/components/ui/button";

export default function SandboxPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 p-8">
      <h1 className="text-2xl font-semibold tracking-tight">Stack sandbox</h1>
      <p className="text-muted-foreground text-sm">
        Scaffolding check, not design work — it proves the 3D, animation and
        component layers build and run together. Delete this route once the real
        portfolio takes shape.
      </p>
      <div className="h-[420px] overflow-hidden rounded-xl border">
        <SceneCanvas />
      </div>
      <StackCheck />
      <Button className="self-start">shadcn button</Button>
    </main>
  );
}
