import { createFileRoute, Link } from "@tanstack/react-router";
import { useUnsaid } from "@/lib/unsaid/store";
import { Brand } from "@/components/unsaid/Brand";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UNSAID — The internet inside your head." },
      { name: "description", content: "AI is learning the things you never say. Someone, somewhere, thinks like you." },
    ],
  }),
  component: Landing,
});

function Landing() {
  const { db } = useUnsaid();
  const [pct, setPct] = useState(0);
  useEffect(() => {
    let raf = 0;
    const tick = () => { setPct((p) => (p < db.aiUnderstanding ? p + 1 : p)); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [db.aiUnderstanding]);

  return (
    <div className="min-h-[100dvh] relative flex flex-col">
      <header className="flex items-center justify-between px-6 py-5">
        <Brand size="md" />
        <nav className="flex items-center gap-4 mono text-fluid-xs tracking-widest text-muted-foreground">
          <Link to="/login" className="hover:text-foreground">LOG IN</Link>
          <Link to="/signup" className="hover:text-foreground">SIGN UP</Link>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-12 py-16">
        <div className="flex flex-col items-center gap-6 max-w-4xl">
          <h1 className="text-fluid-hero font-semibold text-glow leading-[0.95]">
            THE INTERNET<br />INSIDE YOUR HEAD.
          </h1>
          <p className="text-fluid-lg text-muted-foreground italic">"Someone, somewhere, thinks like you."</p>
          <p className="text-fluid-base text-foreground/70 max-w-2xl">AI is learning the things you never say.</p>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="mono text-fluid-xs tracking-[0.3em] text-muted-foreground">{pct}% OF YOUR MIND UNDERSTOOD</div>
          <div className="w-64 h-[3px] bg-secondary/60 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-glow transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="flex flex-col items-center gap-3">
          <Link to="/decide" className="mono tracking-[0.3em] text-fluid-sm bg-foreground text-background px-8 py-4 rounded-full glow-violet hover:scale-[1.02] transition">
            LET IT IN
          </Link>
          <div className="mono text-fluid-xs text-muted-foreground tracking-widest">Say nothing. Just decide.</div>
        </div>
      </main>

      <footer className="p-6 flex items-center justify-between mono text-fluid-xs tracking-widest text-muted-foreground">
        <span>© UNSAID</span>
        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" /> 42,891 MINDS ONLINE</span>
      </footer>
    </div>
  );
}
