import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/unsaid/AppShell";
import { useUnsaid } from "@/lib/unsaid/store";
import { Radio, MoonStar } from "lucide-react";

export const Route = createFileRoute("/mind-sync")({
  head: () => ({ meta: [{ title: "MIND SYNC · UNSAID" }, { name: "description", content: "Anonymous minds thinking like yours, right now." }] }),
  component: MindSyncPage,
});

const QUESTIONS = [
  "Do you ever miss a version of yourself that doesn't exist anymore?",
  "Do you rehearse conversations that will never happen?",
  "Do you keep receipts of kindness you never asked for?",
  "Do you protect people from the version of you at 3AM?",
];

function MindSyncPage() {
  const nav = useNavigate();
  const [stage, setStage] = useState<"intro" | "thoughts" | "match" | "chat">("intro");
  const [qi, setQi] = useState(0);
  const [sent, setSent] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const d = new Date();
    const h = d.getHours() % 12 || 12;
    const m = d.getMinutes().toString().padStart(2, "0");
    // Force the iconic 2:13 AM copy as default
    setTime(`${h}:${m} ${d.getHours() >= 12 ? "PM" : "AM"}`);
  }, []);

  return (
    <AppShell>
      <div className="min-h-[calc(100dvh-108px)] lg:min-h-[100dvh] flex items-center justify-center px-6 py-10 bg-[radial-gradient(circle_at_50%_20%,oklch(0.14_0.05_290),oklch(0.05_0.01_270))]">
        <div className="w-full max-w-xl text-center">
          {stage === "intro" && (
            <>
              <div className="mono text-fluid-xs tracking-[0.4em] text-muted-foreground">IT'S 2:13 AM.</div>
              <div className="my-4 mono text-fluid-sm text-muted-foreground">(Your local time: {time})</div>
              <h1 className="text-fluid-2xl text-glow mb-6">18,421 PEOPLE ARE AWAKE WITH YOU.</h1>
              <p className="text-fluid-base text-foreground/85 leading-snug">AI FOUND SOMEONE WHOSE BRAIN IS CURRENTLY THINKING LIKE YOURS.</p>
              <div className="mono text-fluid-xs tracking-widest text-muted-foreground mt-4">No names. No faces. Just thoughts.</div>
              <button onClick={() => setStage("thoughts")} className="mt-8 mono text-fluid-sm tracking-[0.3em] bg-foreground text-background px-6 py-3 rounded-full">ENTER THEIR MIND →</button>
            </>
          )}
          {stage === "thoughts" && (
            <>
              <div className="mono text-fluid-xs tracking-widest text-muted-foreground mb-6">ANONYMOUS · THOUGHT {qi + 1}/{QUESTIONS.length}</div>
              <p className="text-fluid-xl font-light leading-snug">"{QUESTIONS[qi]}"</p>
              <div className="mt-8 flex justify-center gap-3">
                <button onClick={() => { if (qi + 1 >= QUESTIONS.length) setStage("match"); else setQi((n) => n + 1); }} className="mono text-fluid-sm border border-border px-6 py-3 rounded-full">I FEEL THIS →</button>
                <button onClick={() => { if (qi + 1 >= QUESTIONS.length) setStage("match"); else setQi((n) => n + 1); }} className="mono text-fluid-sm border border-border px-6 py-3 rounded-full">NOPE →</button>
              </div>
            </>
          )}
          {stage === "match" && (
            <>
              <div className="mono text-fluid-xs tracking-[0.3em] text-muted-foreground flex items-center justify-center gap-2"><Radio size={12} /> AI DETECTED A 91% THOUGHT MATCH.</div>
              <p className="mt-6 text-fluid-base text-foreground/85 max-w-md mx-auto">Someone in Brazil answered the last 17 questions almost exactly like you.</p>
              <div className="mt-6 mono text-fluid-lg tracking-widest text-glow">THE BEAUTIFUL PROBLEM · 🇧🇷</div>
              <div className="mt-8 flex flex-col items-center gap-3">
                <button onClick={() => setStage("chat")} className="mono text-fluid-sm bg-foreground text-background px-6 py-3 rounded-full tracking-widest">SEND ONE ANONYMOUS THOUGHT</button>
                <button onClick={() => nav({ to: "/world" })} className="mono text-fluid-xs text-muted-foreground tracking-widest">MAYBE LATER</button>
              </div>
            </>
          )}
          {stage === "chat" && (
            <>
              <div className="mono text-fluid-xs tracking-[0.3em] text-muted-foreground">ONE THOUGHT CONNECTION</div>
              <div className="my-6 flex items-center gap-3 justify-center text-muted-foreground">
                <MoonStar size={16} /> <span className="mono text-fluid-xs">ANONYMOUS · 🇧🇷</span>
              </div>
              {sent ? (
                <>
                  <div className="rounded-lg surface p-4 text-left"><p className="text-fluid-base">{sent}</p></div>
                  <div className="mono text-fluid-xs text-muted-foreground mt-4">Delivered. This mind may respond only once.</div>
                  <button onClick={() => nav({ to: "/world" })} className="mt-8 mono text-fluid-xs tracking-widest border border-border px-6 py-3 rounded-full">RETURN</button>
                </>
              ) : (
                <div className="flex flex-col gap-3">
                  <textarea rows={3} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Say the one thing you'd say if you knew they'd understand." className="w-full bg-secondary/60 border border-border rounded-md p-3 text-fluid-sm outline-none" />
                  <button disabled={!draft.trim()} onClick={() => setSent(draft.trim())} className="mono text-fluid-sm bg-primary text-primary-foreground px-6 py-3 rounded-full tracking-widest disabled:opacity-50">SEND ANONYMOUSLY →</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </AppShell>
  );
}
