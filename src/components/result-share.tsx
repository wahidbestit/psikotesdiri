"use client";

import { useState } from "react";
import { Check, Download, Link2, Loader2, Share2 } from "lucide-react";

type ShareData = {
  title: string;
  headline: string;
  subline: string;
  percent: number;
  scoreText: string;
  bandLabel: string;
  tone: "calm" | "watch" | "alert" | "neutral";
  name: string;
  anonymous: boolean;
  date: string;
  traits: Array<{ label: string; percent: number }>;
};

const TONE_ACCENT: Record<ShareData["tone"], string> = {
  calm: "#16594a",
  watch: "#c37c3f",
  alert: "#a94d36",
  neutral: "#7a67a8",
};

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function ResultShare({ data }: { data: ShareData }) {
  const [busy, setBusy] = useState<null | "download" | "share">(null);
  const [toast, setToast] = useState<string | null>(null);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(null), 2800);
  }

  function drawCard(): HTMLCanvasElement {
    const width = 1080;
    const height = 1350;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas tidak tersedia");

    const cream = "#f7f2e9";
    const ink = "#17231e";
    const muted = "#5e6a61";
    const accent = TONE_ACCENT[data.tone];
    const serif = (size: number, weight = 500) =>
      `${weight} ${size}px Georgia, "Times New Roman", serif`;
    const sans = (size: number, weight = 500) =>
      `${weight} ${size}px "Segoe UI", Arial, sans-serif`;

    ctx.fillStyle = cream;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(23,35,30,0.09)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(1010, 190, 230, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(1010, 190, 150, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(247,223,200,0.55)";
    ctx.beginPath();
    ctx.arc(1050, 80, 90, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#16594a";
    roundRect(ctx, 72, 66, 68, 68, 22);
    ctx.fill();
    ctx.fillStyle = cream;
    ctx.beginPath();
    ctx.moveTo(106, 80);
    ctx.quadraticCurveTo(112, 100, 132, 106);
    ctx.quadraticCurveTo(112, 112, 106, 132);
    ctx.quadraticCurveTo(100, 112, 80, 106);
    ctx.quadraticCurveTo(100, 100, 106, 80);
    ctx.fill();
    ctx.fillStyle = "#e9a66f";
    ctx.beginPath();
    ctx.arc(137, 80, 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = ink;
    ctx.font = serif(42, 600);
    ctx.textAlign = "left";
    ctx.fillText("Psikotes Diri", 160, 110);
    ctx.fillStyle = muted;
    ctx.font = sans(21, 400);
    ctx.fillText("asesmen psikotes mandiri", 161, 138);

    ctx.textAlign = "right";
    ctx.fillStyle = muted;
    ctx.font = sans(20, 600);
    ctx.fillText("HASIL ASESMEN", 1008, 102);
    ctx.font = sans(20, 400);
    ctx.fillText(data.date, 1008, 132);

    ctx.textAlign = "left";
    ctx.fillStyle = muted;
    ctx.font = sans(25, 600);
    ctx.fillText(data.title.toUpperCase(), 72, 262);

    ctx.fillStyle = ink;
    let headlineSize = 72;
    ctx.font = serif(headlineSize, 600);
    let lines = wrapText(ctx, data.headline, 936);
    while (lines.length > 3 && headlineSize > 52) {
      headlineSize -= 4;
      ctx.font = serif(headlineSize, 600);
      lines = wrapText(ctx, data.headline, 936);
    }
    let cursorY = 330;
    for (const line of lines) {
      cursorY += headlineSize;
      ctx.fillText(line, 72, cursorY);
    }
    cursorY += 38;

    ctx.font = sans(22, 600);
    const chipText = `KATEGORI · ${data.bandLabel.toUpperCase()}`;
    const chipWidth = ctx.measureText(chipText).width + 52;
    ctx.fillStyle = "rgba(22,89,74,0.10)";
    roundRect(ctx, 72, cursorY - 12, chipWidth, 48, 24);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.fillText(chipText, 98, cursorY + 19);
    cursorY += 30;

    const cardY = Math.max(700, cursorY + 62);
    const cardHeight = 410;
    ctx.fillStyle = "#fffdf8";
    ctx.strokeStyle = "rgba(23,35,30,0.10)";
    ctx.lineWidth = 2;
    roundRect(ctx, 72, cardY, 936, cardHeight, 40);
    ctx.fill();
    ctx.stroke();

    if (data.traits.length > 0) {
      ctx.fillStyle = muted;
      ctx.font = sans(22, 600);
      ctx.fillText("TIGA DIMENSI TERATAS", 116, cardY + 62);
      data.traits.slice(0, 3).forEach((trait, index) => {
        const y = cardY + 116 + index * 92;
        ctx.fillStyle = ink;
        ctx.font = sans(27, 600);
        ctx.fillText(trait.label, 116, y);
        ctx.textAlign = "right";
        ctx.fillStyle = muted;
        ctx.font = sans(23, 600);
        ctx.fillText(`${trait.percent}%`, 964, y);
        ctx.textAlign = "left";
        ctx.fillStyle = "#ece6d9";
        roundRect(ctx, 116, y + 18, 848, 15, 8);
        ctx.fill();
        ctx.fillStyle = accent;
        roundRect(ctx, 116, y + 18, Math.max(18, (848 * trait.percent) / 100), 15, 8);
        ctx.fill();
      });
    } else {
      ctx.fillStyle = accent;
      ctx.font = serif(150, 600);
      ctx.fillText(`${data.percent}%`, 112, cardY + 196);
      ctx.fillStyle = ink;
      ctx.font = serif(36, 500);
      ctx.fillText(data.bandLabel, 116, cardY + 264);
      ctx.fillStyle = muted;
      ctx.font = sans(24, 400);
      const subLines = wrapText(ctx, data.subline, 780);
      let subY = cardY + 314;
      for (const line of subLines.slice(0, 2)) {
        ctx.fillText(line, 116, subY);
        subY += 36;
      }
      ctx.textAlign = "right";
      ctx.fillStyle = muted;
      ctx.font = sans(21, 500);
      ctx.fillText(data.scoreText, 964, cardY + 196);
      ctx.textAlign = "left";
    }

    ctx.fillStyle = ink;
    ctx.font = serif(30, 500);
    ctx.fillText(
      data.anonymous ? "Untuk Sahabat Anonim" : `Untuk ${data.name}`,
      72,
      1210,
    );
    ctx.fillStyle = muted;
    ctx.font = sans(21, 400);
    ctx.fillText("psikotesdiri.id  ·  kenali dirimu, pelan-pelan", 72, 1248);
    ctx.textAlign = "right";
    ctx.font = sans(17, 400);
    ctx.fillText("Hasil bersifat edukatif, bukan diagnosis.", 1008, 1248);
    ctx.textAlign = "left";

    return canvas;
  }

  async function toBlob(): Promise<Blob> {
    const canvas = drawCard();
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((value) => resolve(value), "image/png"),
    );
    if (!blob) throw new Error("Gagal membuat gambar");
    return blob;
  }

  async function handleDownload() {
    try {
      setBusy("download");
      const blob = await toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "hasil-psikotes-diri.png";
      link.click();
      URL.revokeObjectURL(url);
      notify("Gambar hasil berhasil diunduh.");
    } catch {
      notify("Gambar belum berhasil dibuat. Coba lagi ya.");
    } finally {
      setBusy(null);
    }
  }

  async function handleShare() {
    try {
      setBusy("share");
      const blob = await toBlob();
      const file = new File([blob], "hasil-psikotes-diri.png", { type: "image/png" });
      const shareData: ShareDataForShare = {
        title: `${data.headline} — Psikotes Diri`,
        text: `${data.headline}. Hasil ${data.title} di Psikotes Diri.`,
        files: [file],
      };
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share(shareData);
        notify("Terima kasih sudah membagikan.");
      } else {
        await handleDownload();
        notify("Perangkat ini belum mendukung bagikan langsung — gambar diunduh.");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      notify("Bagikan belum berhasil. Coba unduh gambarnya.");
    } finally {
      setBusy(null);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      notify("Tautan hasil disalin.");
    } catch {
      notify("Tautan belum bisa disalin di browser ini.");
    }
  }

  return (
    <div className="relative">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleShare}
          disabled={busy !== null}
          className="btn btn-primary px-4 py-2.5 text-[0.78rem]"
        >
          {busy === "share" ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Share2 className="h-3.5 w-3.5" />
          )}
          Bagikan hasil
        </button>
        <button
          type="button"
          onClick={handleDownload}
          disabled={busy !== null}
          className="btn btn-secondary px-4 py-2.5 text-[0.78rem]"
        >
          {busy === "download" ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Download className="h-3.5 w-3.5" />
          )}
          Unduh gambar
        </button>
        <button
          type="button"
          onClick={copyLink}
          className="btn btn-ghost px-3 py-2.5 text-[0.78rem] text-muted"
          aria-label="Salin tautan hasil"
          title="Salin tautan"
        >
          <Link2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {toast && (
        <div
          role="status"
          className="absolute top-full left-0 z-10 mt-2 flex items-center gap-2 rounded-xl border border-line bg-paper px-3 py-2 text-[0.72rem] font-medium text-ink shadow-soft"
        >
          <Check className="h-3.5 w-3.5 text-forest" />
          {toast}
        </div>
      )}
    </div>
  );
}

type ShareDataForShare = {
  title: string;
  text: string;
  files: File[];
};
