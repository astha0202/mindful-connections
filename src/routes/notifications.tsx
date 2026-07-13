import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/unsaid/AppShell";
import { useUnsaid } from "@/lib/unsaid/store";
import { MindAvatar } from "@/components/unsaid/MindAvatar";
import { relativeTime } from "@/lib/unsaid/utils";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [{ title: "NOTIFICATIONS · UNSAID" }, { name: "robots", content: "noindex" }] }),
  component: NotificationsPage,
});

function NotificationsPage() {
  const { db, userById, markNotificationsRead, acceptRequest, declineRequest } = useUnsaid();
  const nav = useNavigate();

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="mono text-fluid-lg tracking-widest">NOTIFICATIONS</h1>
          <button onClick={markNotificationsRead} className="mono text-fluid-xs text-muted-foreground tracking-widest">MARK ALL READ</button>
        </div>
        <div className="flex gap-2 mono text-[10px] tracking-widest text-muted-foreground">
          {["ALL", "SOCIAL", "MESSAGES", "MIND SYNC", "AI", "REQUESTS"].map((t, i) => (
            <button key={t} className={`px-3 py-1.5 rounded-full border border-border ${i === 0 ? "bg-secondary text-foreground" : ""}`}>{t}</button>
          ))}
        </div>

        {db.followRequests.length > 0 && (
          <section className="space-y-2">
            <div className="mono text-fluid-xs text-muted-foreground tracking-widest">FOLLOW REQUESTS</div>
            {db.followRequests.map((r) => {
              const u = userById(r.from);
              return (
                <div key={r.from} className="surface rounded-lg p-3 flex items-center gap-3">
                  <MindAvatar user={u} size={36} />
                  <div className="min-w-0 flex-1">
                    <div className="mono text-fluid-sm truncate">{u?.displayName} <span className="text-muted-foreground text-fluid-xs">@{u?.username}</span></div>
                    <div className="text-fluid-xs text-muted-foreground truncate">{u?.identity}</div>
                  </div>
                  <div className="flex gap-2 mono text-[10px] tracking-widest">
                    <button onClick={() => acceptRequest(r.from)} className="bg-primary text-primary-foreground px-3 py-1.5 rounded-md">ACCEPT</button>
                    <button onClick={() => declineRequest(r.from)} className="border border-border px-3 py-1.5 rounded-md">DECLINE</button>
                  </div>
                </div>
              );
            })}
          </section>
        )}

        <ul className="divide-y divide-border/60 border border-border/60 rounded-xl overflow-hidden">
          {db.notifications.map((n) => {
            const actor = userById(n.actorId);
            return (
              <li key={n.id}>
                <button onClick={() => n.href && nav({ to: n.href })} className="w-full text-left flex items-center gap-3 p-4 hover:bg-secondary/40">
                  <MindAvatar user={actor} size={36} />
                  <div className="min-w-0 flex-1">
                    <div className="text-fluid-sm truncate">{n.text}</div>
                    <div className="text-[10px] text-muted-foreground">{relativeTime(n.createdAt)}</div>
                  </div>
                  {!n.read && <span className="w-2 h-2 rounded-full bg-primary" />}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </AppShell>
  );
}
