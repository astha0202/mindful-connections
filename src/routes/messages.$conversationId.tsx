import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/unsaid/AppShell";
import { useUnsaid, useConversationMessages } from "@/lib/unsaid/store";
import { MindAvatar } from "@/components/unsaid/MindAvatar";
import { SwipeReply } from "@/components/unsaid/SwipeReplyMessage";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, X, Smile, MoreHorizontal } from "lucide-react";

export const Route = createFileRoute("/messages/$conversationId")({
  head: () => ({ meta: [{ title: "CHAT · UNSAID" }, { name: "robots", content: "noindex" }] }),
  component: ChatPage,
});

function ChatPage() {
  const { conversationId } = Route.useParams();
  const { db, userById, me, sendMessage, unsendMessage, reactMessage, markConversationRead } = useUnsaid();
  const msgs = useConversationMessages(conversationId);
  const conv = db.conversations.find((c) => c.id === conversationId);
  const other = userById(conv?.participantIds.find((i) => i !== me.id));
  const [text, setText] = useState("");
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [longPress, setLongPress] = useState<string | null>(null);
  const [highlight, setHighlight] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => { markConversationRead(conversationId); }, [conversationId]);
  useEffect(() => { listRef.current?.scrollTo({ top: 1e9 }); }, [msgs.length]);

  const send = () => {
    if (!text.trim()) return;
    sendMessage(conversationId, text.trim(), replyTo || undefined);
    setText(""); setReplyTo(null);
  };

  const scrollToMsg = (id: string) => {
    const el = document.getElementById(`msg-${id}`);
    if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); setHighlight(id); setTimeout(() => setHighlight(null), 1400); }
  };

  return (
    <AppShell hideChrome>
      <div className="h-[100dvh] flex flex-col bg-background">
        <header className="flex items-center gap-3 px-4 py-3 border-b border-border/60">
          <Link to="/messages" className="text-muted-foreground"><ChevronLeft size={18} /></Link>
          <MindAvatar user={other} size={36} />
          <div className="min-w-0 flex-1">
            <div className="mono text-fluid-sm truncate">{conv?.isMindSync ? `MIND SYNC · ${conv.mindSyncMatch}%` : other?.displayName}</div>
            <div className="text-[10px] text-muted-foreground truncate">{conv?.isMindSync ? "ANONYMOUS" : `@${other?.username} · ${other?.identity}`}</div>
          </div>
          <button className="text-muted-foreground"><MoreHorizontal size={18} /></button>
        </header>

        <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-3">
          {msgs.map((m) => {
            const mine = m.senderId === me.id;
            const replied = m.replyToId ? msgs.find((x) => x.id === m.replyToId) : undefined;
            return (
              <SwipeReply key={m.id} mine={mine} onReply={() => setReplyTo(m.id)}>
                <div id={`msg-${m.id}`} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`relative max-w-[75%] rounded-2xl px-3 py-2 ${mine ? "bg-primary/25 border border-primary/30" : "bg-secondary border border-border"} ${highlight === m.id ? "ring-2 ring-primary" : ""}`}
                    onContextMenu={(e) => { e.preventDefault(); setLongPress(m.id); }}
                    onDoubleClick={() => reactMessage(m.id, "❤️")}
                  >
                    {replied && (
                      <button onClick={() => scrollToMsg(replied.id)} className="block w-full text-left border-l-2 border-primary/60 pl-2 mb-1 text-fluid-xs text-muted-foreground italic truncate">
                        {replied.unsent ? "MESSAGE UNAVAILABLE" : replied.text}
                      </button>
                    )}
                    <div className={`text-fluid-sm whitespace-pre-line ${m.unsent ? "italic text-muted-foreground" : ""}`}>{m.unsent ? "message unsent" : m.text}</div>
                    {m.reactions && m.reactions.length > 0 && (
                      <div className="absolute -bottom-3 right-2 bg-card border border-border rounded-full px-1.5 py-0.5 text-[11px]">{m.reactions.map((r) => r.emoji).join("")}</div>
                    )}
                  </div>
                </div>
              </SwipeReply>
            );
          })}
        </div>

        {replyTo && (
          <div className="flex items-center justify-between px-4 py-2 border-t border-border/60 bg-secondary/50">
            <div className="min-w-0 text-fluid-xs">
              <div className="mono text-[10px] tracking-widest text-muted-foreground">REPLYING TO {userById(msgs.find((x) => x.id === replyTo)?.senderId)?.displayName}</div>
              <div className="truncate text-muted-foreground">"{msgs.find((x) => x.id === replyTo)?.text}"</div>
            </div>
            <button onClick={() => setReplyTo(null)} className="text-muted-foreground"><X size={16} /></button>
          </div>
        )}

        <div className="p-3 border-t border-border/60 flex items-end gap-2">
          <MindAvatar user={me} size={30} />
          <textarea
            rows={1} value={text} onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder="Say the unsaid…"
            className="flex-1 bg-secondary/60 rounded-lg px-3 py-2 text-fluid-sm resize-none outline-none border border-border"
          />
          <button onClick={send} className="mono text-fluid-xs tracking-widest bg-primary text-primary-foreground px-4 py-2 rounded-md">SEND</button>
        </div>

        {longPress && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={() => setLongPress(null)}>
            <div className="surface rounded-xl p-2 min-w-[200px]" onClick={(e) => e.stopPropagation()}>
              {["REACT ❤️", "REPLY", "COPY", "DELETE FOR ME", ...(msgs.find((m) => m.id === longPress)?.senderId === me.id ? ["UNSEND"] : []), "REPORT"].map((label) => (
                <button key={label} className="w-full text-left px-3 py-2 mono text-fluid-xs tracking-widest hover:bg-secondary/60 rounded-md" onClick={() => {
                  if (label.startsWith("REACT")) reactMessage(longPress!, "❤️");
                  else if (label === "REPLY") setReplyTo(longPress);
                  else if (label === "COPY") navigator.clipboard.writeText(msgs.find((m) => m.id === longPress)?.text || "");
                  else if (label === "UNSEND") unsendMessage(longPress!);
                  setLongPress(null);
                }}>{label}</button>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
