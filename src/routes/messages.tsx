import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/unsaid/AppShell";
import { useUnsaid } from "@/lib/unsaid/store";
import { MindAvatar } from "@/components/unsaid/MindAvatar";
import { relativeTime } from "@/lib/unsaid/utils";

export const Route = createFileRoute("/messages")({
  head: () => ({ meta: [{ title: "MESSAGES · UNSAID" }, { name: "robots", content: "noindex" }] }),
  component: MessagesList,
});

function MessagesList() {
  const { db, userById, me } = useUnsaid();
  const convs = db.conversations.filter((c) => !c.isRequest);
  const reqs = db.conversations.filter((c) => c.isRequest);

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto p-6 space-y-8">
        <h1 className="mono text-fluid-lg tracking-widest">MESSAGES</h1>
        <section>
          <div className="mono text-fluid-xs tracking-widest text-muted-foreground mb-3">CONVERSATIONS</div>
          <ul className="divide-y divide-border/60 border border-border/60 rounded-xl overflow-hidden">
            {convs.map((c) => {
              const other = userById(c.participantIds.find((i) => i !== me.id));
              const last = db.messages.filter((m) => m.conversationId === c.id).sort((a, b) => b.createdAt - a.createdAt)[0];
              const unread = db.messages.filter((m) => m.conversationId === c.id && !m.read && m.senderId !== me.id).length;
              return (
                <li key={c.id}>
                  <Link to="/messages/$conversationId" params={{ conversationId: c.id }} className="flex items-center gap-3 p-4 hover:bg-secondary/40">
                    <MindAvatar user={other} size={44} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="min-w-0">
                          <div className="mono text-fluid-sm truncate">{c.isMindSync ? `MIND SYNC · ${c.mindSyncMatch}%` : other?.displayName}</div>
                          {!c.isMindSync && <div className="text-[10px] text-muted-foreground truncate">@{other?.username} · {other?.identity}</div>}
                        </div>
                        <div className="mono text-[10px] text-muted-foreground">{relativeTime(c.lastMessageAt)}</div>
                      </div>
                      <div className="text-fluid-xs text-muted-foreground truncate mt-1">{last?.unsent ? "MESSAGE UNAVAILABLE" : last?.text}</div>
                    </div>
                    {unread > 0 && <span className="mono text-[10px] rounded-full bg-primary text-primary-foreground px-1.5">{unread}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
        {reqs.length > 0 && (
          <section>
            <div className="mono text-fluid-xs tracking-widest text-muted-foreground mb-3">REQUESTS</div>
            <ul className="space-y-2">
              {reqs.map((c) => {
                const other = userById(c.participantIds.find((i) => i !== me.id));
                const last = db.messages.filter((m) => m.conversationId === c.id).sort((a, b) => b.createdAt - a.createdAt)[0];
                return (
                  <li key={c.id} className="surface rounded-lg p-4 flex items-center gap-3">
                    <MindAvatar user={other} size={40} />
                    <div className="min-w-0 flex-1">
                      <div className="mono text-fluid-sm truncate">{other?.displayName} <span className="text-muted-foreground text-fluid-xs">@{other?.username}</span></div>
                      <div className="text-fluid-xs text-muted-foreground truncate">{last?.text}</div>
                    </div>
                    <div className="flex gap-2 mono text-[10px] tracking-widest">
                      <Link to="/messages/$conversationId" params={{ conversationId: c.id }} className="bg-primary text-primary-foreground px-3 py-1.5 rounded-md">ACCEPT</Link>
                      <button className="border border-border px-3 py-1.5 rounded-md">DELETE</button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>
    </AppShell>
  );
}
