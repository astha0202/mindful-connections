import { useUnsaid } from "@/lib/unsaid/store";
import type { StreamItem } from "@/lib/unsaid/types";
import { displayCountry, mockTranslate, relativeTime } from "@/lib/unsaid/utils";
import { MindAvatar } from "./MindAvatar";
import { Bookmark, MessageCircle, Share2, Heart, X, Sparkles, ExternalLink } from "lucide-react";
import { useState } from "react";
import { CommentsSheet } from "./CommentsSheet";
import { ShareSheet } from "./ShareSheet";
import { Link } from "@tanstack/react-router";

export function StreamItemView({ item }: { item: StreamItem }) {
  const { userById, toggleReaction, voteDecision, toggleSave, db, me, compatWithMe, hideAd, notRelevantAd } = useUnsaid();
  const author = userById(item.authorId);
  const [openComments, setOpenComments] = useState(false);
  const [openShare, setOpenShare] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const isSaved = db.saved.includes(item.id);

  const bg =
    item.kind === "collision" ? "bg-gradient-to-b from-[oklch(0.10_0.03_20)] to-[oklch(0.08_0.02_265)]"
    : item.kind === "mind-sync" ? "bg-[radial-gradient(circle_at_50%_30%,oklch(0.16_0.04_285),oklch(0.06_0.01_270))]"
    : item.kind === "outside" ? "bg-[oklch(0.11_0.01_60)]"
    : item.kind === "ai-observation" ? "bg-[oklch(0.07_0.005_270)]"
    : item.kind === "sponsored" ? "bg-[oklch(0.11_0.015_60)]"
    : item.kind === "global-moment" ? "bg-[radial-gradient(circle_at_20%_20%,oklch(0.14_0.03_275),oklch(0.08_0.01_270))]"
    : "bg-[radial-gradient(ellipse_at_60%_20%,oklch(0.13_0.03_285),oklch(0.08_0.01_270))]";

  const feelReaction = db.reactions.find((r) => r.itemId === item.id && r.userId === me.id && (r.kind === "feel" || r.kind === "nope"));
  const voted = db.reactions.find((r) => r.itemId === item.id && r.userId === me.id && (r.kind === "voteA" || r.kind === "voteB"));
  const commentCount = db.comments.filter((c) => c.itemId === item.id).length;

  const displayText = showTranslation && item.translations?.en ? item.translations.en : (item.text || "");

  const renderBody = () => {
    if (item.kind === "decision") {
      const total = (item.optionAVotes || 0) + (item.optionBVotes || 0) || 1;
      const aPct = Math.round(((item.optionAVotes || 0) / total) * 100);
      const bPct = 100 - aPct;
      return (
        <div className="w-full max-w-2xl mx-auto text-center flex flex-col gap-8">
          <p className="text-fluid-xl font-medium leading-snug whitespace-pre-line">{item.text}</p>
          <div className="grid grid-cols-2 gap-3">
            {(["A", "B"] as const).map((opt) => {
              const label = opt === "A" ? item.optionA : item.optionB;
              const pct = opt === "A" ? aPct : bPct;
              const isMine = voted?.kind === (opt === "A" ? "voteA" : "voteB");
              return (
                <button
                  key={opt}
                  onClick={() => voteDecision(item.id, opt)}
                  disabled={!!voted}
                  className={`relative overflow-hidden rounded-md border transition py-6 px-4 mono tracking-widest text-fluid-sm ${
                    isMine ? "border-primary/70 bg-primary/10" : "border-border/70 hover:bg-secondary/60"
                  } disabled:cursor-default`}
                >
                  {voted && (
                    <span
                      className="absolute inset-y-0 left-0 bg-primary/15"
                      style={{ width: `${pct}%` }}
                    />
                  )}
                  <span className="relative flex flex-col items-center gap-1">
                    <span>{label}</span>
                    {voted && <span className="text-muted-foreground text-fluid-xs">{pct}%</span>}
                  </span>
                </button>
              );
            })}
          </div>
          {voted && (
            <div className="mono text-fluid-xs text-muted-foreground">{total.toLocaleString()} MINDS DECIDED</div>
          )}
        </div>
      );
    }
    if (item.kind === "ai-observation") {
      return (
        <div className="max-w-2xl mx-auto flex flex-col gap-6 text-center">
          <div className="mono text-fluid-xs text-muted-foreground tracking-[0.3em] flex items-center justify-center gap-2">
            <Sparkles size={12} /> AI OBSERVATION #{item.observationNumber}
          </div>
          <p className="text-fluid-xl font-light leading-snug italic">"{item.text}"</p>
          <div className="mono text-fluid-xs text-muted-foreground">BASED ON {item.basedOn}</div>
          <button className="mono text-fluid-xs tracking-widest text-primary hover:text-glow self-center">PROVE AI WRONG →</button>
        </div>
      );
    }
    if (item.kind === "collision") {
      const other = userById(item.otherUserId);
      return (
        <div className="max-w-2xl mx-auto flex flex-col gap-6 text-center">
          <div className="mono text-fluid-xs text-destructive tracking-[0.3em]">⚠ PERSONALITY COLLISION</div>
          <p className="text-fluid-xl">YOU AND @{other?.username?.toUpperCase()} DISAGREE {item.disagreement}%</p>
          <Link to="/collisions" className="mono text-fluid-xs text-primary tracking-widest">COMPARE MINDS →</Link>
        </div>
      );
    }
    if (item.kind === "outside") {
      return (
        <div className="max-w-2xl mx-auto flex flex-col gap-6 text-center">
          <div className="mono text-fluid-xs tracking-[0.3em] text-ember">OUTSIDE YOUR MIND</div>
          <p className="text-fluid-xl italic font-light">{item.text?.replace("OUTSIDE YOUR MIND\n\n", "")}</p>
        </div>
      );
    }
    if (item.kind === "sponsored") {
      return (
        <div className="max-w-2xl mx-auto flex flex-col gap-6 text-center">
          <div className="mono text-fluid-xs tracking-[0.3em] text-ember">SPONSORED · {item.sponsor}</div>
          <p className="text-fluid-xl font-medium leading-snug">{item.text}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button className="mono text-fluid-xs tracking-widest bg-foreground text-background px-4 py-2 rounded-md">{item.cta} →</button>
            <button onClick={() => hideAd(item.id)} className="mono text-fluid-xs text-muted-foreground">HIDE THIS AD</button>
            <button onClick={() => notRelevantAd(item.id)} className="mono text-fluid-xs text-muted-foreground">NOT RELEVANT</button>
            <button className="mono text-fluid-xs text-muted-foreground">WHY AM I SEEING THIS?</button>
          </div>
        </div>
      );
    }
    if (item.kind === "global-moment") {
      return (
        <div className="max-w-2xl mx-auto text-center">
          <div className="mono text-fluid-xs tracking-[0.3em] text-muted-foreground mb-4">GLOBAL MIND MOMENT</div>
          <p className="text-fluid-2xl">{item.text}</p>
        </div>
      );
    }
    // thought / post / question / mind-drop
    return (
      <div className="max-w-2xl mx-auto flex flex-col gap-6 text-center">
        <p className="text-fluid-xl font-light leading-snug whitespace-pre-line">{displayText}</p>
        {item.translations && (
          <button
            onClick={() => setShowTranslation((v) => !v)}
            className="self-center mono text-fluid-xs text-muted-foreground hover:text-foreground tracking-widest"
          >
            {showTranslation ? "SEE ORIGINAL" : "SEE TRANSLATION"}
          </button>
        )}
      </div>
    );
  };

  return (
    <>
      <article
        data-kind={item.kind}
        className={`snap-start relative min-h-[calc(100dvh-108px)] lg:min-h-[calc(100dvh-32px)] w-full flex items-center justify-center px-6 py-10 ${bg}`}
      >
        <div className="w-full">
          {author && (
            <header className="max-w-2xl mx-auto flex items-center justify-between mb-8">
              <Link to="/profile/$username" params={{ username: author.username }} className="flex items-center gap-3 min-w-0">
                <MindAvatar user={author} size={36} />
                <div className="min-w-0 text-left">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="mono text-fluid-sm truncate">{author.displayName}</span>
                    <span className="text-muted-foreground text-fluid-xs truncate">@{author.username}</span>
                  </div>
                  <div className="text-fluid-xs text-muted-foreground truncate mono">
                    {author.identity} · {displayCountry(author)}
                  </div>
                </div>
              </Link>
              <div className="mono text-fluid-xs text-muted-foreground shrink-0">
                {compatWithMe(author)}% THINKS LIKE YOU · {relativeTime(item.createdAt)}
              </div>
            </header>
          )}
          {renderBody()}
          <footer className="max-w-2xl mx-auto mt-10 flex items-center justify-center gap-6 mono text-fluid-xs tracking-widest text-muted-foreground">
            {item.kind === "thought" || item.kind === "mind-drop" ? (
              <>
                <ActionBtn active={feelReaction?.kind === "feel"} onClick={() => toggleReaction(item.id, "feel")} icon={<Heart size={14} />} label="I FEEL THIS" />
                {item.kind === "thought" && (
                  <ActionBtn active={feelReaction?.kind === "nope"} onClick={() => toggleReaction(item.id, "nope")} icon={<X size={14} />} label="NOPE" />
                )}
              </>
            ) : item.kind === "post" ? (
              <ActionBtn active={feelReaction?.kind === "feel"} onClick={() => toggleReaction(item.id, "feel")} icon={<Heart size={14} />} label="LIKE" />
            ) : null}
            <ActionBtn onClick={() => setOpenComments(true)} icon={<MessageCircle size={14} />} label={`COMMENT${commentCount ? ` · ${commentCount}` : ""}`} />
            <ActionBtn active={isSaved} onClick={() => toggleSave(item.id)} icon={<Bookmark size={14} />} label={isSaved ? "SAVED" : "SAVE"} />
            <ActionBtn onClick={() => setOpenShare(true)} icon={<Share2 size={14} />} label="SHARE" />
          </footer>
        </div>
      </article>
      <CommentsSheet open={openComments} onClose={() => setOpenComments(false)} item={item} />
      <ShareSheet open={openShare} onClose={() => setOpenShare(false)} item={item} />
    </>
  );
}

function ActionBtn({ icon, label, onClick, active }: { icon: React.ReactNode; label: string; onClick?: () => void; active?: boolean }) {
  return (
    <button onClick={onClick} className={`flex items-center gap-2 hover:text-foreground transition ${active ? "text-foreground" : ""}`}>
      {icon}<span>{label}</span>
    </button>
  );
}
