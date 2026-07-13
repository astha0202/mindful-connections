import { useUnsaid } from "@/lib/unsaid/store";
import type { StreamItem } from "@/lib/unsaid/types";
import { relativeTime } from "@/lib/unsaid/utils";
import { MindAvatar } from "./MindAvatar";
import { useState } from "react";
import { X } from "lucide-react";

export function CommentsSheet({ open, onClose, item }: { open: boolean; onClose: () => void; item: StreamItem }) {
  const { db, addComment, userById, me } = useUnsaid();
  const [text, setText] = useState("");
  const [replyTo, setReplyTo] = useState<string | undefined>();
  const [sort, setSort] = useState<"top" | "new">("top");

  if (!open) return null;
  const list = db.comments
    .filter((c) => c.itemId === item.id)
    .sort((a, b) => (sort === "top" ? b.likes - a.likes : b.createdAt - a.createdAt));

  const submit = () => {
    if (!text.trim()) return;
    addComment(item.id, text.trim(), replyTo);
    setText(""); setReplyTo(undefined);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col lg:flex-row-reverse bg-black/60 backdrop-blur-sm" role="dialog" aria-modal>
      <div className="ml-auto mt-auto lg:mt-0 w-full lg:w-[420px] max-h-[85vh] lg:max-h-none lg:h-full bg-card border-t lg:border-t-0 lg:border-l border-border flex flex-col rounded-t-2xl lg:rounded-none">
        <header className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div className="mono text-fluid-xs tracking-widest text-muted-foreground">COMMENTS · {list.length}</div>
          <button aria-label="Close" onClick={onClose} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
        </header>
        <div className="flex items-center gap-3 px-4 py-2 border-b border-border/50 mono text-[10px] tracking-widest text-muted-foreground">
          <button onClick={() => setSort("top")} className={sort === "top" ? "text-foreground" : ""}>TOP</button>
          <button onClick={() => setSort("new")} className={sort === "new" ? "text-foreground" : ""}>NEWEST</button>
          <button className="opacity-40">MOST DISAGREED</button>
          <button className="opacity-40">MOST FELT</button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
          {list.length === 0 && <div className="text-muted-foreground text-fluid-sm text-center py-10">Be the first to speak.</div>}
          {list.map((c) => {
            const u = userById(c.authorId);
            return (
              <div key={c.id} className={`flex gap-3 ${c.parentId ? "ml-8" : ""}`}>
                <MindAvatar user={u} size={30} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="mono text-fluid-xs">{u?.displayName}</span>
                    <span className="text-muted-foreground text-[10px]">@{u?.username} · {relativeTime(c.createdAt)}</span>
                  </div>
                  <p className="text-fluid-sm leading-snug mt-0.5 whitespace-pre-line">{c.text}</p>
                  <div className="flex items-center gap-3 mt-1 mono text-[10px] text-muted-foreground">
                    <button className="hover:text-foreground">LIKE · {c.likes}</button>
                    <button onClick={() => setReplyTo(c.id)} className="hover:text-foreground">REPLY</button>
                    <button className="hover:text-foreground">TRANSLATE</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="border-t border-border p-3">
          {replyTo && (
            <div className="flex items-center justify-between text-[10px] mono text-muted-foreground mb-2">
              <span>REPLYING TO {userById(db.comments.find((x) => x.id === replyTo)?.authorId)?.displayName}</span>
              <button onClick={() => setReplyTo(undefined)}>CANCEL</button>
            </div>
          )}
          <div className="flex items-end gap-2">
            <MindAvatar user={me} size={28} />
            <textarea
              value={text} onChange={(e) => setText(e.target.value)}
              placeholder="Say the unsaid…"
              rows={1}
              className="flex-1 bg-secondary/50 rounded-md px-3 py-2 text-fluid-sm resize-none outline-none focus:ring-1 focus:ring-primary/60"
            />
            <button onClick={submit} className="mono text-fluid-xs tracking-widest bg-primary text-primary-foreground px-3 py-2 rounded-md">SEND</button>
          </div>
        </div>
      </div>
    </div>
  );
}
