import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/unsaid/AppShell";
import { useUnsaid } from "@/lib/unsaid/store";
import { MindAvatar } from "@/components/unsaid/MindAvatar";
import { MindprintChart } from "@/components/unsaid/MindprintChart";
import { compatibility } from "@/lib/unsaid/utils";

export const Route = createFileRoute("/collisions")({
  head: () => ({ meta: [{ title: "COLLISIONS · UNSAID" }, { name: "description", content: "Minds that disagree with yours the most." }] }),
  component: Collisions,
});

function Collisions() {
  const { db, me } = useUnsaid();
  const others = db.users.filter((u) => u.id !== me.id);
  const collisions = [...others].sort((a, b) => compatibility(me.traits, a.traits) - compatibility(me.traits, b.traits)).slice(0, 3);

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto p-6 space-y-6">
        <div>
          <h1 className="mono text-fluid-lg tracking-widest">PERSONALITY COLLISIONS</h1>
          <p className="text-muted-foreground text-fluid-sm">Minds that make you interesting by disagreeing with you.</p>
        </div>
        {collisions.map((u) => {
          const c = compatibility(me.traits, u.traits);
          return (
            <div key={u.id} className="surface rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <MindAvatar user={u} size={48} />
                  <div className="min-w-0">
                    <div className="mono text-fluid-sm truncate">{u.displayName}</div>
                    <div className="text-[10px] text-muted-foreground truncate">@{u.username} · {u.identity}</div>
                  </div>
                </div>
                <div className="mono text-destructive text-fluid-sm">DISAGREE {100 - c}%</div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><div className="mono text-fluid-xs text-muted-foreground tracking-widest mb-2">YOU</div><MindprintChart traits={me.traits} compact /></div>
                <div><div className="mono text-fluid-xs text-muted-foreground tracking-widest mb-2">THEM</div><MindprintChart traits={u.traits} compact /></div>
              </div>
              <Link to="/profile/$username" params={{ username: u.username }} className="mono text-[10px] tracking-widest text-primary">OPEN PROFILE →</Link>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
