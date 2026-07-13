import type { Comment, Conversation, Decision, Message, Notification, StreamItem, User } from "./types";

export const IDENTITIES = [
  "THE SILENT CHAOTIC", "THE LOYAL DESTROYER", "THE SOFT MANIPULATOR", "THE MORAL HYPOCRITE",
  "THE EMOTIONAL STRATEGIST", "THE BEAUTIFUL PROBLEM", "THE CONTROLLED DISASTER",
  "THE DANGEROUS EMPATH", "THE RUTHLESS OPTIMIST", "THE LOGICAL ROMANTIC",
  "THE PRIVATE STORM", "THE HUMAN PARADOX", "THE QUIET REBEL", "THE HOPEFUL CYNIC",
  "THE ARCHITECT OF FEELINGS", "THE NIGHTLY OBSERVER", "THE GENTLE ARSONIST",
  "THE HONEST LIAR", "THE PATIENT VOLCANO", "THE MIDNIGHT MORALIST",
];

export const COUNTRIES: { name: string; flag: string; code: string }[] = [
  { name: "India", flag: "🇮🇳", code: "IN" },
  { name: "United States", flag: "🇺🇸", code: "US" },
  { name: "Brazil", flag: "🇧🇷", code: "BR" },
  { name: "Japan", flag: "🇯🇵", code: "JP" },
  { name: "United Kingdom", flag: "🇬🇧", code: "GB" },
  { name: "South Korea", flag: "🇰🇷", code: "KR" },
  { name: "Germany", flag: "🇩🇪", code: "DE" },
  { name: "France", flag: "🇫🇷", code: "FR" },
  { name: "Australia", flag: "🇦🇺", code: "AU" },
  { name: "Canada", flag: "🇨🇦", code: "CA" },
  { name: "Mexico", flag: "🇲🇽", code: "MX" },
  { name: "Spain", flag: "🇪🇸", code: "ES" },
  { name: "Indonesia", flag: "🇮🇩", code: "ID" },
  { name: "Turkey", flag: "🇹🇷", code: "TR" },
  { name: "Argentina", flag: "🇦🇷", code: "AR" },
];

const now = Date.now();
const mins = (m: number) => now - m * 60_000;

export const SEED_USERS: User[] = [
  {
    id: "u_astha", username: "asthethinks", displayName: "ASTHA", identity: "THE SILENT CHAOTIC",
    bio: "Overthinking professionally.", country: "India", countryFlag: "🇮🇳", countryVisibility: "full",
    avatarSeed: "astha", isPrivate: false,
    traits: { loyalty: 94, ego: 81, chaos: 76, empathy: 68, risk: 31, availability: 12 },
    aiUnderstanding: 87, followerIds: ["u_luna", "u_noah", "u_kai", "u_mira"],
    followingIds: ["u_luna", "u_mira", "u_ren"], closeMindIds: ["u_luna"],
    followRequestIds: ["u_zeke"], blockedIds: [], mutedIds: [], restrictedIds: [],
  },
  {
    id: "u_luna", username: "silentnoise", displayName: "LUNA REIS", identity: "THE BEAUTIFUL PROBLEM",
    bio: "I say less than I think.", country: "Brazil", countryFlag: "🇧🇷", countryVisibility: "full",
    avatarSeed: "luna-brazil", isPrivate: false,
    traits: { loyalty: 88, ego: 72, chaos: 74, empathy: 71, risk: 38, availability: 22 },
    aiUnderstanding: 91, compatibility: 91,
    followerIds: ["u_astha", "u_kai"], followingIds: ["u_astha", "u_ren"],
    closeMindIds: [], followRequestIds: [], blockedIds: [], mutedIds: [], restrictedIds: [],
  },
  {
    id: "u_noah", username: "coldlogic", displayName: "NOAH", identity: "THE RUTHLESS OPTIMIST",
    bio: "Feelings are data with bad formatting.", country: "Germany", countryFlag: "🇩🇪", countryVisibility: "full",
    avatarSeed: "noah-de", isPrivate: true,
    traits: { loyalty: 31, ego: 62, chaos: 22, empathy: 19, risk: 91, availability: 40 },
    aiUnderstanding: 78, compatibility: 8,
    followerIds: [], followingIds: [], closeMindIds: [],
    followRequestIds: [], blockedIds: [], mutedIds: [], restrictedIds: [],
  },
  {
    id: "u_mira", username: "midnightdamage", displayName: "MIRA", identity: "THE PRIVATE STORM",
    bio: "Awake when the world isn't.", country: "United States", countryFlag: "🇺🇸", countryVisibility: "full",
    avatarSeed: "mira-us", isPrivate: false,
    traits: { loyalty: 72, ego: 55, chaos: 82, empathy: 63, risk: 44, availability: 18 },
    aiUnderstanding: 74, compatibility: 82,
    followerIds: ["u_astha"], followingIds: ["u_astha", "u_kai"],
    closeMindIds: [], followRequestIds: [], blockedIds: [], mutedIds: [], restrictedIds: [],
  },
  {
    id: "u_kai", username: "almostokay", displayName: "KAI", identity: "THE LOGICAL ROMANTIC",
    bio: "Softness disguised as syntax.", country: "Japan", countryFlag: "🇯🇵", countryVisibility: "full",
    avatarSeed: "kai-jp", isPrivate: false,
    traits: { loyalty: 82, ego: 42, chaos: 38, empathy: 78, risk: 28, availability: 55 },
    aiUnderstanding: 69, compatibility: 64,
    followerIds: ["u_astha"], followingIds: ["u_astha"], closeMindIds: [],
    followRequestIds: [], blockedIds: [], mutedIds: [], restrictedIds: [],
  },
  {
    id: "u_ren", username: "quietfire", displayName: "REN", identity: "THE GENTLE ARSONIST",
    bio: "Burning quietly. On purpose.", country: "South Korea", countryFlag: "🇰🇷", countryVisibility: "full",
    avatarSeed: "ren-kr", isPrivate: false,
    traits: { loyalty: 68, ego: 66, chaos: 78, empathy: 52, risk: 62, availability: 30 },
    aiUnderstanding: 71, compatibility: 58,
    followerIds: ["u_astha"], followingIds: [], closeMindIds: [],
    followRequestIds: [], blockedIds: [], mutedIds: [], restrictedIds: [],
  },
  {
    id: "u_zeke", username: "honestliar", displayName: "ZEKE", identity: "THE HONEST LIAR",
    bio: "I tell the truth sideways.", country: "Mexico", countryFlag: "🇲🇽", countryVisibility: "full",
    avatarSeed: "zeke-mx", isPrivate: false,
    traits: { loyalty: 44, ego: 78, chaos: 71, empathy: 58, risk: 66, availability: 34 },
    aiUnderstanding: 66, compatibility: 47,
    followerIds: [], followingIds: [], closeMindIds: [],
    followRequestIds: [], blockedIds: [], mutedIds: [], restrictedIds: [],
  },
];

// Extend to ~30 users procedurally
const NAMES = [
  ["ANA", "quietstatic", "Argentina", "🇦🇷"],
  ["THIAGO", "beforemidnight", "Brazil", "🇧🇷"],
  ["ISLA", "notmyname", "United Kingdom", "🇬🇧"],
  ["ARJUN", "loudsilent", "India", "🇮🇳"],
  ["YUNA", "quietfog", "South Korea", "🇰🇷"],
  ["HANNA", "papercuts", "Germany", "🇩🇪"],
  ["MATEO", "halfawake", "Spain", "🇪🇸"],
  ["SANA", "smallriots", "Indonesia", "🇮🇩"],
  ["ELIF", "toolate", "Turkey", "🇹🇷"],
  ["OMAR", "thirdthoughts", "France", "🇫🇷"],
  ["LEO", "unsentletters", "Australia", "🇦🇺"],
  ["NORA", "quietapology", "Canada", "🇨🇦"],
  ["DIYA", "afterthought", "India", "🇮🇳"],
  ["JIN", "roomtone", "Japan", "🇯🇵"],
  ["CARLA", "openwindow", "Mexico", "🇲🇽"],
  ["SIA", "tinyriot", "India", "🇮🇳"],
  ["FINN", "warmstatic", "United States", "🇺🇸"],
  ["BEA", "afterrain", "Brazil", "🇧🇷"],
  ["HUGO", "thelongway", "France", "🇫🇷"],
  ["ZARA", "lowsignal", "United Kingdom", "🇬🇧"],
  ["EVA", "greysunday", "Spain", "🇪🇸"],
  ["KENJI", "farlight", "Japan", "🇯🇵"],
  ["MAYA", "cornerroom", "India", "🇮🇳"],
] as const;

for (const [display, username, country, flag] of NAMES) {
  const seed = username + country;
  const id = "u_" + username;
  SEED_USERS.push({
    id, username, displayName: display, identity: IDENTITIES[SEED_USERS.length % IDENTITIES.length],
    bio: "", country, countryFlag: flag, countryVisibility: "full",
    avatarSeed: seed, isPrivate: Math.random() < 0.2,
    traits: {
      loyalty: 30 + ((seed.length * 7) % 65),
      ego: 20 + ((seed.length * 13) % 75),
      chaos: 20 + ((seed.length * 17) % 75),
      empathy: 20 + ((seed.length * 19) % 75),
      risk: 20 + ((seed.length * 23) % 75),
      availability: 10 + ((seed.length * 29) % 65),
    },
    aiUnderstanding: 55 + ((seed.length * 11) % 40),
    followerIds: [], followingIds: [], closeMindIds: [],
    followRequestIds: [], blockedIds: [], mutedIds: [], restrictedIds: [],
  });
}

// 52 psychologically interesting binary decisions
export const DECISIONS: Decision[] = [
  { id: "d1", category: "memory", text: "Would you erase one person from your memory if they forgot you too?", optionA: "ERASE THEM", optionB: "KEEP THE PAIN", traitImpact: { chaos: [8, -2], empathy: [-4, 6], loyalty: [-6, 8] } },
  { id: "d2", category: "trust", text: "Would you forgive cheating if they confessed before you found out?", optionA: "FORGIVE", optionB: "LEAVE", traitImpact: { empathy: [6, -2], loyalty: [4, -6] } },
  { id: "d3", category: "identity", text: "Would you rather be deeply loved or completely understood?", optionA: "LOVED", optionB: "UNDERSTOOD", traitImpact: { availability: [6, -4], empathy: [4, 6] } },
  { id: "d4", category: "money", text: "Would you take ₹10 crore if everyone you know forgot you?", optionA: "TAKE IT", optionB: "REFUSE", traitImpact: { risk: [8, -4], loyalty: [-6, 8], ego: [4, -2] } },
  { id: "d5", category: "morality", text: "If nobody could ever know, would you make the same moral choice?", optionA: "YES", optionB: "NO", traitImpact: { empathy: [6, -6], ego: [-4, 6] } },
  { id: "d6", category: "revenge", text: "Would you ruin one person's life to save your own peace?", optionA: "DO IT", optionB: "HOLD BACK", traitImpact: { chaos: [8, -2], empathy: [-8, 6] } },
  { id: "d7", category: "regret", text: "Would you undo your biggest mistake if it cost your best friend?", optionA: "UNDO IT", optionB: "KEEP IT", traitImpact: { loyalty: [-8, 8], ego: [6, -2] } },
  { id: "d8", category: "loyalty", text: "Would you lie under oath to protect a family member?", optionA: "LIE", optionB: "TELL TRUTH", traitImpact: { loyalty: [8, -6], empathy: [4, -2] } },
  { id: "d9", category: "risk", text: "Would you quit tomorrow with no plan if you knew you'd survive?", optionA: "QUIT", optionB: "STAY", traitImpact: { risk: [10, -6], chaos: [6, -2] } },
  { id: "d10", category: "fear", text: "Would you read every message someone sent about you?", optionA: "READ ALL", optionB: "NEVER", traitImpact: { chaos: [6, -2], ego: [4, -2] } },
  { id: "d11", category: "relationships", text: "Would you date someone who's honest but boring?", optionA: "YES", optionB: "NO", traitImpact: { availability: [6, -4], risk: [-4, 6] } },
  { id: "d12", category: "career", text: "Would you accept a job you hate for double the salary?", optionA: "TAKE IT", optionB: "REFUSE", traitImpact: { risk: [-4, 6], empathy: [-4, 6] } },
  { id: "d13", category: "friendship", text: "Would you end a 10-year friendship over a lie?", optionA: "END IT", optionB: "STAY", traitImpact: { loyalty: [-6, 8], ego: [6, -2] } },
  { id: "d14", category: "family", text: "Would you cut off a parent to protect your peace?", optionA: "CUT OFF", optionB: "KEEP TIES", traitImpact: { loyalty: [-6, 8], availability: [-4, 4] } },
  { id: "d15", category: "ego", text: "Would you accept praise you know you didn't deserve?", optionA: "ACCEPT", optionB: "DECLINE", traitImpact: { ego: [8, -6] } },
  { id: "d16", category: "identity", text: "Would you rather feel too much or feel nothing?", optionA: "TOO MUCH", optionB: "NOTHING", traitImpact: { empathy: [8, -8], availability: [6, -8] } },
  { id: "d17", category: "morality", text: "Would you steal to feed someone else's child?", optionA: "STEAL", optionB: "DON'T", traitImpact: { empathy: [8, -4], risk: [6, -4] } },
  { id: "d18", category: "regret", text: "Would you meet your 15-year-old self if they'd hate you now?", optionA: "MEET THEM", optionB: "NO", traitImpact: { empathy: [4, -2], ego: [-4, 6] } },
  { id: "d19", category: "trust", text: "Would you trust someone who never apologizes but always changes?", optionA: "YES", optionB: "NO", traitImpact: { empathy: [6, -4] } },
  { id: "d20", category: "hypothetical", text: "Would you know exactly when you'll die?", optionA: "KNOW", optionB: "DON'T", traitImpact: { risk: [8, -6] } },
  { id: "d21", category: "love", text: "Would you stay if love became routine but safe?", optionA: "STAY", optionB: "LEAVE", traitImpact: { loyalty: [6, -4], risk: [-4, 8] } },
  { id: "d22", category: "revenge", text: "Would you leak someone's secret if it exposed a real harm?", optionA: "LEAK", optionB: "STAY QUIET", traitImpact: { chaos: [6, -2], empathy: [4, -2] } },
  { id: "d23", category: "chaos", text: "Would you send the message you never sent?", optionA: "SEND IT", optionB: "DELETE", traitImpact: { chaos: [8, -4], availability: [8, -6] } },
  { id: "d24", category: "money", text: "Would you take a friend's inheritance if they offered it?", optionA: "ACCEPT", optionB: "REFUSE", traitImpact: { ego: [6, -4] } },
  { id: "d25", category: "risk", text: "Would you move to a country you've never visited for love?", optionA: "GO", optionB: "STAY", traitImpact: { risk: [10, -6], availability: [6, -4] } },
  { id: "d26", category: "fear", text: "Would you read the last message from someone who's gone?", optionA: "READ", optionB: "NEVER", traitImpact: { empathy: [6, -4], availability: [4, -4] } },
  { id: "d27", category: "identity", text: "Would you swap your best trait for your worst fear disappearing?", optionA: "SWAP", optionB: "KEEP", traitImpact: { ego: [-6, 6], risk: [4, -4] } },
  { id: "d28", category: "friendship", text: "Would you tell a friend their partner is cheating?", optionA: "TELL", optionB: "STAY OUT", traitImpact: { loyalty: [6, -6], empathy: [6, -4] } },
  { id: "d29", category: "career", text: "Would you sabotage a coworker who sabotaged you first?", optionA: "YES", optionB: "NO", traitImpact: { chaos: [6, -4], empathy: [-6, 6] } },
  { id: "d30", category: "family", text: "Would you name your child after someone who broke your heart?", optionA: "YES", optionB: "NO", traitImpact: { loyalty: [6, -2], chaos: [6, -2] } },
  { id: "d31", category: "trust", text: "Would you trust a stranger with your saddest thought?", optionA: "TRUST", optionB: "DON'T", traitImpact: { availability: [8, -6] } },
  { id: "d32", category: "chaos", text: "Would you burn a bridge on principle?", optionA: "BURN IT", optionB: "KEEP IT", traitImpact: { chaos: [8, -2], ego: [6, -2] } },
  { id: "d33", category: "ego", text: "Would you accept being wrong publicly to be right internally?", optionA: "YES", optionB: "NO", traitImpact: { ego: [-8, 8], empathy: [4, -2] } },
  { id: "d34", category: "love", text: "Would you love someone who couldn't love you back the same way?", optionA: "YES", optionB: "NO", traitImpact: { empathy: [8, -4], availability: [8, -6] } },
  { id: "d35", category: "identity", text: "Would you delete your childhood if you could keep the lessons?", optionA: "DELETE", optionB: "KEEP", traitImpact: { chaos: [8, -4] } },
  { id: "d36", category: "morality", text: "Would you kill one to save five if you had to look them in the eye?", optionA: "YES", optionB: "NO", traitImpact: { risk: [6, -4], empathy: [-4, 6] } },
  { id: "d37", category: "regret", text: "Would you undo the night everything changed?", optionA: "UNDO", optionB: "LIVE WITH IT", traitImpact: { chaos: [-4, 6], empathy: [4, -2] } },
  { id: "d38", category: "risk", text: "Would you take a bet with 50/50 odds to change your life?", optionA: "BET", optionB: "PASS", traitImpact: { risk: [10, -6] } },
  { id: "d39", category: "fear", text: "Would you face the person you owe an apology to today?", optionA: "TODAY", optionB: "NEVER", traitImpact: { availability: [8, -6], empathy: [6, -4] } },
  { id: "d40", category: "friendship", text: "Would you say the honest thing that would cost the friendship?", optionA: "SAY IT", optionB: "SWALLOW IT", traitImpact: { loyalty: [-4, 6], ego: [6, -2] } },
  { id: "d41", category: "trust", text: "Would you give a second chance to someone who never asked for one?", optionA: "YES", optionB: "NO", traitImpact: { empathy: [8, -4], ego: [-4, 6] } },
  { id: "d42", category: "chaos", text: "Would you post the caption you almost posted?", optionA: "POST", optionB: "DELETE", traitImpact: { chaos: [8, -4], availability: [6, -4] } },
  { id: "d43", category: "money", text: "Would you rather be rich alone or poor with the right person?", optionA: "RICH ALONE", optionB: "POOR TOGETHER", traitImpact: { empathy: [-4, 6], availability: [-4, 6], ego: [6, -4] } },
  { id: "d44", category: "career", text: "Would you tell your boss what you really think?", optionA: "TELL", optionB: "HOLD BACK", traitImpact: { risk: [8, -4], ego: [4, -2] } },
  { id: "d45", category: "identity", text: "Would you rather be misunderstood forever or agreed with by everyone?", optionA: "MISUNDERSTOOD", optionB: "AGREED WITH", traitImpact: { chaos: [6, -4], ego: [4, -2] } },
  { id: "d46", category: "regret", text: "Would you call the person you swore never to speak to again?", optionA: "CALL", optionB: "DON'T", traitImpact: { availability: [8, -6] } },
  { id: "d47", category: "love", text: "Would you cross an ocean for someone who wouldn't cross a street?", optionA: "YES", optionB: "NO", traitImpact: { empathy: [8, -6], loyalty: [8, -4] } },
  { id: "d48", category: "morality", text: "Would you turn in a friend for a serious crime?", optionA: "TURN IN", optionB: "PROTECT", traitImpact: { loyalty: [-8, 8], empathy: [4, -2] } },
  { id: "d49", category: "fear", text: "Would you read your own diary from 5 years ago?", optionA: "READ", optionB: "BURN IT", traitImpact: { empathy: [4, -2], availability: [4, -2] } },
  { id: "d50", category: "hypothetical", text: "Would you swap lives with someone for a week and remember it forever?", optionA: "SWAP", optionB: "STAY", traitImpact: { risk: [8, -4] } },
  { id: "d51", category: "chaos", text: "Would you tell everyone what you really think about them, once?", optionA: "TELL", optionB: "NEVER", traitImpact: { chaos: [10, -6], ego: [6, -2] } },
  { id: "d52", category: "identity", text: "Would you keep a version of yourself no one else got to meet?", optionA: "KEEP", optionB: "SHARE", traitImpact: { availability: [-6, 8], chaos: [4, -2] } },
];

// Stream items
export const SEED_STREAM: StreamItem[] = [
  { id: "s1", kind: "thought", authorId: "u_mira", createdAt: mins(4), text: "Maybe I don't miss him.\n\nMaybe I just want him to regret losing me.", language: "en" },
  { id: "s2", kind: "decision", createdAt: mins(9), text: "YOUR PARTNER CHEATED ONCE.\nThey confessed immediately.\nThey spent two years rebuilding your trust.\nDO YOU FORGIVE?", optionA: "FORGIVE", optionB: "LEAVE", optionAVotes: 79294, optionBVotes: 104997 },
  { id: "s3", kind: "ai-observation", createdAt: mins(15), observationNumber: 4821, text: "Humans who describe themselves as loyal abandon people faster when money enters the decision.", basedOn: "2.4M decisions" },
  { id: "s4", kind: "thought", authorId: "u_luna", createdAt: mins(22), text: "Talvez eu não sinta falta dele. Talvez eu só queira que ele se arrependa de me perder.", language: "pt", translations: { en: "Maybe I don't miss him. Maybe I just want him to regret losing me." } },
  { id: "s5", kind: "question", authorId: "u_kai", createdAt: mins(31), text: "What's the last thing you almost said out loud?" },
  { id: "s6", kind: "collision", authorId: "u_astha", otherUserId: "u_noah", disagreement: 94, createdAt: mins(40), text: "YOU AND @COLDLOGIC DISAGREE 94%" },
  { id: "s7", kind: "sponsored", createdAt: mins(52), sponsor: "SOUNDROOM", text: "WHAT SONG KNOWS YOU BETTER THAN MOST PEOPLE?", cta: "FIND OUT" },
  { id: "s8", kind: "thought", authorId: "u_ren", createdAt: mins(63), text: "I'm not cold. I'm just done explaining myself in the same three ways." },
  { id: "s9", kind: "global-moment", createdAt: mins(70), text: "🇧🇷 BRAZIL IS THINKING DIFFERENTLY TONIGHT." },
  { id: "s10", kind: "post", authorId: "u_zeke", createdAt: mins(88), text: "The people who love you softly are the ones you should be loudest for." },
  { id: "s11", kind: "outside", createdAt: mins(102), text: "OUTSIDE YOUR MIND\n\n\"Certainty is a discipline, not a feeling.\"" },
  { id: "s12", kind: "mind-drop", authorId: "u_mira", createdAt: mins(120), text: "3AM confession: I still google their name." },
  { id: "s13", kind: "thought", authorId: "u_kai", createdAt: mins(150), text: "私は言うより多くを考える。", language: "ja", translations: { en: "I think more than I say." } },
  { id: "s14", kind: "decision", createdAt: mins(180), text: "You get one message to send. Anyone. They will read it. They will never respond.\n\nDO YOU SEND IT?", optionA: "SEND", optionB: "DON'T", optionAVotes: 62111, optionBVotes: 48210 },
  { id: "s15", kind: "ai-observation", createdAt: mins(210), observationNumber: 4822, text: "The most forgiving minds also block the fastest.", basedOn: "812k relationships" },
];

export const SEED_COMMENTS: Comment[] = [
  { id: "c1", itemId: "s1", authorId: "u_luna", text: "This is my whole month in two lines.", createdAt: mins(2), likes: 42 },
  { id: "c2", itemId: "s1", authorId: "u_kai", text: "You didn't lose them. They lost the version of you they didn't fight for.", createdAt: mins(1), likes: 128, parentId: undefined },
  { id: "c3", itemId: "s1", authorId: "u_astha", text: "Both.", createdAt: mins(0), likes: 9, parentId: "c2" },
  { id: "c4", itemId: "s2", authorId: "u_noah", text: "Statistically, second chances have a 68% failure rate.", createdAt: mins(5), likes: 22 },
  { id: "c5", itemId: "s2", authorId: "u_mira", text: "That's a very cold way to say 'I'd leave'.", createdAt: mins(4), likes: 61, parentId: "c4" },
];

export const SEED_CONVERSATIONS: Conversation[] = [
  { id: "conv_luna", participantIds: ["u_astha", "u_luna"], lastMessageAt: mins(3) },
  { id: "conv_kai", participantIds: ["u_astha", "u_kai"], lastMessageAt: mins(120) },
  { id: "conv_req_zeke", participantIds: ["u_astha", "u_zeke"], lastMessageAt: mins(300), isRequest: true },
  { id: "conv_ms", participantIds: ["u_astha", "u_luna"], lastMessageAt: mins(9), isMindSync: true, mindSyncMatch: 91 },
];

export const SEED_MESSAGES: Message[] = [
  { id: "m1", conversationId: "conv_luna", senderId: "u_luna", text: "You up?", createdAt: mins(10), read: true },
  { id: "m2", conversationId: "conv_luna", senderId: "u_astha", text: "Always.", createdAt: mins(9), read: true },
  { id: "m3", conversationId: "conv_luna", senderId: "u_luna", text: "The world gets more honest after midnight.", createdAt: mins(8), read: true },
  { id: "m4", conversationId: "conv_luna", senderId: "u_astha", text: "So do I.", createdAt: mins(7), read: true, replyToId: "m3" },
  { id: "m5", conversationId: "conv_luna", senderId: "u_luna", text: "Swipe this message ←", createdAt: mins(3), read: false },
  { id: "m6", conversationId: "conv_kai", senderId: "u_kai", text: "Are you sleeping enough?", createdAt: mins(120), read: true },
  { id: "m7", conversationId: "conv_req_zeke", senderId: "u_zeke", text: "hey — I think we agree on 89% of the last 20.", createdAt: mins(300), read: false },
  { id: "m8", conversationId: "conv_ms", senderId: "u_luna", text: "Do you ever miss a version of yourself that doesn't exist anymore?", createdAt: mins(9), read: true },
];

export const SEED_NOTIFICATIONS: Notification[] = [
  { id: "n1", kind: "mind-sync", text: "AI FOUND SOMEONE WHOSE BRAIN IS THINKING LIKE YOURS.", createdAt: mins(2), href: "/mind-sync" },
  { id: "n2", kind: "reaction", actorId: "u_luna", itemId: "s1", text: "LUNA felt your thought.", createdAt: mins(15) },
  { id: "n3", kind: "follow", actorId: "u_kai", text: "KAI followed you.", createdAt: mins(60), href: "/profile/almostokay" },
  { id: "n4", kind: "comment", actorId: "u_noah", itemId: "s2", text: "NOAH commented on a decision you voted on.", createdAt: mins(90) },
  { id: "n5", kind: "request", actorId: "u_zeke", text: "ZEKE requested to follow you.", createdAt: mins(240), href: "/notifications" },
  { id: "n6", kind: "mindprint", text: "AI UPDATED YOUR MINDPRINT. You are 8% more chaotic.", createdAt: mins(720) },
];

export const WORLD_MOODS = [
  { flag: "🇮🇳", country: "INDIA", mood: "OVERTHINKING" },
  { flag: "🇧🇷", country: "BRAZIL", mood: "CHAOTIC" },
  { flag: "🇯🇵", country: "JAPAN", mood: "EMOTIONALLY SILENT" },
  { flag: "🇺🇸", country: "USA", mood: "WANTS TO QUIT" },
  { flag: "🇰🇷", country: "SOUTH KOREA", mood: "QUIETLY BURNING" },
  { flag: "🇩🇪", country: "GERMANY", mood: "STRUCTURED CHAOS" },
];

export const LIVE_ACTIVITY = [
  "Someone in Tokyo found an 88% Mind Sync.",
  "Two minds in India and Mexico disagreed after 31 identical answers.",
  "A 94% Mind Sync disappeared offline.",
  "Brazil is thinking differently tonight.",
  "A mind in Seoul just crossed 90% AI understanding.",
];

export const DISCOVER_SECTIONS = [
  "THINKING NOW", "MINDS LIKE YOU", "MINDS NOTHING LIKE YOU", "NEW MINDS",
  "MINDS FROM THE WORLD", "PEOPLE YOU FOLLOW", "PERSONALITY COLLISIONS",
  "THE WORLD DISAGREES", "RISING THOUGHTS", "MIDNIGHT THOUGHTS",
  "GLOBAL QUESTIONS", "RARE OPINIONS", "COUNTRIES THINKING DIFFERENTLY",
];
