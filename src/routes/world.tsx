import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/unsaid/AppShell";
import { StreamItemView } from "@/components/unsaid/StreamItem";
import { useUnsaid } from "@/lib/unsaid/store";

export const Route = createFileRoute("/world")({
  head: () => ({ meta: [{ title: "WORLD · UNSAID" }, { name: "description", content: "One thought. One decision. One human mind. One screen at a time." }] }),
  component: WorldFeed,
});

function WorldFeed() {
  const { db } = useUnsaid();
  const items = db.stream.filter((s) => !s.archived);
  return (
    <AppShell>
      <div className="h-[calc(100dvh-108px)] lg:h-[100dvh] overflow-y-scroll snap-y snap-mandatory no-scrollbar">
        {items.map((it) => <StreamItemView key={it.id} item={it} />)}
      </div>
    </AppShell>
  );
}
