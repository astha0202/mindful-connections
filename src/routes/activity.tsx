import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/unsaid/AppShell";
import { useUnsaid } from "@/lib/unsaid/store";

export const Route = createFileRoute("/activity")({
  head: () => ({ meta: [{ title: "YOUR ACTIVITY · UNSAID" }, { name: "robots", content: "noindex" }] }),
  component: Activity,
});

function Activity() {
  const { db } = useUnsaid();
  const sections = [
    { label: "LIKES", count: db.reactions.filter((r) => r.kind === "like").length },
    { label: "FEELS", count: db.reactions.filter((r) => r.kind === "feel").length },
    { label: "NOPES", count: db.reactions.filter((r) => r.kind === "nope").length },
    { label: "COMMENTS", count: db.comments.filter((c) => c.authorId === (db.currentUserId || "")).length },
    { label: "SAVED", count: db.saved.length },
    { label: "DECISIONS", count: db.decisionsAnswered.length },
    { label: "SEARCH HISTORY", count: 0 },
    { label: "LINKS VISITED", count: 0 },
    { label: "ACCOUNT HISTORY", count: 1 },
  ];
  return (
    <AppShell>
      <div className="max-w-3xl mx-auto p-6 space-y-4">
        <h1 className="mono text-fluid-lg tracking-widest">YOUR ACTIVITY</h1>
        <ul className="divide-y divide-border/60 border border-border/60 rounded-xl overflow-hidden">
          {sections.map((s) => (
            <li key={s.label} className="flex items-center justify-between px-4 py-3">
              <div className="mono text-fluid-sm tracking-widest">{s.label}</div>
              <div className="mono text-fluid-xs text-muted-foreground">{s.count}</div>
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  );
}
