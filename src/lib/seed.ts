import "server-only";

import { encryptJson, hashPassword, newId, orderRef } from "./crypto";
import { scoreTest } from "./score";
import type { AssessmentResult, Database, User } from "./types";
import { getTest } from "@/content/tests";

function daysAgo(days: number, hour = 10): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
}

function answers(ids: string[], values: number[]): Record<string, number> {
  return Object.fromEntries(ids.map((id, index) => [id, values[index]]));
}

export function createInitialDb(): Database {
  const demoUser: User = {
    id: newId(),
    name: "Sari Anindya",
    email: "demo@psikotesdiri.id",
    passwordHash: hashPassword("demo1234"),
    createdAt: daysAgo(140),
  };

  const sampleResults: Array<{
    slug: string;
    values: number[];
    days: number;
    unlocked: boolean;
    anonymous?: boolean;
  }> = [
    { slug: "tingkat-stres", values: [4, 4, 4, 1, 1, 4, 1, 1, 4, 4], days: 120, unlocked: false },
    { slug: "kepribadian-big-five", values: [4, 4, 1, 1, 3, 3, 2, 2, 2, 2, 3, 3, 4, 3, 1, 1, 2, 2, 3, 2], days: 70, unlocked: true },
    { slug: "burnout-kerja", values: [4, 4, 3, 4, 3, 3, 3, 3, 1, 1, 2, 1], days: 48, unlocked: false },
    { slug: "tingkat-kecemasan", values: [2, 2, 2, 1, 2, 1, 2], days: 32, unlocked: false },
    { slug: "tingkat-stres", values: [3, 3, 3, 1, 2, 3, 2, 2, 3, 2], days: 60, unlocked: false },
    { slug: "tingkat-stres", values: [1, 1, 1, 3, 3, 1, 3, 3, 1, 1], days: 18, unlocked: true },
  ];

  const results: AssessmentResult[] = sampleResults.flatMap((sample) => {
    const test = getTest(sample.slug);
    if (!test) return [];
    const answerMap = answers(test.questions.map((question) => question.id), sample.values);
    return [
      {
        id: newId(),
        ref: orderRef("PSK"),
        userId: demoUser.id,
        testSlug: test.slug,
        testTitle: test.title,
        anonymous: sample.anonymous ?? false,
        displayName: demoUser.name,
        answersEnc: encryptJson(answerMap),
        computed: scoreTest(test, answerMap),
        unlocked: sample.unlocked,
        createdAt: daysAgo(sample.days),
      },
    ];
  });

  return {
    users: [demoUser],
    results,
    bookings: [
      {
        id: newId(),
        ref: orderRef("BKG"),
        userId: demoUser.id,
        professionalSlug: "ratna-prameswari",
        professionalName: "Ratna Prameswari",
        date: daysAgo(-3).slice(0, 10),
        time: "19:00",
        price: 275000,
        method: "QRIS",
        status: "confirmed",
        createdAt: daysAgo(2),
      },
    ],
    purchases: [
      {
        id: newId(),
        ref: orderRef("PAY"),
        userId: demoUser.id,
        kind: "session",
        refId: "ratna-prameswari",
        label: "Sesi konseling — Ratna Prameswari",
        amount: 275000,
        method: "QRIS",
        status: "paid",
        createdAt: daysAgo(2),
      },
    ],
    topics: [
      {
        id: newId(),
        userId: null,
        authorName: "LangkahKecil",
        title: "Cara berhenti merasa bersalah saat istirahat?",
        body: "Belakangan ini tiap kali aku duduk santai tanpa ngapa-ngapain, muncul rasa bersalah kayak ada yang harusnya aku kerjain. Padahal badan udah capek banget. Ada yang pernah ngalamin? Gimana cara kalian ngatasinnya?",
        tag: "Self-care",
        likes: 24,
        createdAt: daysAgo(3, 9),
        replies: [
          {
            id: newId(),
            userId: null,
            authorName: "TeduhSore",
            body: "Aku mulai dengan nganggep istirahat sebagai bagian dari pekerjaan itu sendiri. Kalau baterai habis, kerja juga ikut jelek. Jadi istirahat bukan hadiah, tapi kebutuhan.",
            createdAt: daysAgo(3, 13),
          },
          {
            id: newId(),
            userId: null,
            authorName: "KopiPagi",
            body: "Yang ngebantu aku: nulis tiga hal yang udah aku selesaiin hari itu sebelum istirahat. Jadi otak punya bukti kalau aku nggak 'males', cuma butuh jeda.",
            createdAt: daysAgo(2, 10),
          },
        ],
      },
      {
        id: newId(),
        userId: null,
        authorName: "Rani_22",
        title: "Quarter-life crisis: mulai dari mana ya?",
        body: "Umur 22, baru lulus, kerja pertama nggak sesuai ekspektasi. Temen-temen keliatan udah punya jalur masing-masing. Aku bingung mau lanjut di sini atau mulai dari nol. Ada yang punya cerita serupa?",
        tag: "Karier",
        likes: 38,
        createdAt: daysAgo(4, 20),
        replies: [
          {
            id: newId(),
            userId: null,
            authorName: "JalanPelan",
            body: "Aku dulu ganti arah di umur 25 dan ngerasa telat banget. Ternyata semua skill dari kerja sebelumnya tetap kepake. Nggak ada usaha yang bener-bener buang waktu.",
            createdAt: daysAgo(3, 8),
          },
        ],
      },
      {
        id: newId(),
        userId: null,
        authorName: "GugupSelalu",
        title: "Aku sering panic sebelum presentasi",
        body: "Tiap mau presentasi, tangan gemeter dan suara jadi susah keluar. Udah coba latihan di depan cermin tapi tetep panic pas di depan orang. Ada teknik yang beneran membantu?",
        tag: "Akademik",
        likes: 17,
        createdAt: daysAgo(6, 11),
        replies: [
          {
            id: newId(),
            userId: null,
            authorName: "TenangBertahap",
            body: "Aku nyoba grounding 5-4-3-2-1 sebelum masuk ruangan. Nggak langsung hilang, tapi cukup bikin aku bisa mulai ngomong. Sisanya jadi lebih gampang.",
            createdAt: daysAgo(5, 16),
          },
          {
            id: newId(),
            userId: null,
            authorName: "LangkahKecil",
            body: "Latihan di depan satu orang yang aman dulu, bukan langsung di depan cermin. Buat aku, keberadaan orang yang beneran dengerin lebih mirip situasi aslinya.",
            createdAt: daysAgo(4, 9),
          },
        ],
      },
      {
        id: newId(),
        userId: null,
        authorName: "MawarKelabu",
        title: "Hal kecil yang bantu banget waktu burnout",
        body: "Aku mau share: yang paling ngebantu aku bukan liburan panjang, tapi mutusin nggak buka laptop setelah jam 8 malam selama dua minggu. Kecil, tapi badan kerasa lebih punya ruang. Kalian punya versi kecilnya?",
        tag: "Self-care",
        likes: 41,
        createdAt: daysAgo(8, 19),
        replies: [
          {
            id: newId(),
            userId: null,
            authorName: "TeduhSore",
            body: "Aku mulai jalan pagi 15 menit tanpa headphones. Nggak produktif, nggak ada target. Ternyata itu yang bikin kepala lebih lega.",
            createdAt: daysAgo(7, 7),
          },
        ],
      },
    ],
  };
}
