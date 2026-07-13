import { TRAIT_LABELS } from "@/lib/unsaid/utils";
import type { Traits } from "@/lib/unsaid/types";

export function MindprintChart({ traits, compact }: { traits: Traits; compact?: boolean }) {
  const keys = Object.keys(traits) as (keyof Traits)[];
  return (
    <div className={compact ? "space-y-2" : "space-y-3"}>
      {keys.map((k) => (
        <div key={k}>
          <div className="flex items-center justify-between mono text-fluid-xs tracking-widest">
            <span className="text-muted-foreground">{TRAIT_LABELS[k]}</span>
            <span>{traits[k]}%</span>
          </div>
          <div className="h-[3px] bg-secondary/70 rounded-full overflow-hidden mt-1">
            <div className="h-full bg-gradient-to-r from-primary/60 to-glow/70" style={{ width: `${traits[k]}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
