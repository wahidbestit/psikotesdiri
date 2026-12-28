import type { Professional } from "@/lib/types";

export const PROFESSIONALS: Professional[] = [
  {
    slug: "ratna-prameswari",
    name: "Ratna Prameswari",
    title: "M.Psi., Psikolog Klinis",
    initials: "RP",
    accent: "sage",
    focus: ["Kecemasan", "Burnout", "Manajemen stres"],
    bio: "Ratna mendampingi dewasa muda yang mengalami kecemasan, kelelahan kronis, dan kesulitan menyeimbangkan tuntutan hidup. Pendekatannya hangat dan terstruktur, dengan fokus pada keterampilan yang bisa dipraktikkan sehari-hari.",
    education: "Magister Psikologi Klinis, Universitas Indonesia",
    experienceYears: 8,
    price: 275000,
    rating: 4.9,
    reviewCount: 128,
    languages: ["Indonesia", "Inggris"],
    approach: "Cognitive Behavioral Therapy (CBT) & ACT",
    quote:
      "Pemulihan dimulai ketika kita berhenti memperlakukan diri sendiri sebagai proyek yang harus segera selesai.",
  },
  {
    slug: "bagas-nugraha",
    name: "Bagas Nugraha",
    title: "M.Psi., Psikolog",
    initials: "BN",
    accent: "apricot",
    focus: ["Karier", "Quarter-life crisis", "Pengembangan diri"],
    bio: "Bagas bekerja dengan profesional muda dan mahasiswa tingkat akhir yang merasa kehilangan arah. Sesi bersamanya membantu memetakan nilai, minat, dan langkah karier yang realistis tanpa tekanan ekspektasi orang lain.",
    education: "Magister Psikologi, Universitas Gadjah Mada",
    experienceYears: 6,
    price: 225000,
    rating: 4.8,
    reviewCount: 96,
    languages: ["Indonesia"],
    approach: "Konseling karier & Solution-Focused Brief Therapy",
    quote:
      "Rencana hidup tidak harus selesai dalam satu malam. Yang penting, langkah berikutnya jujur.",
  },
  {
    slug: "ayu-larasati",
    name: "Ayu Larasati",
    title: "S.Psi., M.A.",
    initials: "AL",
    accent: "lilac",
    focus: ["Relasi", "Keluarga", "Komunikasi"],
    bio: "Ayu membantu individu dan pasangan membangun komunikasi yang lebih sehat, menetapkan batas, serta memulihkan rasa aman dalam relasi. Ia percaya perubahan relasi dimulai dari cara kita memperlakukan diri sendiri.",
    education: "Master of Arts in Counseling Psychology, Universitas Padjadjaran",
    experienceYears: 7,
    price: 250000,
    rating: 4.9,
    reviewCount: 112,
    languages: ["Indonesia", "Inggris"],
    approach: "Emotionally Focused Therapy (EFT)",
    quote:
      "Batas yang sehat bukan tembok. Ia adalah pintu yang kamu sendiri tahu kapan membukanya.",
  },
  {
    slug: "dimas-prakoso",
    name: "Dimas Prakoso",
    title: "M.Psi., Psikolog",
    initials: "DP",
    accent: "sky",
    focus: ["Remaja", "Akademik", "Kepercayaan diri"],
    bio: "Dimas berpengalaman mendampingi remaja dan mahasiswa yang menghadapi tekanan akademik, kecemasan sosial, serta kebingungan identitas. Sesi dirancang agar terasa aman dan tidak menghakimi.",
    education: "Magister Psikologi Profesi, Universitas Airlangga",
    experienceYears: 5,
    price: 200000,
    rating: 4.8,
    reviewCount: 74,
    languages: ["Indonesia"],
    approach: "CBT & Psikologi positif",
    quote:
      "Tidak semua kemajuan terlihat dari nilai. Sebagian muncul dari keberanian mencoba hal yang tadinya dihindari.",
  },
  {
    slug: "nadia-rahmawati",
    name: "Nadia Rahmawati",
    title: "M.Psi., Psikolog Klinis",
    initials: "NR",
    accent: "sage",
    focus: ["Trauma", "Serangan panik", "Regulasi emosi"],
    bio: "Nadia menangani pengalaman traumatis, panik, dan kesulitan mengelola emosi dengan pendekatan yang lembut dan berbasis bukti. Ia mengutamakan rasa aman dan kendali klien dalam setiap sesi.",
    education: "Magister Psikologi Klinis, Universitas Indonesia",
    experienceYears: 9,
    price: 300000,
    rating: 5,
    reviewCount: 143,
    languages: ["Indonesia", "Inggris"],
    approach: "EMDR & Trauma-Informed CBT",
    quote:
      "Kamu tidak perlu menceritakan semuanya sekaligus. Kita bisa berjalan dengan kecepatan yang kamu pilih.",
  },
  {
    slug: "yoga-pratama",
    name: "Yoga Pratama",
    title: "S.Psi., Mentor Karier",
    initials: "YP",
    accent: "apricot",
    focus: ["Produktivitas", "Prokrastinasi", "Tujuan hidup"],
    bio: "Yoga mendampingi orang yang ingin membangun sistem kerja lebih sehat, keluar dari prokrastinasi kronis, dan menemukan ritme produktivitas yang tidak mengorbankan kesehatan.",
    education: "Sarjana Psikologi, Institut Teknologi Bandung",
    experienceYears: 4,
    price: 175000,
    rating: 4.7,
    reviewCount: 61,
    languages: ["Indonesia"],
    approach: "Coaching & habit design",
    quote:
      "Produktivitas yang berkelanjutan dimulai dari sistem yang memaafkan hari buruk.",
  },
];

export const PROFESSIONAL_BY_SLUG = new Map(
  PROFESSIONALS.map((professional) => [professional.slug, professional]),
);

export function getProfessional(slug: string): Professional | undefined {
  return PROFESSIONAL_BY_SLUG.get(slug);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}
