import type { Traits, User } from "./types";

export const TRAIT_LABELS: Record<keyof Traits, string> = {
  loyalty: "LOYALTY",
  ego: "EGO",
  chaos: "CHAOS",
  empathy: "EMPATHY",
  risk: "RISK",
  availability: "EMOTIONAL AVAILABILITY",
};

export function clamp(n: number, lo = 0, hi = 100) {
  return Math.max(lo, Math.min(hi, n));
}

export function compatibility(a: Traits, b: Traits) {
  const keys = Object.keys(a) as (keyof Traits)[];
  let diff = 0;
  for (const k of keys) diff += Math.abs(a[k] - b[k]);
  const avg = diff / keys.length; // 0..100
  return Math.round(clamp(100 - avg));
}

export function classifyIdentity(t: Traits): string {
  // rough mapping into curated identities
  if (t.chaos > 70 && t.availability < 40) return "THE SILENT CHAOTIC";
  if (t.loyalty > 75 && t.chaos > 60) return "THE LOYAL DESTROYER";
  if (t.empathy > 70 && t.ego > 60) return "THE SOFT MANIPULATOR";
  if (t.ego > 70 && t.empathy < 40) return "THE MORAL HYPOCRITE";
  if (t.empathy > 65 && t.loyalty > 60 && t.chaos < 50) return "THE EMOTIONAL STRATEGIST";
  if (t.chaos > 65 && t.empathy > 60) return "THE BEAUTIFUL PROBLEM";
  if (t.risk > 70 && t.availability < 40) return "THE CONTROLLED DISASTER";
  if (t.empathy > 80) return "THE DANGEROUS EMPATH";
  if (t.risk > 70 && t.empathy > 55) return "THE RUTHLESS OPTIMIST";
  if (t.risk < 35 && t.empathy > 60) return "THE LOGICAL ROMANTIC";
  if (t.availability < 30) return "THE PRIVATE STORM";
  return "THE HUMAN PARADOX";
}

export function avatarGradient(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const h1 = h % 360;
  const h2 = (h1 + 40 + (h % 80)) % 360;
  return `conic-gradient(from ${h % 360}deg at 50% 50%, hsl(${h1} 60% 35%), hsl(${h2} 55% 22%), hsl(${(h1 + 180) % 360} 45% 18%), hsl(${h1} 60% 35%))`;
}

export function relativeTime(ts: number) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return `${s}s`;
  if (s < 3600) return `${Math.floor(s / 60)}m`;
  if (s < 86400) return `${Math.floor(s / 3600)}h`;
  if (s < 604800) return `${Math.floor(s / 86400)}d`;
  return `${Math.floor(s / 604800)}w`;
}

export function displayCountry(u: Pick<User, "country" | "countryFlag" | "countryVisibility">) {
  if (u.countryVisibility === "hidden") return "";
  if (u.countryVisibility === "flag") return u.countryFlag;
  return `${u.countryFlag} ${u.country}`;
}

export function uid(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

// Simple mock translation dictionary
const TRANSLATIONS: Record<string, Record<string, string>> = {
  "Talvez eu não sinta falta dele. Talvez eu só queira que ele se arrependa de me perder.": {
    en: "Maybe I don't miss him. Maybe I just want him to regret losing me.",
  },
  "私は言うより多くを考える。": { en: "I think more than I say." },
  "El mundo se queda callado a las 3 AM.": { en: "The world goes quiet at 3 AM." },
};

export function mockTranslate(text: string, target = "en"): string {
  if (TRANSLATIONS[text]?.[target]) return TRANSLATIONS[text][target];
  return `(${target}) ${text}`;
}
