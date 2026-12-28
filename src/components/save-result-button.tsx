"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, Loader2, Save } from "lucide-react";

export function SaveResultButton({ resultId }: { resultId: string }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function save() {
    setState("loading");
    setMessage(null);
    try {
      const response = await fetch(`/api/results/${resultId}/claim`, { method: "POST" });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error ?? "Hasil belum bisa disimpan.");
      setState("done");
      router.refresh();
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error ? error.message : "Hasil belum bisa disimpan.",
      );
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={save}
        disabled={state === "loading" || state === "done"}
        className="btn btn-secondary px-4 py-2.5 text-[0.78rem]"
      >
        {state === "loading" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : state === "done" ? (
          <Check className="h-3.5 w-3.5 text-forest" />
        ) : (
          <Save className="h-3.5 w-3.5" />
        )}
        {state === "done" ? "Tersimpan di akunmu" : "Simpan ke akun"}
      </button>
      {message && (
        <p role="alert" className="mt-2 max-w-xs text-[0.7rem] text-clay">
          {message}
        </p>
      )}
    </div>
  );
}
