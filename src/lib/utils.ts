export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function safeNextPath(value: string | undefined, fallback = "/dashboard"): string {
  if (!value) return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return fallback;
  }
  if (/[\u0000-\u001f]/.test(value)) return fallback;
  if (value === "/masuk" || value === "/daftar" || value.startsWith("/masuk?") || value.startsWith("/daftar?")) {
    return fallback;
  }
  return value;
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function formatShortDate(value: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function formatDateTime(value: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function formatSessionDate(value: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export function timeAgo(value: string): string {
  const diff = Date.now() - new Date(value).getTime();
  const minutes = Math.round(diff / 60000);
  if (minutes < 1) return "baru saja";
  if (minutes < 60) return `${minutes} menit lalu`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} hari lalu`;
  const months = Math.round(days / 30);
  if (months < 12) return `${months} bulan lalu`;
  return `${Math.round(months / 12)} tahun lalu`;
}

export function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 19) return "Selamat sore";
  return "Selamat malam";
}

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export const ACCENT = {
  sage: {
    soft: "bg-sage",
    softer: "bg-sage/45",
    strong: "bg-forest",
    text: "text-forest",
    border: "border-sage-deep",
    hex: "#dde7d8",
  },
  apricot: {
    soft: "bg-apricot-soft",
    softer: "bg-apricot-soft/60",
    strong: "bg-apricot",
    text: "text-[#8a4e22]",
    border: "border-apricot",
    hex: "#f8e0c9",
  },
  lilac: {
    soft: "bg-lilac",
    softer: "bg-lilac/50",
    strong: "bg-lilac-deep",
    text: "text-[#5a4a7d]",
    border: "border-lilac-deep",
    hex: "#dcd4ec",
  },
  sky: {
    soft: "bg-sky",
    softer: "bg-sky/50",
    strong: "bg-sky-deep",
    text: "text-[#2f5f70]",
    border: "border-sky-deep",
    hex: "#d6e6ec",
  },
} as const;

export const TONE = {
  calm: { label: "Tenang", className: "bg-sage text-forest", bar: "bg-forest" },
  watch: { label: "Waspada", className: "bg-apricot-soft text-[#8a4e22]", bar: "bg-apricot" },
  alert: { label: "Perlu perhatian", className: "bg-clay-soft text-clay", bar: "bg-clay" },
  neutral: { label: "Profil", className: "bg-lilac text-[#5a4a7d]", bar: "bg-lilac-deep" },
} as const;
