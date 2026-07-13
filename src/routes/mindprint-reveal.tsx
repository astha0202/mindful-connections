import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useUnsaid } from "@/lib/unsaid/store";
import { MindprintChart } from "@/components/unsaid/MindprintChart";

export const Route = createFileRoute("/mindprint-reveal")({
  head: () => ({ meta: [{ title: "YOUR MINDPRINT · UNSAID" }, { name: "robots", content: "noindex" }] }),
  component: Reveal,
});

function Reveal() {
  const { me, db } = useUnsaid();
  const nav = useNavigate();
  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center px-6 py-10 gap-8 text-center bg-[radial-gradient(circle_at_50%_20%,oklch(0.16_0.05_290),oklch(0.06_0.01_270))]">
      <div className="mono text-fluid-xs tracking-[0.4em] text-muted-foreground">YOUR MINDPRINT EXISTS.</div>
      <h1 className="text-fluid-2xl text-glow font-semibold">{me.identity || "THE HUMAN PARADOX"}</h1>
      <p className="mono text-fluid-sm text-muted-foreground tracking-widest">AI UNDERSTANDS {db.aiUnderstanding}% OF YOUR MIND.</p>
      <div className="w-full max-w-md">
        <MindprintChart traits={me.traits} />
      </div>
      <div className="mono text-fluid-xs text-muted-foreground tracking-widest">Only 0.8% of minds think like you.</div>
      <div className="flex flex-col sm:flex-row gap-3 mt-4">
        <button onClick={() => nav({ to: "/world" })} className="mono text-fluid-sm bg-foreground text-background px-6 py-3 rounded-full tracking-widest">ENTER UNSAID →</button>
        <Link to="/signup" className="mono text-fluid-sm border border-border px-6 py-3 rounded-full tracking-widest">SAVE MY MIND</Link>
      </div>
      <div className="mono text-fluid-xs text-muted-foreground italic mt-2">Don't let this mind disappear.</div>
    </div>
  );
}
