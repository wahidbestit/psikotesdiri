import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { AuthShell } from "@/components/auth-shell";
import { getCurrentUser } from "@/lib/session";
import { safeNextPath } from "@/lib/utils";

type Props = {
  searchParams: Promise<{ next?: string; klaim?: string }>;
};

export const metadata: Metadata = {
  title: "Daftar",
  description: "Buat akun gratis Psikotes Diri dan simpan riwayat tes psikologimu.",
};

export default async function RegisterPage({ searchParams }: Props) {
  const query = await searchParams;
  const next = safeNextPath(query.next);
  const claim = query.klaim?.trim();

  const user = await getCurrentUser();
  if (user) redirect(next);

  return (
    <AuthShell>
      <AuthForm mode="register" next={next} claimResultId={claim} />
    </AuthShell>
  );
}
