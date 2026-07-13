import { useRef, useState, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  onReply: () => void;
  mine?: boolean;
}
// Horizontally swipe a message to trigger reply. Threshold + intent detection.
export function SwipeReply({ children, onReply, mine }: Props) {
  const [dx, setDx] = useState(0);
  const [drag, setDrag] = useState(false);
  const start = useRef<{ x: number; y: number; intent: "none" | "h" | "v" }>({ x: 0, y: 0, intent: "none" });
  const THRESHOLD = 70;
  const MAX = 100;

  const dir = mine ? -1 : 1; // mine slides left, others slide right

  return (
    <div className="relative">
      {Math.abs(dx) > 8 && (
        <div className={`absolute inset-y-0 flex items-center mono text-[10px] tracking-widest text-primary ${mine ? "right-2" : "left-2"}`}
          style={{ opacity: Math.min(1, Math.abs(dx) / THRESHOLD) }}>
          ↩ REPLY
        </div>
      )}
      <div
        className="touch-pan-y select-none"
        style={{ transform: `translateX(${dx}px)`, transition: drag ? "none" : "transform 220ms cubic-bezier(.2,.9,.2,1)" }}
        onPointerDown={(e) => {
          (e.target as Element).setPointerCapture?.(e.pointerId);
          start.current = { x: e.clientX, y: e.clientY, intent: "none" };
          setDrag(true);
        }}
        onPointerMove={(e) => {
          if (!drag) return;
          const dX = e.clientX - start.current.x;
          const dY = e.clientY - start.current.y;
          if (start.current.intent === "none") {
            if (Math.abs(dX) > 10 || Math.abs(dY) > 10) {
              start.current.intent = Math.abs(dX) > Math.abs(dY) ? "h" : "v";
            }
          }
          if (start.current.intent !== "h") return;
          // clamp to correct direction
          const clamped = dir === 1 ? Math.max(0, Math.min(MAX, dX)) : Math.min(0, Math.max(-MAX, dX));
          setDx(clamped);
        }}
        onPointerUp={() => {
          if (Math.abs(dx) >= THRESHOLD) onReply();
          setDx(0); setDrag(false);
        }}
        onPointerCancel={() => { setDx(0); setDrag(false); }}
      >
        {children}
      </div>
    </div>
  );
}
