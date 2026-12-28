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
  title: "Masuk",
  description: "Masuk ke akun Psikotes Diri untuk melihat riwayat tes dan jadwal konseling.",
};

export default async function LoginPage({ searchParams }: Props) {
  const query = await searchParams;
  const next = safeNextPath(query.next);
  const claim = query.klaim?.trim();

  const user = await getCurrentUser();
  if (user) redirect(next);

  return (
    <AuthShell>
      <AuthForm mode="login" next={next} claimResultId={claim} />
    </AuthShell>
  );
}
