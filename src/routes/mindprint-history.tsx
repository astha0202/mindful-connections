import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/unsaid/AppShell";
import { useUnsaid } from "@/lib/unsaid/store";
import { MindprintChart } from "@/components/unsaid/MindprintChart";

export const Route = createFileRoute("/mindprint-history")({
  head: () => ({ meta: [{ title: "MINDPRINT HISTORY · UNSAID" }, { name: "robots", content: "noindex" }] }),
  component: History,
});

function History() {
  const { db, me } = useUnsaid();
  const entries = [
    { ts: Date.now() - 21 * 86400_000, identity: "THE LOGICAL ROMANTIC", traits: { loyalty: 80, ego: 55, chaos: 40, empathy: 78, risk: 32, availability: 40 } },
    { ts: Date.now() - 7 * 86400_000, identity: "THE PRIVATE STORM", traits: { loyalty: 85, ego: 70, chaos: 62, empathy: 70, risk: 30, availability: 22 } },
    { ts: Date.now(), identity: me.identity || "THE SILENT CHAOTIC", traits: me.traits },
    ...db.mindprintHistory,
  ];
  return (
    <AppShell>
      <div className="max-w-3xl mx-auto p-6 space-y-6">
        <div>
          <h1 className="mono text-fluid-lg tracking-widest">YOUR MIND MOVED.</h1>
          <p className="text-muted-foreground text-fluid-sm">+8% more chaotic · −14% less trusting</p>
        </div>
        {entries.map((e, i) => (
          <div key={i} className="surface rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between mono text-fluid-xs tracking-widest text-muted-foreground">
              <span>{new Date(e.ts).toDateString()}</span><span className="text-foreground">{e.identity}</span>
            </div>
            <MindprintChart traits={e.traits as any} compact />
          </div>
        ))}
      </div>
    </AppShell>
  );
}
