"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, Loader2 } from "lucide-react";

export function ProfileForm({ name, email }: { name: string; email: string }) {
  const router = useRouter();
  const [value, setValue] = useState(name);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage(null);
    setError(null);

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: value }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok || data.error) {
        throw new Error(data.error ?? "Nama belum bisa disimpan.");
      }
      setMessage("Nama berhasil diperbarui.");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Nama belum bisa disimpan.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-5 space-y-4">
      <div>
        <label htmlFor="profile-name" className="field-label">
          Nama tampilan
        </label>
        <input
          id="profile-name"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          minLength={2}
          maxLength={60}
          required
          className="field"
        />
        <p className="mt-1.5 text-[0.68rem] text-muted">
          Nama ini tampil pada hasil tes yang tersimpan dan aktivitas komunitas.
        </p>
      </div>

      <div>
        <label htmlFor="profile-email" className="field-label">
          Email
        </label>
        <input
          id="profile-email"
          value={email}
          readOnly
          disabled
          className="field bg-cream/60 text-muted"
        />
      </div>

      {error && (
        <p role="alert" className="text-[0.76rem] font-medium text-clay">
          {error}
        </p>
      )}
      {message && (
        <p className="flex items-center gap-1.5 text-[0.76rem] font-medium text-forest">
          <Check className="h-3.5 w-3.5" />
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending || value.trim() === name}
        className="btn btn-primary px-5 py-2.5 text-[0.82rem]"
      >
        {pending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
        Simpan perubahan
      </button>
    </form>
  );
}
