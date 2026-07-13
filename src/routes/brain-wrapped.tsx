import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/unsaid/AppShell";

export const Route = createFileRoute("/brain-wrapped")({
  head: () => ({ meta: [{ title: "BRAIN WRAPPED · UNSAID" }, { name: "description", content: "Your year, in the way you think." }] }),
  component: Wrapped,
});

const CARDS = [
  "YOU DISAGREED WITH HUMANITY 41% OF THE TIME.",
  "YOUR MOST CHAOTIC DECISIONS HAPPENED AFTER MIDNIGHT.",
  "BRAZIL UNDERSTOOD YOU BETTER THAN YOUR OWN COUNTRY.",
  "YOUR RAREST OPINION WAS SHARED BY 0.8% OF MINDS.",
  "YOU FORGAVE FASTER THAN 87% OF MINDS.",
];

function Wrapped() {
  return (
    <AppShell>
      <div className="max-w-3xl mx-auto p-6 space-y-4">
        <h1 className="mono text-fluid-2xl tracking-widest text-glow">BRAIN WRAPPED</h1>
        <div className="grid sm:grid-cols-2 gap-3">
          {CARDS.map((c, i) => (
            <div key={i} className="rounded-2xl p-6 min-h-[180px] flex items-center text-fluid-lg font-light leading-snug"
                 style={{ background: `linear-gradient(135deg, hsl(${(i * 47) % 360} 40% 22%), hsl(${(i * 91) % 360} 40% 10%))` }}>
              "{c}"
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mono text-[10px] tracking-widest">
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md">SHARE CARD</button>
          <button className="border border-border px-4 py-2 rounded-md">DOWNLOAD</button>
        </div>
      </div>
    </AppShell>
  );
}
