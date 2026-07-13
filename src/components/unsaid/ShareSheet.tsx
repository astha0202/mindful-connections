import { X, Copy, Link as LinkIcon } from "lucide-react";
import type { StreamItem } from "@/lib/unsaid/types";
import { useState } from "react";

const TARGETS = ["COPY LINK", "WHATSAPP", "INSTAGRAM", "X", "FACEBOOK", "TELEGRAM", "REDDIT", "SYSTEM SHARE"];

export function ShareSheet({ open, onClose, item }: { open: boolean; onClose: () => void; item: StreamItem }) {
  const [status, setStatus] = useState<string>("");
  if (!open) return null;
  const url = typeof window !== "undefined" ? `${window.location.origin}/#/item/${item.id}` : `/item/${item.id}`;

  const handle = async (target: string) => {
    if (target === "COPY LINK") {
      try {
        await navigator.clipboard.writeText(url); setStatus("Link copied.");
      } catch { setStatus("Copy failed. Select and copy manually."); }
      return;
    }
    if (target === "SYSTEM SHARE" && typeof navigator !== "undefined" && (navigator as any).share) {
      try { await (navigator as any).share({ title: "UNSAID", text: item.text?.slice(0, 100), url }); setStatus("Shared."); } catch { setStatus("Share cancelled."); }
      return;
    }
    setStatus(`Opening ${target} share flow (prototype)…`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end lg:items-center justify-center p-4" onClick={onClose}>
      <div className="w-full max-w-md bg-card border border-border rounded-2xl p-4" onClick={(e) => e.stopPropagation()}>
        <header className="flex items-center justify-between mb-4">
          <div className="mono text-fluid-xs tracking-widest text-muted-foreground">SHARE</div>
          <button aria-label="Close" onClick={onClose}><X size={18} /></button>
        </header>
        <div className="grid grid-cols-4 gap-2 mb-4">
          {TARGETS.map((t) => (
            <button key={t} onClick={() => handle(t)} className="aspect-square rounded-md bg-secondary/60 hover:bg-secondary flex flex-col items-center justify-center gap-1 p-2 text-[10px] mono tracking-widest">
              {t === "COPY LINK" ? <Copy size={16} /> : <LinkIcon size={16} />}
              <span className="text-center">{t}</span>
            </button>
          ))}
        </div>
        <div className="rounded-md border border-border p-3 text-fluid-xs text-muted-foreground mono break-all">{url}</div>
        {status && <div className="mt-3 text-fluid-xs text-primary">{status}</div>}
        <div className="mt-4 rounded-md bg-secondary/40 p-3 text-fluid-xs">
          <div className="mono text-muted-foreground mb-1">SHARE CARD PREVIEW</div>
          <div className="text-foreground">"91% of my mind matches someone in Brazil."</div>
        </div>
      </div>
    </div>
  );
}
