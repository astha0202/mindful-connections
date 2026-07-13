import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  SEED_USERS, SEED_STREAM, SEED_COMMENTS, SEED_CONVERSATIONS, SEED_MESSAGES, SEED_NOTIFICATIONS,
} from "./data";
import type {
  Collection, Comment, Conversation, Message, Notification, Reaction, Session, StreamItem, Traits, User,
} from "./types";
import { classifyIdentity, clamp, compatibility, uid } from "./utils";

const KEY = "unsaid:v1";

interface DB {
  users: User[];
  stream: StreamItem[];
  comments: Comment[];
  reactions: Reaction[];
  conversations: Conversation[];
  messages: Message[];
  notifications: Notification[];
  saved: string[];
  collections: Collection[];
  drafts: { id: string; text: string; kind: string }[];
  decisionsAnswered: { decisionId: string; choice: "A" | "B"; ts: number }[];
  traits: Traits;
  aiUnderstanding: number;
  identity: string;
  mindprintHistory: { ts: number; identity: string; traits: Traits }[];
  session: Session;
  currentUserId: string | null; // for guest we still show ASTHA persona
  settings: {
    theme: "system" | "dark" | "deep-black";
    reducedMotion: boolean;
    reduceGlow: boolean;
    textScale: number;
    language: string;
    personalisedAds: boolean;
    sensitive: "less" | "standard" | "more";
    whoCanMessage: "everyone" | "following" | "mutual" | "none";
    countryVisibility: "full" | "flag" | "hidden";
    isPrivate: boolean;
  };
  adPrefs: { hidden: string[]; notRelevant: string[] };
  followRequests: { from: string; to: string; ts: number }[];
}

function seed(): DB {
  return {
    users: SEED_USERS,
    stream: SEED_STREAM,
    comments: SEED_COMMENTS,
    reactions: [],
    conversations: SEED_CONVERSATIONS,
    messages: SEED_MESSAGES,
    notifications: SEED_NOTIFICATIONS,
    saved: [],
    collections: [
      { id: "col_all", name: "ALL SAVED", itemIds: [] },
      { id: "col_2am", name: "2AM", itemIds: [] },
      { id: "col_real", name: "TOO REAL", itemIds: [] },
      { id: "col_think", name: "THINK ABOUT THIS", itemIds: [] },
      { id: "col_chaos", name: "CHAOS", itemIds: [] },
    ],
    drafts: [],
    decisionsAnswered: [],
    traits: { loyalty: 50, ego: 50, chaos: 50, empathy: 50, risk: 50, availability: 50 },
    aiUnderstanding: 0,
    identity: "",
    mindprintHistory: [],
    session: { userId: null, isGuest: true },
    currentUserId: "u_astha",
    settings: {
      theme: "deep-black", reducedMotion: false, reduceGlow: false, textScale: 1,
      language: "en", personalisedAds: true, sensitive: "standard",
      whoCanMessage: "everyone", countryVisibility: "full", isPrivate: false,
    },
    adPrefs: { hidden: [], notRelevant: [] },
    followRequests: [{ from: "u_zeke", to: "u_astha", ts: Date.now() - 3600_000 }],
  };
}

function load(): DB {
  if (typeof window === "undefined") return seed();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw);
    return { ...seed(), ...parsed };
  } catch { return seed(); }
}

function save(db: DB) {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* ignore */ }
}

interface Ctx {
  db: DB;
  set: (fn: (d: DB) => DB) => void;
  me: User;
  isAuthed: boolean;
  isGuest: boolean;
  userById: (id?: string) => User | undefined;
  userByUsername: (u: string) => User | undefined;
  compatWithMe: (u: User) => number;
  // actions
  answerDecision: (decisionId: string, choice: "A" | "B", impact: Partial<Record<keyof Traits, [number, number]>>) => void;
  revealMindprint: () => void;
  signup: (data: Partial<User> & { password: string }) => { ok: boolean; error?: string };
  login: (usernameOrEmail: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  toggleReaction: (itemId: string, kind: Reaction["kind"]) => void;
  voteDecision: (itemId: string, choice: "A" | "B") => void;
  toggleSave: (itemId: string, collectionId?: string) => void;
  addComment: (itemId: string, text: string, parentId?: string) => Comment;
  toggleFollow: (userId: string) => void;
  acceptRequest: (fromId: string) => void;
  declineRequest: (fromId: string) => void;
  createPost: (data: Partial<StreamItem>) => StreamItem;
  editPost: (id: string, text: string) => void;
  archivePost: (id: string) => void;
  deletePost: (id: string) => void;
  sendMessage: (conversationId: string, text: string, replyToId?: string) => Message;
  unsendMessage: (id: string) => void;
  reactMessage: (id: string, emoji: string) => void;
  markConversationRead: (id: string) => void;
  markNotificationsRead: () => void;
  updateSettings: (patch: Partial<DB["settings"]>) => void;
  updateProfile: (patch: Partial<User>) => void;
  block: (id: string) => void;
  mute: (id: string) => void;
  restrict: (id: string) => void;
  report: (target: string, reason: string) => void;
  hideAd: (id: string) => void;
  notRelevantAd: (id: string) => void;
}

const UnsaidCtx = createContext<Ctx | null>(null);

export function UnsaidProvider({ children }: { children: ReactNode }) {
  const [db, setDb] = useState<DB>(() => seed());
  useEffect(() => { setDb(load()); }, []);
  useEffect(() => { save(db); }, [db]);

  const set = (fn: (d: DB) => DB) => setDb((d) => fn(d));

  const me = useMemo(() => {
    const id = db.session.userId || db.currentUserId || "u_astha";
    const u = db.users.find((x) => x.id === id) || db.users[0];
    return {
      ...u,
      traits: db.aiUnderstanding > 0 ? db.traits : u.traits,
      identity: db.identity || u.identity,
      aiUnderstanding: db.aiUnderstanding > 0 ? db.aiUnderstanding : u.aiUnderstanding,
    };
  }, [db]);

  const compatWithMe = (u: User) => compatibility(me.traits, u.traits);

  const userById = (id?: string) => db.users.find((u) => u.id === id);
  const userByUsername = (u: string) => db.users.find((x) => x.username === u);

  const ctx: Ctx = {
    db, set, me,
    isAuthed: !!db.session.userId,
    isGuest: db.session.isGuest && !db.session.userId,
    userById, userByUsername, compatWithMe,

    answerDecision(decisionId, choice, impact) {
      set((d) => {
        const t = { ...d.traits };
        for (const k of Object.keys(impact) as (keyof Traits)[]) {
          const pair = impact[k]!;
          const delta = choice === "A" ? pair[0] : pair[1];
          t[k] = clamp(t[k] + delta);
        }
        const answered = [...d.decisionsAnswered, { decisionId, choice, ts: Date.now() }];
        const understanding = clamp(
          Math.round(Math.min(95, answered.length * 5 + Math.random() * 6)),
        );
        return { ...d, traits: t, decisionsAnswered: answered, aiUnderstanding: understanding };
      });
    },

    revealMindprint() {
      set((d) => {
        const ident = classifyIdentity(d.traits);
        return {
          ...d, identity: ident,
          mindprintHistory: [...d.mindprintHistory, { ts: Date.now(), identity: ident, traits: { ...d.traits } }],
        };
      });
    },

    signup(data) {
      const username = (data.username || "").trim().toLowerCase();
      if (!username || username.length < 3) return { ok: false, error: "Username too short." };
      if (db.users.some((u) => u.username === username)) return { ok: false, error: "Username taken." };
      const id = uid("u");
      const newUser: User = {
        id, username, displayName: data.displayName || username.toUpperCase(),
        identity: db.identity || classifyIdentity(db.traits),
        bio: data.bio || "", country: data.country || "India", countryFlag: data.countryFlag || "🇮🇳",
        countryVisibility: "full", avatarUrl: data.avatarUrl, avatarSeed: username,
        isPrivate: data.isPrivate ?? false, traits: db.traits,
        aiUnderstanding: db.aiUnderstanding || 60,
        followerIds: [], followingIds: [], closeMindIds: [],
        followRequestIds: [], blockedIds: [], mutedIds: [], restrictedIds: [],
      };
      set((d) => ({
        ...d, users: [...d.users, newUser],
        session: { userId: id, isGuest: false }, currentUserId: id,
      }));
      return { ok: true };
    },

    login(usernameOrEmail, password) {
      const u = db.users.find((x) => x.username === usernameOrEmail.toLowerCase());
      if (!u) return { ok: false, error: "WE DON'T KNOW THAT MIND." };
      if (!password) return { ok: false, error: "THAT PASSWORD DOESN'T MATCH THIS MIND." };
      set((d) => ({ ...d, session: { userId: u.id, isGuest: false }, currentUserId: u.id }));
      return { ok: true };
    },

    logout() { set((d) => ({ ...d, session: { userId: null, isGuest: true } })); },

    toggleReaction(itemId, kind) {
      set((d) => {
        const uid_ = me.id;
        const existing = d.reactions.find((r) => r.itemId === itemId && r.userId === uid_ && r.kind === kind);
        const filtered = d.reactions.filter((r) => !(r.itemId === itemId && r.userId === uid_ && (r.kind === "like" || r.kind === "feel" || r.kind === "nope")));
        return { ...d, reactions: existing ? filtered : [...filtered, { itemId, userId: uid_, kind }] };
      });
    },

    voteDecision(itemId, choice) {
      set((d) => {
        const has = d.reactions.find((r) => r.itemId === itemId && r.userId === me.id && (r.kind === "voteA" || r.kind === "voteB"));
        if (has) return d; // prevent duplicate
        const stream = d.stream.map((s) => {
          if (s.id !== itemId) return s;
          return { ...s,
            optionAVotes: (s.optionAVotes || 0) + (choice === "A" ? 1 : 0),
            optionBVotes: (s.optionBVotes || 0) + (choice === "B" ? 1 : 0),
          };
        });
        return { ...d, stream, reactions: [...d.reactions, { itemId, userId: me.id, kind: choice === "A" ? "voteA" : "voteB" }] };
      });
    },

    toggleSave(itemId, collectionId = "col_all") {
      set((d) => {
        const isSaved = d.saved.includes(itemId);
        const saved = isSaved ? d.saved.filter((x) => x !== itemId) : [...d.saved, itemId];
        const collections = d.collections.map((c) => {
          if (c.id !== collectionId && c.id !== "col_all") return c;
          if (isSaved) return { ...c, itemIds: c.itemIds.filter((x) => x !== itemId) };
          return c.itemIds.includes(itemId) ? c : { ...c, itemIds: [itemId, ...c.itemIds] };
        });
        return { ...d, saved, collections };
      });
    },

    addComment(itemId, text, parentId) {
      const c: Comment = { id: uid("c"), itemId, authorId: me.id, text, parentId, createdAt: Date.now(), likes: 0 };
      set((d) => ({ ...d, comments: [...d.comments, c] }));
      return c;
    },

    toggleFollow(userId) {
      set((d) => {
        const target = d.users.find((u) => u.id === userId); if (!target) return d;
        const meUser = d.users.find((u) => u.id === me.id)!;
        const following = meUser.followingIds.includes(userId);
        if (following) {
          return {
            ...d, users: d.users.map((u) =>
              u.id === me.id ? { ...u, followingIds: u.followingIds.filter((x) => x !== userId) } :
              u.id === userId ? { ...u, followerIds: u.followerIds.filter((x) => x !== me.id) } : u),
          };
        }
        if (target.isPrivate) {
          return { ...d, followRequests: [...d.followRequests, { from: me.id, to: userId, ts: Date.now() }] };
        }
        return {
          ...d, users: d.users.map((u) =>
            u.id === me.id ? { ...u, followingIds: [...u.followingIds, userId] } :
            u.id === userId ? { ...u, followerIds: [...u.followerIds, me.id] } : u),
        };
      });
    },

    acceptRequest(fromId) {
      set((d) => ({
        ...d,
        followRequests: d.followRequests.filter((r) => !(r.from === fromId && r.to === me.id)),
        users: d.users.map((u) =>
          u.id === me.id ? { ...u, followerIds: [...u.followerIds, fromId] } :
          u.id === fromId ? { ...u, followingIds: [...u.followingIds, me.id] } : u),
      }));
    },
    declineRequest(fromId) {
      set((d) => ({ ...d, followRequests: d.followRequests.filter((r) => !(r.from === fromId && r.to === me.id)) }));
    },

    createPost(data) {
      const item: StreamItem = {
        id: uid("s"), kind: (data.kind as any) || "thought", authorId: me.id,
        text: data.text || "", createdAt: Date.now(), visibility: data.visibility || "public",
        optionA: data.optionA, optionB: data.optionB, optionAVotes: data.optionA ? 0 : undefined, optionBVotes: data.optionB ? 0 : undefined,
      };
      set((d) => ({ ...d, stream: [item, ...d.stream] }));
      return item;
    },
    editPost(id, text) { set((d) => ({ ...d, stream: d.stream.map((s) => s.id === id ? { ...s, text, edited: true } : s) })); },
    archivePost(id) { set((d) => ({ ...d, stream: d.stream.map((s) => s.id === id ? { ...s, archived: true } : s) })); },
    deletePost(id) { set((d) => ({ ...d, stream: d.stream.filter((s) => s.id !== id) })); },

    sendMessage(conversationId, text, replyToId) {
      const msg: Message = { id: uid("m"), conversationId, senderId: me.id, text, createdAt: Date.now(), replyToId, read: false };
      set((d) => ({
        ...d, messages: [...d.messages, msg],
        conversations: d.conversations.map((c) => c.id === conversationId ? { ...c, lastMessageAt: msg.createdAt } : c),
      }));
      return msg;
    },
    unsendMessage(id) { set((d) => ({ ...d, messages: d.messages.map((m) => m.id === id ? { ...m, unsent: true, text: "" } : m) })); },
    reactMessage(id, emoji) {
      set((d) => ({ ...d, messages: d.messages.map((m) => {
        if (m.id !== id) return m;
        const others = (m.reactions || []).filter((r) => r.userId !== me.id);
        return { ...m, reactions: [...others, { userId: me.id, emoji }] };
      })}));
    },
    markConversationRead(id) {
      set((d) => ({ ...d, messages: d.messages.map((m) => m.conversationId === id ? { ...m, read: true } : m) }));
    },
    markNotificationsRead() {
      set((d) => ({ ...d, notifications: d.notifications.map((n) => ({ ...n, read: true })) }));
    },
    updateSettings(patch) { set((d) => ({ ...d, settings: { ...d.settings, ...patch } })); },
    updateProfile(patch) {
      set((d) => ({ ...d, users: d.users.map((u) => u.id === me.id ? { ...u, ...patch } : u) }));
    },
    block(id) { set((d) => ({ ...d, users: d.users.map((u) => u.id === me.id ? { ...u, blockedIds: [...new Set([...u.blockedIds, id])] } : u) })); },
    mute(id) { set((d) => ({ ...d, users: d.users.map((u) => u.id === me.id ? { ...u, mutedIds: [...new Set([...u.mutedIds, id])] } : u) })); },
    restrict(id) { set((d) => ({ ...d, users: d.users.map((u) => u.id === me.id ? { ...u, restrictedIds: [...new Set([...u.restrictedIds, id])] } : u) })); },
    report() { /* mock */ },
    hideAd(id) { set((d) => ({ ...d, adPrefs: { ...d.adPrefs, hidden: [...d.adPrefs.hidden, id] } })); },
    notRelevantAd(id) { set((d) => ({ ...d, adPrefs: { ...d.adPrefs, notRelevant: [...d.adPrefs.notRelevant, id] } })); },
  };

  return <UnsaidCtx.Provider value={ctx}>{children}</UnsaidCtx.Provider>;
}

export function useUnsaid() {
  const c = useContext(UnsaidCtx);
  if (!c) throw new Error("useUnsaid must be used within UnsaidProvider");
  return c;
}

export function useConversationMessages(conversationId: string) {
  const { db } = useUnsaid();
  return db.messages.filter((m) => m.conversationId === conversationId).sort((a, b) => a.createdAt - b.createdAt);
}
