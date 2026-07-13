import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useUnsaid } from "@/lib/unsaid/store";
import { Brand } from "@/components/unsaid/Brand";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "LOG IN · UNSAID" }, { name: "robots", content: "noindex" }] }),
  component: LoginPage,
});

function LoginPage() {
  const { login } = useUnsaid();
  const nav = useNavigate();
  const [u, setU] = useState("asthethinks");
  const [p, setP] = useState("password");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = login(u.trim(), p);
    if (!res.ok) return setErr(res.error!);
    nav({ to: "/world" });
  };

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8"><Brand size="md" /></div>
        <form onSubmit={submit} className="surface rounded-2xl p-6 space-y-4">
          <Field label="USERNAME OR EMAIL"><input value={u} onChange={(e) => setU(e.target.value)} className="input" autoComplete="username" /></Field>
          <Field label="PASSWORD">
            <div className="relative">
              <input type={show ? "text" : "password"} value={p} onChange={(e) => setP(e.target.value)} className="input pr-14" autoComplete="current-password" />
              <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 mono text-[10px] tracking-widest text-muted-foreground">{show ? "HIDE" : "SHOW"}</button>
            </div>
          </Field>
          <label className="flex items-center gap-2 mono text-fluid-xs text-muted-foreground">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> REMEMBER ME
          </label>
          {err && <div className="mono text-fluid-xs text-destructive">{err}</div>}
          <button className="w-full mono text-fluid-xs tracking-[0.3em] bg-primary text-primary-foreground py-3 rounded-md">WELCOME BACK →</button>
          <div className="flex justify-between mono text-[10px] text-muted-foreground">
            <button type="button" onClick={() => alert("CHECK YOUR INBOX.\nA way back into your mind has been sent.")}>FORGOT PASSWORD</button>
            <Link to="/signup">CREATE ACCOUNT</Link>
          </div>
        </form>
      </div>
      <style>{`.input { width:100%; background: var(--color-secondary); border:1px solid var(--color-border); border-radius: 6px; padding: 10px 12px; font-size: 14px; outline:none; }
        .input:focus { border-color: var(--color-primary); }`}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="mono text-[10px] tracking-[0.25em] text-muted-foreground mb-1">{label}</div>
      {children}
    </label>
  );
}
