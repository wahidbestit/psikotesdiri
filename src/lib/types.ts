export type Tone = "calm" | "watch" | "alert" | "neutral";

export type ScaleOption = {
  label: string;
  value: number;
  hint?: string;
};

export type TestQuestion = {
  id: string;
  text: string;
  dimension?: string;
  reverse?: boolean;
};

export type TestDimension = {
  key: string;
  label: string;
  short: string;
  description: string;
};

export type TestBand = {
  id: string;
  label: string;
  min: number;
  max: number;
  tone: Tone;
  headline: string;
  summary: string;
  signs: string[];
  strengths: string[];
  growth: string[];
  actions: string[];
  articleSlug: string;
};

export type Archetype = {
  key: string;
  title: string;
  line: string;
  description: string;
};

export type TestReportSection = {
  title: string;
  body: string;
  points?: string[];
};

export type PsyTest = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  description: string;
  intro: string[];
  durationMin: number;
  icon: "waves" | "flame" | "wind" | "compass";
  accent: "sage" | "apricot" | "lilac" | "sky";
  options: ScaleOption[];
  questions: TestQuestion[];
  scoring:
    | { kind: "scale"; dimensions?: TestDimension[]; bands: TestBand[] }
    | { kind: "profile"; dimensions: TestDimension[]; archetypes: Archetype[] };
  benefits: string[];
  audience: string;
  disclaimer: string;
  traitNotes?: Record<string, { high: string; low: string }>;
  reportExtras: TestReportSection[];
};

export type ComputedDimension = {
  key: string;
  label: string;
  short: string;
  score: number;
  max: number;
  percent: number;
  level: "Rendah" | "Sedang" | "Tinggi";
};

export type ComputedResult = {
  kind: "scale" | "profile";
  headline: string;
  subline: string;
  bandId?: string;
  bandLabel?: string;
  tone: Tone;
  total: { score: number; max: number; percent: number };
  dimensions: ComputedDimension[];
  archetypeKey?: string;
};

export type AssessmentResult = {
  id: string;
  ref: string;
  userId: string | null;
  testSlug: string;
  testTitle: string;
  anonymous: boolean;
  displayName: string;
  answersEnc: string;
  computed: ComputedResult;
  unlocked: boolean;
  createdAt: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
};

export type PublicUser = Pick<User, "id" | "name" | "email" | "createdAt">;

export type Booking = {
  id: string;
  ref: string;
  userId: string;
  professionalSlug: string;
  professionalName: string;
  date: string;
  time: string;
  price: number;
  method: string;
  status: "confirmed" | "completed" | "cancelled";
  createdAt: string;
};

export type Purchase = {
  id: string;
  ref: string;
  userId: string | null;
  kind: "report" | "session";
  refId: string;
  label: string;
  amount: number;
  method: string;
  status: "paid";
  createdAt: string;
};

export type CommunityReply = {
  id: string;
  userId: string | null;
  authorName: string;
  body: string;
  createdAt: string;
};

export type CommunityTopic = {
  id: string;
  userId: string | null;
  authorName: string;
  title: string;
  body: string;
  tag: string;
  likes: number;
  createdAt: string;
  replies: CommunityReply[];
};

export type Database = {
  users: User[];
  results: AssessmentResult[];
  bookings: Booking[];
  purchases: Purchase[];
  topics: CommunityTopic[];
};

export type Professional = {
  slug: string;
  name: string;
  title: string;
  initials: string;
  accent: "sage" | "apricot" | "lilac" | "sky";
  focus: string[];
  bio: string;
  education: string;
  experienceYears: number;
  price: number;
  rating: number;
  reviewCount: number;
  languages: string[];
  approach: string;
  quote: string;
};

export type ArticleSection = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
  quote?: string;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMin: number;
  date: string;
  accent: "sage" | "apricot" | "lilac" | "sky";
  sections: ArticleSection[];
};
