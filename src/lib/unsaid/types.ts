export type TraitKey = "loyalty" | "ego" | "chaos" | "empathy" | "risk" | "availability";
export type Traits = Record<TraitKey, number>;

export interface User {
  id: string;
  username: string;
  displayName: string;
  identity: string;
  bio: string;
  country: string;
  countryFlag: string;
  countryVisibility: "full" | "flag" | "hidden";
  avatarUrl?: string;
  avatarSeed: string;
  isPrivate: boolean;
  traits: Traits;
  aiUnderstanding: number; // 0..100
  compatibility?: number; // vs current user, computed
  followerIds: string[];
  followingIds: string[];
  closeMindIds: string[];
  followRequestIds: string[];
  blockedIds: string[];
  mutedIds: string[];
  restrictedIds: string[];
}

export type StreamKind =
  | "thought"
  | "post"
  | "question"
  | "decision"
  | "mind-drop"
  | "ai-observation"
  | "collision"
  | "mind-sync"
  | "global-moment"
  | "outside"
  | "sponsored";

export interface StreamItem {
  id: string;
  kind: StreamKind;
  authorId?: string;
  text?: string;
  imageUrl?: string;
  createdAt: number;
  language?: string;
  translations?: Record<string, string>;
  visibility?: "public" | "followers" | "close" | "only-me";
  // for decisions
  optionA?: string;
  optionB?: string;
  optionAVotes?: number;
  optionBVotes?: number;
  // for observations
  observationNumber?: number;
  basedOn?: string;
  // collision
  otherUserId?: string;
  disagreement?: number;
  // sponsored
  sponsor?: string;
  cta?: string;
  // editing
  edited?: boolean;
  archived?: boolean;
  topics?: string[];
}

export interface Comment {
  id: string;
  itemId: string;
  authorId: string;
  text: string;
  parentId?: string;
  createdAt: number;
  likes: number;
  liked?: boolean;
  edited?: boolean;
}

export interface Reaction {
  itemId: string;
  userId: string;
  kind: "like" | "feel" | "nope" | "voteA" | "voteB";
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  createdAt: number;
  replyToId?: string;
  reactions?: { userId: string; emoji: string }[];
  unsent?: boolean;
  read?: boolean;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  lastMessageAt: number;
  isRequest?: boolean;
  isMindSync?: boolean;
  mindSyncMatch?: number;
}

export interface Notification {
  id: string;
  kind: "follow" | "reaction" | "comment" | "reply" | "mention" | "message" | "request" | "mind-sync" | "mindprint" | "wrapped";
  actorId?: string;
  itemId?: string;
  text: string;
  createdAt: number;
  read?: boolean;
  href?: string;
}

export interface Collection {
  id: string;
  name: string;
  itemIds: string[];
}

export interface Session {
  userId: string | null;
  isGuest: boolean;
}

export interface Decision {
  id: string;
  text: string;
  optionA: string;
  optionB: string;
  traitImpact: Partial<Record<TraitKey, [number, number]>>; // [A delta, B delta]
  category: string;
}
