import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/unsaid/AppShell";
import { useUnsaid } from "@/lib/unsaid/store";
import { COUNTRIES } from "@/lib/unsaid/data";
import { useState } from "react";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "SETTINGS · UNSAID" }, { name: "robots", content: "noindex" }] }),
  component: Settings,
});

const SECTIONS = [
  "ACCOUNT", "EDIT PROFILE", "PRIVACY", "SECURITY", "LANGUAGE", "CONTENT", "MESSAGES", "NOTIFICATIONS",
  "MINDPRINT", "MIND SYNC", "ADS", "ACCESSIBILITY", "APPEARANCE", "DATA AND PRIVACY", "HELP", "ABOUT UNSAID",
] as const;

function Settings() {
  const { me, db, updateProfile, updateSettings, logout, set } = useUnsaid();
  const nav = useNavigate();
  const [tab, setTab] = useState<string>("EDIT PROFILE");
  const s = db.settings;
  const [profile, setProfile] = useState({
    displayName: me.displayName, username: me.username, bio: me.bio,
    country: me.country, countryFlag: me.countryFlag,
    isPrivate: me.isPrivate, avatarUrl: me.avatarUrl,
  });

  const onFile = (f?: File) => { if (!f) return; const r = new FileReader(); r.onload = () => setProfile({ ...profile, avatarUrl: r.result as string }); r.readAsDataURL(f); };
  const save = () => updateProfile(profile);

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto p-6 grid lg:grid-cols-[220px_minmax(0,1fr)] gap-6">
        <aside>
          <h1 className="mono text-fluid-lg tracking-widest mb-3">SETTINGS</h1>
          <nav className="flex flex-col gap-0.5">
            {SECTIONS.map((sec) => (
              <button key={sec} onClick={() => setTab(sec)} className={`text-left mono text-fluid-xs tracking-widest px-3 py-2 rounded-md ${tab === sec ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}>{sec}</button>
            ))}
            <button onClick={() => { logout(); nav({ to: "/" }); }} className="text-left mono text-fluid-xs tracking-widest px-3 py-2 rounded-md text-destructive">LOG OUT</button>
          </nav>
        </aside>
        <section className="surface rounded-2xl p-5 space-y-5">
          {tab === "EDIT PROFILE" && (
            <>
              <Head title="EDIT PROFILE" />
              <div className="flex items-center gap-4">
                <label className="w-20 h-20 rounded-full bg-secondary overflow-hidden border border-border grid place-items-center cursor-pointer">
                  {profile.avatarUrl ? <img src={profile.avatarUrl} className="w-full h-full object-cover" /> : <span className="mono text-[10px] text-muted-foreground">+ PHOTO</span>}
                  <input type="file" accept="image/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />
                </label>
                <button onClick={() => setProfile({ ...profile, avatarUrl: undefined })} className="mono text-[10px] text-muted-foreground tracking-widest">REMOVE</button>
              </div>
              <Field label="DISPLAY NAME"><input className="inp" value={profile.displayName} onChange={(e) => setProfile({ ...profile, displayName: e.target.value })} /></Field>
              <Field label="USERNAME"><input className="inp" value={profile.username} onChange={(e) => setProfile({ ...profile, username: e.target.value.toLowerCase() })} /></Field>
              <Field label="BIO"><textarea maxLength={160} rows={3} className="inp" value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} /></Field>
              <Field label="COUNTRY">
                <select className="inp" value={profile.country} onChange={(e) => { const c = COUNTRIES.find((x) => x.name === e.target.value)!; setProfile({ ...profile, country: c.name, countryFlag: c.flag }); }}>
                  {COUNTRIES.map((c) => <option key={c.code}>{c.name}</option>)}
                </select>
              </Field>
              <Toggle label="PRIVATE PROFILE" value={profile.isPrivate} onChange={(v) => setProfile({ ...profile, isPrivate: v })} />
              <button onClick={save} className="mono text-fluid-xs tracking-widest bg-primary text-primary-foreground px-4 py-2 rounded-md">SAVE</button>
            </>
          )}
          {tab === "PRIVACY" && (<>
            <Head title="PRIVACY" />
            <Select label="COUNTRY VISIBILITY" value={s.countryVisibility} options={[["full","SHOW COUNTRY & FLAG"],["flag","SHOW FLAG ONLY"],["hidden","HIDE COUNTRY"]]} onChange={(v) => updateSettings({ countryVisibility: v as any })} />
            <Toggle label="PRIVATE PROFILE" value={s.isPrivate} onChange={(v) => updateSettings({ isPrivate: v })} />
            <Select label="WHO CAN MESSAGE ME" value={s.whoCanMessage} options={[["everyone","EVERYONE"],["following","PEOPLE I FOLLOW"],["mutual","MUTUAL FOLLOWS"],["none","NO ONE"]]} onChange={(v) => updateSettings({ whoCanMessage: v as any })} />
            <Row label="BLOCKED MINDS" value={String(me.blockedIds.length)} />
            <Row label="RESTRICTED MINDS" value={String(me.restrictedIds.length)} />
            <Row label="MUTED MINDS" value={String(me.mutedIds.length)} />
          </>)}
          {tab === "SECURITY" && (<>
            <Head title="SECURITY" />
            <Field label="CHANGE PASSWORD"><input type="password" className="inp" placeholder="••••••••" /></Field>
            <Row label="ACTIVE SESSIONS" value="2" />
            <button className="mono text-[10px] tracking-widest border border-border px-3 py-2 rounded-md">LOG OUT OTHER SESSIONS</button>
            <Toggle label="TWO-FACTOR AUTHENTICATION" value={false} onChange={() => {}} />
          </>)}
          {tab === "LANGUAGE" && (<>
            <Head title="LANGUAGE" />
            <Select label="APP LANGUAGE" value={s.language} options={[["en","ENGLISH"],["hi","हिन्दी"],["es","ESPAÑOL"],["pt","PORTUGUÊS"],["fr","FRANÇAIS"],["de","DEUTSCH"],["ja","日本語"],["ko","한국어"],["ar","العربية"],["id","INDONESIAN"],["it","ITALIANO"],["tr","TÜRKÇE"],["zh","中文"]]} onChange={(v) => updateSettings({ language: v })} />
          </>)}
          {tab === "CONTENT" && (<>
            <Head title="CONTENT" />
            <Select label="SENSITIVE CONTENT" value={s.sensitive} options={[["less","LESS"],["standard","STANDARD"],["more","MORE"]]} onChange={(v) => updateSettings({ sensitive: v as any })} />
            <Field label="MUTED WORDS"><input className="inp" placeholder="comma, separated" /></Field>
          </>)}
          {tab === "MINDPRINT" && (<>
            <Head title="MINDPRINT PRIVACY" />
            {["SHOW FULL MINDPRINT","SHOW SUMMARY ONLY","SHOW IDENTITY ONLY","HIDE MINDPRINT"].map((o, i) => (
              <label key={o} className="flex items-center gap-2 mono text-fluid-xs"><input type="radio" name="mp" defaultChecked={i === 0} /> {o}</label>
            ))}
          </>)}
          {tab === "MIND SYNC" && (<>
            <Head title="MIND SYNC" />
            <Toggle label="ALLOW MIND SYNC DISCOVERY" value onChange={() => {}} />
            <Toggle label="PAUSE MIND SYNC" value={false} onChange={() => {}} />
            <Toggle label="SHOW MY COUNTRY TO MIND SYNC" value onChange={() => {}} />
            <Select label="WHO CAN FIND MY MIND" value="any" options={[["any","ANY ELIGIBLE MIND"],["outside","ONLY PEOPLE OUTSIDE MY COUNTRY"],["strangers","ONLY PEOPLE I DON'T FOLLOW"]]} onChange={() => {}} />
          </>)}
          {tab === "ADS" && (<>
            <Head title="ADS" />
            <Toggle label="PERSONALIZED ADS" value={s.personalisedAds} onChange={(v) => updateSettings({ personalisedAds: v })} />
            <Row label="HIDDEN ADS" value={String(db.adPrefs.hidden.length)} />
            <Row label="MARKED NOT RELEVANT" value={String(db.adPrefs.notRelevant.length)} />
          </>)}
          {tab === "ACCESSIBILITY" && (<>
            <Head title="ACCESSIBILITY" />
            <Toggle label="REDUCED MOTION" value={s.reducedMotion} onChange={(v) => updateSettings({ reducedMotion: v })} />
            <Toggle label="HIGHER CONTRAST" value={false} onChange={() => {}} />
            <Toggle label="KEYBOARD NAVIGATION" value onChange={() => {}} />
          </>)}
          {tab === "APPEARANCE" && (<>
            <Head title="APPEARANCE" />
            <Select label="THEME" value={s.theme} options={[["system","SYSTEM"],["dark","DARK"],["deep-black","DEEP BLACK"]]} onChange={(v) => updateSettings({ theme: v as any })} />
            <Toggle label="REDUCE GLOW" value={s.reduceGlow} onChange={(v) => updateSettings({ reduceGlow: v })} />
          </>)}
          {tab === "DATA AND PRIVACY" && (<>
            <Head title="DATA AND PRIVACY" />
            <button className="mono text-[10px] tracking-widest border border-border px-3 py-2 rounded-md">DOWNLOAD MY DATA</button>
            <button className="mono text-[10px] tracking-widest border border-border px-3 py-2 rounded-md">CLEAR SEARCH HISTORY</button>
            <button className="mono text-[10px] tracking-widest border border-border px-3 py-2 rounded-md">CLEAR LOCAL CACHE</button>
            <button onClick={() => { if (confirm("AI WILL FORGET HOW YOU THINK. This cannot be undone in the prototype.")) set((d) => ({ ...d, traits: { loyalty: 50, ego: 50, chaos: 50, empathy: 50, risk: 50, availability: 50 }, decisionsAnswered: [], aiUnderstanding: 0, mindprintHistory: [] })); }} className="mono text-[10px] tracking-widest bg-destructive text-destructive-foreground px-3 py-2 rounded-md">MAKE IT FORGET</button>
          </>)}
          {tab === "ACCOUNT" && (<>
            <Head title="ACCOUNT" />
            <Row label="EMAIL" value="you@unsaid.app" />
            <button className="mono text-[10px] tracking-widest border border-border px-3 py-2 rounded-md">DEACTIVATE ACCOUNT</button>
            <button className="mono text-[10px] tracking-widest bg-destructive text-destructive-foreground px-3 py-2 rounded-md">DELETE ACCOUNT</button>
          </>)}
          {tab === "MESSAGES" && (<>
            <Head title="MESSAGES" />
            <Select label="WHO CAN MESSAGE ME" value={s.whoCanMessage} options={[["everyone","EVERYONE"],["following","PEOPLE I FOLLOW"],["mutual","MUTUAL FOLLOWS"],["none","NO ONE"]]} onChange={(v) => updateSettings({ whoCanMessage: v as any })} />
          </>)}
          {tab === "NOTIFICATIONS" && (<>
            <Head title="NOTIFICATIONS" />
            {["SOCIAL","MESSAGES","MIND SYNC","AI","REQUESTS"].map((n) => <Toggle key={n} label={n} value onChange={() => {}} />)}
          </>)}
          {tab === "HELP" && (<><Head title="HELP" /><p className="text-muted-foreground text-fluid-sm">This is a prototype. All data is stored locally in your browser.</p></>)}
          {tab === "ABOUT UNSAID" && (<><Head title="ABOUT UNSAID" /><p className="text-fluid-base italic">"The internet inside your head."</p><p className="text-muted-foreground text-fluid-sm">UNSAID is about how people think, decide, trust, forgive and disagree.</p></>)}
        </section>
      </div>
      <style>{`.inp{width:100%;background:var(--color-secondary);border:1px solid var(--color-border);border-radius:6px;padding:9px 12px;font-size:14px;outline:none;color:inherit}.inp:focus{border-color:var(--color-primary)}`}</style>
    </AppShell>
  );
}

function Head({ title }: { title: string }) { return <h2 className="mono text-fluid-sm tracking-widest text-foreground border-b border-border/60 pb-2">{title}</h2>; }
function Field({ label, children }: { label: string; children: React.ReactNode }) { return <label className="block"><div className="mono text-[10px] tracking-[0.25em] text-muted-foreground mb-1">{label}</div>{children}</label>; }
function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between py-1">
      <div className="mono text-fluid-xs tracking-widest">{label}</div>
      <button onClick={() => onChange(!value)} className={`w-10 h-6 rounded-full transition ${value ? "bg-primary" : "bg-secondary"} relative`}>
        <span className={`absolute top-0.5 ${value ? "left-5" : "left-0.5"} transition-all w-5 h-5 rounded-full bg-foreground`} />
      </button>
    </div>
  );
}
function Select({ label, value, options, onChange }: { label: string; value: string; options: [string, string][]; onChange: (v: string) => void }) {
  return (
    <Field label={label}>
      <select className="inp" value={value} onChange={(e) => onChange(e.target.value)}>{options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
    </Field>
  );
}
function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex items-center justify-between mono text-fluid-xs tracking-widest border-b border-border/40 py-2"><span className="text-muted-foreground">{label}</span><span>{value}</span></div>;
}
