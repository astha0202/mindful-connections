import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/unsaid/AppShell";
import { useUnsaid } from "@/lib/unsaid/store";
import { MindAvatar } from "@/components/unsaid/MindAvatar";
import { DISCOVER_SECTIONS } from "@/lib/unsaid/data";
import { displayCountry } from "@/lib/unsaid/utils";
import { useState, useMemo } from "react";
import { Search } from "lucide-react";

export const Route = createFileRoute("/discover")({
  head: () => ({ meta: [{ title: "DISCOVER · UNSAID" }, { name: "description", content: "Minds like you. Minds nothing like you." }] }),
  component: Discover,
});

function Discover() {
  const { db, me, compatWithMe } = useUnsaid();
  const [q, setQ] = useState("");
  const users = useMemo(() => db.users.filter((u) => u.id !== me.id), [db.users, me.id]);

  const results = q.trim()
    ? users.filter((u) => (u.username + " " + u.displayName + " " + u.identity).toLowerCase().includes(q.toLowerCase()))
    : [];

  const likeYou = [...users].sort((a, b) => compatWithMe(b) - compatWithMe(a)).slice(0, 6);
  const nothingLike = [...users].sort((a, b) => compatWithMe(a) - compatWithMe(b)).slice(0, 6);
  const worldMinds = users.slice(0, 8);

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto p-6 space-y-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search minds, thoughts, decisions…" className="w-full bg-secondary/60 border border-border rounded-full pl-9 pr-4 py-3 outline-none text-fluid-sm" />
        </div>

        {q ? (
          <UserGrid title="RESULTS" users={results} me={me} compat={compatWithMe} />
        ) : (
          <>
            <div className="flex flex-wrap gap-2 mono text-[10px] tracking-widest text-muted-foreground">
              {DISCOVER_SECTIONS.map((s) => <span key={s} className="px-3 py-1.5 rounded-full border border-border">{s}</span>)}
            </div>
            <UserGrid title="MINDS LIKE YOU" users={likeYou} me={me} compat={compatWithMe} />
            <UserGrid title="MINDS NOTHING LIKE YOU" users={nothingLike} me={me} compat={compatWithMe} />
            <UserGrid title="MINDS FROM THE WORLD" users={worldMinds} me={me} compat={compatWithMe} />
          </>
        )}
      </div>
    </AppShell>
  );
}

function UserGrid({ title, users, compat }: { title: string; users: any[]; me: any; compat: (u: any) => number }) {
  return (
    <section>
      <div className="mono text-fluid-xs tracking-widest text-muted-foreground mb-3">{title}</div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {users.map((u) => (
          <li key={u.id}>
            <Link to="/profile/$username" params={{ username: u.username }} className="surface rounded-xl p-4 flex items-center gap-3 hover:border-primary/50 border border-transparent transition">
              <MindAvatar user={u} size={44} />
              <div className="min-w-0">
                <div className="mono text-fluid-sm truncate">{u.displayName}</div>
                <div className="text-[10px] text-muted-foreground truncate">@{u.username} · {u.identity}</div>
                <div className="text-[10px] text-muted-foreground truncate">{displayCountry(u)} · {compat(u)}% MATCH</div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
