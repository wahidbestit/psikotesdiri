export const SITE = {
  name: "Psikotes Diri",
  domain: "psikotesdiri.id",
  tagline: "Ruang untuk mengenal diri, pelan-pelan.",
  description:
    "Asesmen psikologi mandiri yang hangat, tervalidasi, dan terhubung dengan konseling profesional. Mulai dari mengenal dirimu.",
  reportPrice: 29000,
  nav: [
    { href: "/tes", label: "Tes" },
    { href: "/konseling", label: "Konseling" },
    { href: "/artikel", label: "Artikel" },
    { href: "/komunitas", label: "Komunitas" },
  ],
  crisis: {
    label: "Butuh bantuan segera?",
    text: "Jika kamu berada dalam krisis atau memiliki pikiran untuk menyakiti diri, hubungi 119 ext. 8 atau layanan kesehatan jiwa terdekat.",
  },
  stats: [
    { value: "12.400+", label: "refleksi terselesaikan" },
    { value: "4", label: "asesmen tervalidasi" },
    { value: "6", label: "psikolog & mentor" },
    { value: "4,9/5", label: "penilaian pengguna" },
  ],
  trust: [
    "Berbasis pendekatan psikologi yang banyak diteliti",
    "Bisa dikerjakan anonim tanpa akun",
    "Data jawaban disimpan terenkripsi",
  ],
} as const;

export const PAYMENT_METHODS = [
  { id: "qris", label: "QRIS", hint: "Scan dari semua e-wallet" },
  { id: "ewallet", label: "E-Wallet", hint: "GoPay, OVO, DANA" },
  { id: "bank", label: "Transfer Bank", hint: "BCA, Mandiri, BNI" },
  { id: "card", label: "Kartu Kredit", hint: "Visa / Mastercard" },
] as const;

export const COMMUNITY_TAGS = ["Semua", "Self-care", "Karier", "Akademik", "Relasi"] as const;
