import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/unsaid/AppShell";
import { StreamItemView } from "@/components/unsaid/StreamItem";
import { useUnsaid } from "@/lib/unsaid/store";
import { compatibility } from "@/lib/unsaid/utils";

export const Route = createFileRoute("/for-your-mind")({
  head: () => ({ meta: [{ title: "FOR YOUR MIND · UNSAID" }, { name: "description", content: "A cardless stream personalized to how you actually think." }] }),
  component: FYM,
});

function FYM() {
  const { db, me, userById } = useUnsaid();
  // rank by compatibility of author + freshness; interleave observations
  const ranked = [...db.stream].filter((s) => !s.archived).sort((a, b) => {
    const ua = userById(a.authorId), ub = userById(b.authorId);
    const ca = ua ? compatibility(me.traits, ua.traits) : 40;
    const cb = ub ? compatibility(me.traits, ub.traits) : 40;
    return (cb * 0.6 + b.createdAt / 1e10) - (ca * 0.6 + a.createdAt / 1e10);
  });
  return (
    <AppShell>
      <div className="h-[calc(100dvh-108px)] lg:h-[100dvh] overflow-y-scroll snap-y snap-mandatory no-scrollbar">
        {ranked.map((it) => <StreamItemView key={it.id} item={it} />)}
      </div>
    </AppShell>
  );
}
