import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/unsaid/AppShell";
import { useUnsaid } from "@/lib/unsaid/store";
import { StreamItemView } from "@/components/unsaid/StreamItem";
import { useState } from "react";

export const Route = createFileRoute("/saved")({
  head: () => ({ meta: [{ title: "SAVED · UNSAID" }, { name: "robots", content: "noindex" }] }),
  component: SavedPage,
});

function SavedPage() {
  const { db } = useUnsaid();
  const [col, setCol] = useState("col_all");
  const collection = db.collections.find((c) => c.id === col)!;
  const items = db.stream.filter((s) => (col === "col_all" ? db.saved.includes(s.id) : collection.itemIds.includes(s.id)));

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto p-6 space-y-4">
        <h1 className="mono text-fluid-lg tracking-widest">SAVED</h1>
        <div className="flex flex-wrap gap-2 mono text-[10px] tracking-widest">
          {db.collections.map((c) => (
            <button key={c.id} onClick={() => setCol(c.id)} className={`px-3 py-1.5 rounded-full border border-border ${col === c.id ? "bg-primary text-primary-foreground border-primary" : ""}`}>{c.name}</button>
          ))}
          <button className="px-3 py-1.5 rounded-full border border-dashed border-border text-muted-foreground">+ NEW COLLECTION</button>
        </div>
        {items.length === 0 ? (
          <div className="text-center text-muted-foreground py-16">Nothing saved yet.</div>
        ) : (
          <div className="rounded-xl border border-border/60 overflow-hidden max-h-[75vh] overflow-y-scroll snap-y snap-mandatory no-scrollbar">
            {items.map((it) => <StreamItemView key={it.id} item={it} />)}
          </div>
        )}
      </div>
    </AppShell>
  );
}
