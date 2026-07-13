import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/unsaid/AppShell";
import { useUnsaid } from "@/lib/unsaid/store";
import { useState } from "react";

export const Route = createFileRoute("/create")({
  head: () => ({ meta: [{ title: "DROP · UNSAID" }, { name: "description", content: "What are you not saying?" }] }),
  component: CreatePage,
});

const KINDS = [
  { id: "thought", label: "THOUGHT" },
  { id: "post", label: "POST" },
  { id: "question", label: "QUESTION" },
  { id: "decision", label: "DECISION" },
  { id: "mind-drop", label: "MIND DROP" },
] as const;

const VIS = [
  { id: "public", label: "PUBLIC" },
  { id: "followers", label: "FOLLOWERS" },
  { id: "close", label: "CLOSE MINDS" },
  { id: "only-me", label: "ONLY ME" },
] as const;

function CreatePage() {
  const { createPost } = useUnsaid();
  const [kind, setKind] = useState<(typeof KINDS)[number]["id"]>("thought");
  const [text, setText] = useState("");
  const [visibility, setVisibility] = useState<(typeof VIS)[number]["id"]>("public");
  const [a, setA] = useState(""); const [b, setB] = useState("");
  const [published, setPublished] = useState<string | null>(null);

  const submit = () => {
    if (!text.trim()) return;
    const item = createPost({ kind, text: text.trim(), visibility, optionA: kind === "decision" ? a : undefined, optionB: kind === "decision" ? b : undefined });
    setPublished(item.id); setText(""); setA(""); setB("");
  };

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto p-6 space-y-5">
        <h1 className="mono text-fluid-2xl tracking-widest">WHAT ARE YOU NOT SAYING?</h1>
        <div className="flex flex-wrap gap-2 mono text-[10px] tracking-widest">
          {KINDS.map((k) => (
            <button key={k.id} onClick={() => setKind(k.id)} className={`px-3 py-1.5 rounded-full border border-border ${kind === k.id ? "bg-primary text-primary-foreground border-primary" : ""}`}>{k.label}</button>
          ))}
        </div>
        <textarea value={text} onChange={(e) => setText(e.target.value.slice(0, 600))} placeholder="Say it here first." rows={6} className="w-full bg-secondary/50 border border-border rounded-xl p-4 text-fluid-base outline-none" />
        <div className="text-fluid-xs text-muted-foreground text-right mono">{text.length}/600</div>
        {kind === "decision" && (
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="OPTION A" value={a} onChange={(e) => setA(e.target.value)} className="bg-secondary/50 border border-border rounded-md px-3 py-2 mono text-fluid-sm tracking-widest" />
            <input placeholder="OPTION B" value={b} onChange={(e) => setB(e.target.value)} className="bg-secondary/50 border border-border rounded-md px-3 py-2 mono text-fluid-sm tracking-widest" />
          </div>
        )}
        <div className="flex flex-wrap items-center gap-2 mono text-[10px] tracking-widest">
          <span className="text-muted-foreground">VISIBILITY:</span>
          {VIS.map((v) => (
            <button key={v.id} onClick={() => setVisibility(v.id)} className={`px-2.5 py-1 rounded-full border border-border ${visibility === v.id ? "bg-secondary text-foreground" : "text-muted-foreground"}`}>{v.label}</button>
          ))}
        </div>
        <div className="flex gap-2 mono text-[10px] tracking-widest">
          <button onClick={submit} className="bg-primary text-primary-foreground px-4 py-2 rounded-md">PUBLISH</button>
          <button onClick={() => setText("")} className="border border-border px-4 py-2 rounded-md">SAVE DRAFT</button>
        </div>
        {published && <div className="mono text-fluid-xs text-primary">DROPPED. Someone will feel this.</div>}
      </div>
    </AppShell>
  );
}
