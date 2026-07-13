import { useEffect, useRef, useState, type ReactNode } from "react";

// Simple pointer-based swiper for decisions. Emits onChoose('A'|'B').
export function DecisionSwiper({
  children,
  onChoose,
  hints = true,
}: {
  children: ReactNode;
  onChoose: (choice: "A" | "B") => void;
  hints?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onChoose("A");
      if (e.key === "ArrowRight") onChoose("B");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onChoose]);

  const threshold = 90;
  const commit = (val: number) => {
    if (val < -threshold) onChoose("A");
    else if (val > threshold) onChoose("B");
    setDx(0);
    setDragging(false);
  };

  return (
    <div className="relative w-full">
      {hints && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-4 sm:px-10 text-fluid-xs mono tracking-[0.3em] text-muted-foreground/60 z-0">
          <span style={{ opacity: Math.max(0, -dx / 120) + 0.35 }}>← CHOOSE</span>
          <span style={{ opacity: Math.max(0, dx / 120) + 0.35 }}>CHOOSE →</span>
        </div>
      )}
      <div
        ref={ref}
        className="relative z-10 select-none touch-pan-y"
        style={{
          transform: `translateX(${dx}px) rotate(${dx * 0.03}deg)`,
          transition: dragging ? "none" : "transform 260ms cubic-bezier(.2,.9,.2,1)",
        }}
        onPointerDown={(e) => {
          (e.target as Element).setPointerCapture?.(e.pointerId);
          startX.current = e.clientX; setDragging(true);
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          setDx(e.clientX - startX.current);
        }}
        onPointerUp={(e) => commit(e.clientX - startX.current)}
        onPointerCancel={() => { setDx(0); setDragging(false); }}
      >
        {children}
      </div>
    </div>
  );
}
