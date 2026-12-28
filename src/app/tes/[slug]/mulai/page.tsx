import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TestRunner } from "@/components/test-runner";
import { getTest } from "@/content/tests";
import { getCurrentUser } from "@/lib/session";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const test = getTest(slug);
  return {
    title: test ? `Mengerjakan ${test.title}` : "Tes tidak ditemukan",
    robots: { index: false },
  };
}

export default async function StartTestPage({ params }: Params) {
  const { slug } = await params;
  const test = getTest(slug);
  if (!test) notFound();

  const user = await getCurrentUser();

  return (
    <TestRunner
      isLoggedIn={Boolean(user)}
      test={{
        slug: test.slug,
        title: test.title,
        category: test.category,
        durationMin: test.durationMin,
        questions: test.questions.map((question) => ({
          id: question.id,
          text: question.text,
        })),
        options: test.options,
      }}
    />
  );
}
