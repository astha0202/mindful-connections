import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useUnsaid } from "@/lib/unsaid/store";
import { Brand } from "@/components/unsaid/Brand";
import { COUNTRIES } from "@/lib/unsaid/data";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "SIGN UP · UNSAID" }, { name: "robots", content: "noindex" }] }),
  component: Signup,
});

function Signup() {
  const { signup, db } = useUnsaid();
  const nav = useNavigate();
  const [form, setForm] = useState({
    username: "", displayName: "", email: "", password: "", confirm: "",
    country: "India", countryFlag: "🇮🇳", bio: "", isPrivate: false, terms: false, privacy: false,
  });
  const [avatar, setAvatar] = useState<string | undefined>();
  const [show, setShow] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const taken = useMemo(() => db.users.some((u) => u.username === form.username.toLowerCase()), [form.username, db.users]);
  const valid = /^[a-z0-9._]{3,30}$/.test(form.username.toLowerCase());

  const onFile = (f?: File) => {
    if (!f) return;
    const r = new FileReader(); r.onload = () => setAvatar(r.result as string); r.readAsDataURL(f);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.terms || !form.privacy) return setErr("Accept terms and privacy.");
    if (form.password.length < 6) return setErr("Password too short.");
    if (form.password !== form.confirm) return setErr("Passwords don't match.");
    if (!valid || taken) return setErr("Choose a valid, available username.");
    const res = signup({ ...form, avatarUrl: avatar });
    if (!res.ok) return setErr(res.error!);
    nav({ to: "/world" });
  };

  return (
    <div className="min-h-[100dvh] flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-lg">
        <div className="text-center mb-6"><Brand size="md" /></div>
        <div className="text-center mono text-fluid-xs tracking-widest text-muted-foreground mb-4">SAVE MY MIND</div>
        <form onSubmit={submit} className="surface rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-4">
            <label className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center overflow-hidden border border-border cursor-pointer">
              {avatar ? <img src={avatar} className="w-full h-full object-cover" alt="" /> : <span className="mono text-[10px] text-muted-foreground">+ PHOTO</span>}
              <input type="file" accept="image/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />
            </label>
            <div className="text-fluid-xs text-muted-foreground">Upload JPG/PNG/WEBP. Or a Mindprint Avatar will be generated for you.</div>
          </div>

          <Row2>
            <Field label="DISPLAY NAME"><input className="input" value={form.displayName} onChange={(e) => setForm({ ...form, displayName: e.target.value })} /></Field>
            <Field label="USERNAME">
              <input className="input" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value.toLowerCase() })} />
              {form.username && <div className={`mono text-[10px] mt-1 ${valid && !taken ? "text-emerald-400" : "text-destructive"}`}>{taken ? "TAKEN" : valid ? "AVAILABLE" : "3–30 chars, a–z 0–9 . _"}</div>}
            </Field>
          </Row2>
          <Field label="EMAIL"><input type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></Field>
          <Row2>
            <Field label="PASSWORD">
              <div className="relative">
                <input type={show ? "text" : "password"} className="input pr-14" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 mono text-[10px] text-muted-foreground" onClick={() => setShow((v) => !v)}>{show ? "HIDE" : "SHOW"}</button>
              </div>
            </Field>
            <Field label="CONFIRM"><input type={show ? "text" : "password"} className="input" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} required /></Field>
          </Row2>
          <Field label="COUNTRY">
            <select className="input" value={form.country} onChange={(e) => {
              const c = COUNTRIES.find((x) => x.name === e.target.value)!;
              setForm({ ...form, country: c.name, countryFlag: c.flag });
            }}>
              {COUNTRIES.map((c) => <option key={c.code} value={c.name}>{c.flag} {c.name}</option>)}
            </select>
          </Field>
          <Field label="BIO"><textarea maxLength={160} className="input" rows={2} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} /></Field>
          <div className="flex flex-wrap gap-4 text-fluid-xs mono text-muted-foreground">
            <label className="flex items-center gap-2"><input type="checkbox" checked={form.isPrivate} onChange={(e) => setForm({ ...form, isPrivate: e.target.checked })} /> PRIVATE PROFILE</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={form.terms} onChange={(e) => setForm({ ...form, terms: e.target.checked })} /> ACCEPT TERMS</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={form.privacy} onChange={(e) => setForm({ ...form, privacy: e.target.checked })} /> ACCEPT PRIVACY</label>
          </div>
          {err && <div className="mono text-fluid-xs text-destructive">{err}</div>}
          <button className="w-full mono text-fluid-xs tracking-[0.3em] bg-primary text-primary-foreground py-3 rounded-md">SAVE MY MIND →</button>
          <div className="text-center mono text-[10px] text-muted-foreground">Already have a mind? <Link to="/login" className="text-foreground">LOG IN</Link></div>
        </form>
      </div>
      <style>{`.input { width:100%; background: var(--color-secondary); border:1px solid var(--color-border); border-radius: 6px; padding: 10px 12px; font-size: 14px; outline:none; color: inherit; }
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
function Row2({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{children}</div>;
}
