import { Link, useRouterState } from "@tanstack/react-router";
import { useUnsaid } from "@/lib/unsaid/store";
import { LIVE_ACTIVITY, WORLD_MOODS } from "@/lib/unsaid/data";
import { MindAvatar } from "./MindAvatar";
import { Brand } from "./Brand";
import { Home, Globe2, Brain, Zap, Compass, Plus, Users2, Radio, MessageSquare, Bell, User, Settings, Search } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";

const NAV = [
  { to: "/", label: "UNSAID", icon: Home },
  { to: "/world", label: "WORLD", icon: Globe2 },
  { to: "/for-your-mind", label: "FOR YOUR MIND", icon: Brain },
  { to: "/decide", label: "DECIDE", icon: Zap },
  { to: "/discover", label: "DISCOVER", icon: Compass },
  { to: "/create", label: "DROP A THOUGHT", icon: Plus },
  { to: "/collisions", label: "COLLISIONS", icon: Users2 },
  { to: "/mind-sync", label: "MIND SYNC", icon: Radio },
  { to: "/messages", label: "MESSAGES", icon: MessageSquare },
  { to: "/notifications", label: "NOTIFICATIONS", icon: Bell },
  { to: "/me", label: "MY PROFILE", icon: User },
  { to: "/settings", label: "SETTINGS", icon: Settings },
] as const;

const BOTTOM = [
  { to: "/world", label: "WORLD", icon: Globe2 },
  { to: "/decide", label: "DECIDE", icon: Zap },
  { to: "/create", label: "DROP", icon: Plus },
  { to: "/collisions", label: "COLLISIONS", icon: Users2 },
  { to: "/me", label: "ME", icon: User },
] as const;

function useLiveNumber(base: number, jitter: number, intervalMs = 3200) {
  const [n, setN] = useState(base);
  useEffect(() => {
    const t = setInterval(() => setN(base + Math.floor(Math.random() * jitter)), intervalMs);
    return () => clearInterval(t);
  }, [base, jitter, intervalMs]);
  return n;
}

export function AppShell({
  children,
  right,
  hideChrome,
}: {
  children: ReactNode;
  right?: ReactNode;
  hideChrome?: boolean;
}) {
  const { me, db } = useUnsaid();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const online = useLiveNumber(42891, 250);
  const unreadNotifs = db.notifications.filter((n) => !n.read).length;

  if (hideChrome) return <>{children}</>;

  return (
    <div className="min-h-[100dvh] grid lg:grid-cols-[260px_minmax(0,1fr)_320px] xl:grid-cols-[280px_minmax(0,1fr)_360px]">
      {/* LEFT SIDEBAR */}
      <aside className="hidden lg:flex flex-col gap-1 border-r border-border/50 p-4 sticky top-0 h-[100dvh] overflow-y-auto no-scrollbar">
        <div className="px-2 py-3"><Brand size="md" /></div>
        <nav className="flex flex-col gap-0.5 mt-2">
          {NAV.map((n) => {
            const active = n.to === "/" ? path === "/" : path.startsWith(n.to);
            const Icon = n.icon;
            return (
              <Link
                key={n.to}
                to={n.to}
                className={`group flex items-center gap-3 px-3 py-2.5 rounded-md mono text-fluid-xs tracking-widest transition ${
                  active ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                }`}
              >
                <Icon size={16} strokeWidth={1.5} className="shrink-0" />
                <span className="truncate">{n.label}</span>
                {n.to === "/notifications" && unreadNotifs > 0 && (
                  <span className="ml-auto text-[10px] rounded-full bg-destructive/80 text-destructive-foreground px-1.5">
                    {unreadNotifs}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto pt-4 border-t border-border/50 text-fluid-xs mono text-muted-foreground flex items-center gap-2 px-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
          <span>{online.toLocaleString()} MINDS ONLINE</span>
        </div>
        <div className="flex items-center gap-2 px-2 py-3 mt-2">
          <MindAvatar user={me} size={28} />
          <div className="min-w-0">
            <div className="mono text-fluid-xs truncate">{me.displayName}</div>
            <div className="text-[10px] text-muted-foreground truncate">@{me.username}</div>
          </div>
        </div>
      </aside>

      {/* CENTER */}
      <main className="min-w-0 min-h-[100dvh] flex flex-col">
        {/* Mobile top bar */}
        <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 border-b border-border/60 backdrop-blur bg-background/70">
          <Brand size="sm" />
          <div className="flex items-center gap-3 text-muted-foreground">
            <Link to="/discover" aria-label="Search"><Search size={18} /></Link>
            <Link to="/notifications" aria-label="Notifications" className="relative">
              <Bell size={18} />
              {unreadNotifs > 0 && <span className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-destructive" />}
            </Link>
            <Link to="/messages" aria-label="Messages"><MessageSquare size={18} /></Link>
          </div>
        </header>
        <div className="flex-1 min-h-0">{children}</div>
        {/* Mobile bottom nav */}
        <nav className="lg:hidden sticky bottom-0 z-40 grid grid-cols-5 border-t border-border/60 bg-background/85 backdrop-blur">
          {BOTTOM.map((n) => {
            const active = path.startsWith(n.to);
            const Icon = n.icon;
            return (
              <Link key={n.to} to={n.to} className={`flex flex-col items-center justify-center gap-1 py-2 text-[10px] mono tracking-widest ${active ? "text-foreground" : "text-muted-foreground"}`}>
                <Icon size={18} strokeWidth={1.5} />
                <span>{n.label}</span>
              </Link>
            );
          })}
        </nav>
      </main>

      {/* RIGHT CONTEXT */}
      <aside className="hidden lg:block border-l border-border/50 p-4 sticky top-0 h-[100dvh] overflow-y-auto no-scrollbar">
        {right ?? <DefaultRightPanel />}
      </aside>
    </div>
  );
}

function DefaultRightPanel() {
  const { me } = useUnsaid();
  return (
    <div className="flex flex-col gap-8">
      <section>
        <h3 className="mono text-fluid-xs text-muted-foreground tracking-widest mb-3">THE WORLD RIGHT NOW</h3>
        <ul className="space-y-2">
          {WORLD_MOODS.map((w) => (
            <li key={w.country} className="flex items-center justify-between text-fluid-sm">
              <span className="flex items-center gap-2"><span>{w.flag}</span><span className="mono">{w.country}</span></span>
              <span className="mono text-muted-foreground">{w.mood}</span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h3 className="mono text-fluid-xs text-muted-foreground tracking-widest mb-3">LIVE MIND ACTIVITY</h3>
        <ul className="space-y-3">
          {LIVE_ACTIVITY.map((a) => (
            <li key={a} className="text-fluid-sm text-foreground/85 italic leading-snug">"{a}"</li>
          ))}
        </ul>
      </section>
      <section>
        <h3 className="mono text-fluid-xs text-muted-foreground tracking-widest mb-3">YOUR MINDPRINT</h3>
        <div className="space-y-2 text-fluid-sm">
          <Row label="AI UNDERSTANDING" value={`${me.aiUnderstanding}%`} />
          <Row label="CURRENT CLOSEST MATCH" value="91%" />
          <div className="text-foreground mono">THE BEAUTIFUL PROBLEM 🇧🇷</div>
        </div>
      </section>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="mono text-fluid-xs text-muted-foreground tracking-widest">{label}</span>
      <span className="mono">{value}</span>
    </div>
  );
}
