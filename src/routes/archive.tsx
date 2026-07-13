import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/unsaid/AppShell";
import { useUnsaid } from "@/lib/unsaid/store";
import { StreamItemView } from "@/components/unsaid/StreamItem";

export const Route = createFileRoute("/archive")({
  head: () => ({ meta: [{ title: "ARCHIVE · UNSAID" }, { name: "robots", content: "noindex" }] }),
  component: Archive,
});

function Archive() {
  const { db, me } = useUnsaid();
  const items = db.stream.filter((s) => s.authorId === me.id && s.archived);
  return (
    <AppShell>
      <div className="max-w-3xl mx-auto p-6 space-y-4">
        <h1 className="mono text-fluid-lg tracking-widest">ARCHIVE</h1>
        {items.length === 0 ? (
          <div className="text-center text-muted-foreground py-16">Nothing archived.</div>
        ) : (
          <div className="rounded-xl border border-border/60 overflow-hidden">
            {items.map((it) => <StreamItemView key={it.id} item={it} />)}
          </div>
        )}
      </div>
    </AppShell>
  );
}
