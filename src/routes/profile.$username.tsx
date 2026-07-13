import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/unsaid/AppShell";
import { useUnsaid } from "@/lib/unsaid/store";
import { MindAvatar } from "@/components/unsaid/MindAvatar";
import { MindprintChart } from "@/components/unsaid/MindprintChart";
import { displayCountry } from "@/lib/unsaid/utils";
import { StreamItemView } from "@/components/unsaid/StreamItem";
import { useState } from "react";

export const Route = createFileRoute("/profile/$username")({
  head: ({ params }) => ({
    meta: [
      { title: `@${params.username} · UNSAID` },
      { name: "description", content: "A mind on UNSAID." },
    ],
  }),
  component: Profile,
});

const TABS = ["POSTS", "THOUGHTS", "DECISIONS", "MINDPRINT"] as const;

function Profile() {
  const { username } = Route.useParams();
  const { userByUsername, me, db, compatWithMe, toggleFollow } = useUnsaid();
  const user = userByUsername(username);
  const [tab, setTab] = useState<(typeof TABS)[number]>("POSTS");

  if (!user) return <AppShell><div className="p-10 text-center text-muted-foreground">MIND NOT FOUND.</div></AppShell>;
  const isMe = user.id === me.id;
  const isFollowing = me.followingIds.includes(user.id);
  const isPrivateAndBlocked = user.isPrivate && !isMe && !isFollowing;

  const items = db.stream.filter((s) => s.authorId === user.id && !s.archived);
  const filtered = tab === "POSTS" ? items : tab === "THOUGHTS" ? items.filter((i) => i.kind === "thought" || i.kind === "mind-drop") : tab === "DECISIONS" ? items.filter((i) => i.kind === "decision" || i.kind === "question") : [];

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto p-6 space-y-6">
        <header className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 sm:gap-6">
          <MindAvatar user={user} size={96} />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="mono text-fluid-lg truncate">{user.displayName}</h1>
              <span className="text-fluid-xs text-muted-foreground">@{user.username}</span>
            </div>
            <div className="mono text-fluid-xs text-muted-foreground tracking-widest mt-1">{user.identity} · {displayCountry(user)}</div>
            {user.bio && <p className="text-fluid-sm mt-2 whitespace-pre-line">{user.bio}</p>}
            <div className="flex flex-wrap items-center gap-4 mt-3 mono text-fluid-xs text-muted-foreground">
              <span>AI UNDERSTANDS — {user.aiUnderstanding}%</span>
              {!isMe && <span className="text-glow text-primary">{compatWithMe(user)}% THINKS LIKE YOU</span>}
            </div>
            <div className="flex gap-2 mt-4 flex-wrap mono text-[10px] tracking-widest">
              {isMe ? (
                <>
                  <Link to="/settings" className="border border-border px-3 py-1.5 rounded-md">EDIT PROFILE</Link>
                  <Link to="/saved" className="border border-border px-3 py-1.5 rounded-md">SAVED</Link>
                  <Link to="/archive" className="border border-border px-3 py-1.5 rounded-md">ARCHIVE</Link>
                  <Link to="/activity" className="border border-border px-3 py-1.5 rounded-md">YOUR ACTIVITY</Link>
                  <Link to="/brain-wrapped" className="border border-border px-3 py-1.5 rounded-md">BRAIN WRAPPED</Link>
                  <Link to="/mindprint-history" className="border border-border px-3 py-1.5 rounded-md">MINDPRINT HISTORY</Link>
                </>
              ) : (
                <>
                  <button onClick={() => toggleFollow(user.id)} className="bg-primary text-primary-foreground px-3 py-1.5 rounded-md">
                    {isFollowing ? "UNFOLLOW" : user.isPrivate ? "REQUEST TO FOLLOW" : "FOLLOW"}
                  </button>
                  <Link to="/messages" className="border border-border px-3 py-1.5 rounded-md">MESSAGE</Link>
                  <Link to="/collisions" className="border border-border px-3 py-1.5 rounded-md">COMPARE MINDS</Link>
                  <button className="border border-border px-3 py-1.5 rounded-md">SHARE PROFILE</button>
                  <button className="border border-border px-3 py-1.5 rounded-md">MUTE</button>
                  <button className="border border-border px-3 py-1.5 rounded-md">RESTRICT</button>
                  <button className="border border-border px-3 py-1.5 rounded-md">BLOCK</button>
                  <button className="border border-border px-3 py-1.5 rounded-md">REPORT</button>
                </>
              )}
            </div>
          </div>
        </header>

        <div className="grid grid-cols-4 border-y border-border/60 divide-x divide-border/40">
          <Stat label="POSTS" value={items.length} />
          <Stat label="FOLLOWERS" value={user.followerIds.length} />
          <Stat label="FOLLOWING" value={user.followingIds.length} />
          <Stat label="DECISIONS" value={isMe ? db.decisionsAnswered.length : 128} />
        </div>

        {isPrivateAndBlocked ? (
          <div className="text-center py-16 space-y-2">
            <div className="mono text-fluid-lg tracking-widest">THIS MIND IS PRIVATE.</div>
            <p className="text-muted-foreground">They decide who enters.</p>
            <button onClick={() => toggleFollow(user.id)} className="mt-4 mono text-fluid-xs tracking-widest bg-primary text-primary-foreground px-4 py-2 rounded-md">REQUEST TO FOLLOW</button>
          </div>
        ) : (
          <>
            <div className="flex gap-1 mono text-[10px] tracking-widest">
              {TABS.map((t) => (
                <button key={t} onClick={() => setTab(t)} className={`px-3 py-2 rounded-md ${tab === t ? "bg-secondary text-foreground" : "text-muted-foreground"}`}>{t}</button>
              ))}
            </div>
            {tab === "MINDPRINT" ? (
              <div className="surface rounded-xl p-5">
                <MindprintChart traits={user.traits} />
                <div className="mt-6 space-y-1 mono text-fluid-xs text-muted-foreground tracking-widest">
                  <div>MOST SIMILAR TO: BRAZIL 🇧🇷</div>
                  <div>MOST DIFFERENT FROM: JAPAN 🇯🇵</div>
                  <div>AGREEMENT WITH HUMANITY: 73%</div>
                  <div>RAREST OPINION: "I would forgive before an apology."</div>
                  <div className="text-primary">CURRENT MIND DRIFT: +8% MORE CHAOTIC · -14% LESS TRUSTING</div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-border/60 overflow-hidden">
                {filtered.length === 0 ? (
                  <div className="p-10 text-center text-muted-foreground">Nothing here yet.</div>
                ) : (
                  <div className="max-h-[70vh] overflow-y-scroll snap-y snap-mandatory no-scrollbar">
                    {filtered.map((it) => <StreamItemView key={it.id} item={it} />)}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </AppShell>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col items-center py-3">
      <div className="mono text-fluid-sm">{value.toLocaleString()}</div>
      <div className="mono text-[10px] tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}
