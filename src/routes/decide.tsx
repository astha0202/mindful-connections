import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { DECISIONS } from "@/lib/unsaid/data";
import { DecisionSwiper } from "@/components/unsaid/DecisionSwiper";
import { useUnsaid } from "@/lib/unsaid/store";
import { Brand } from "@/components/unsaid/Brand";

export const Route = createFileRoute("/decide")({
  head: () => ({ meta: [{ title: "DECIDE · UNSAID" }, { name: "description", content: "Say nothing. Just decide. Watch AI learn how you think." }] }),
  component: DecidePage,
});

const OBSERVATIONS = [
  "YOU HESITATED.",
  "INTERESTING.",
  "YOU CHOSE LOYALTY OVER PEACE.",
  "THAT DIDN'T MATCH YOUR LAST 4 ANSWERS.",
  "AI IS CHANGING ITS MIND ABOUT YOU.",
];

function DecidePage() {
  const { answerDecision, revealMindprint, db } = useUnsaid();
  const nav = useNavigate();
  const [i, setI] = useState(0);
  const [observation, setObservation] = useState<string | null>(null);
  const decisions = useMemo(() => DECISIONS, []);
  const d = decisions[i % decisions.length];
  const answered = db.decisionsAnswered.length;

  const onChoose = (choice: "A" | "B") => {
    answerDecision(d.id, choice, d.traitImpact);
    if (Math.random() < 0.25) setObservation(OBSERVATIONS[Math.floor(Math.random() * OBSERVATIONS.length)]);
    else setObservation(null);
    if (answered + 1 >= 8) {
      revealMindprint();
      setTimeout(() => nav({ to: "/mindprint-reveal" as any, replace: true }), 350);
      return;
    }
    setI((n) => n + 1);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <header className="flex items-center justify-between px-5 py-4">
        <Brand size="sm" />
        <div className="mono text-fluid-xs tracking-[0.3em] text-muted-foreground">{db.aiUnderstanding}% OF YOUR MIND UNDERSTOOD</div>
      </header>
      <main className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-2xl">
          <DecisionSwiper onChoose={onChoose}>
            <div className="rounded-2xl surface p-10 text-center min-h-[46vh] flex flex-col items-center justify-center gap-10">
              <p className="text-fluid-xl leading-snug">{d.text}</p>
              <div className="grid grid-cols-2 gap-3 w-full">
                <button onClick={() => onChoose("A")} className="rounded-md border border-border py-4 mono tracking-widest text-fluid-sm hover:bg-secondary">{d.optionA}</button>
                <button onClick={() => onChoose("B")} className="rounded-md border border-border py-4 mono tracking-widest text-fluid-sm hover:bg-secondary">{d.optionB}</button>
              </div>
            </div>
          </DecisionSwiper>
          {observation && (
            <div className="mt-6 text-center mono text-fluid-xs tracking-[0.3em] text-glow text-primary/90">{observation}</div>
          )}
          <div className="mt-8 text-center mono text-fluid-xs text-muted-foreground tracking-widest">
            {answered} DECISIONS · SWIPE, CLICK OR USE ← / → KEYS
          </div>
        </div>
      </main>
    </div>
  );
}
