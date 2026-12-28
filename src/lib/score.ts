import type {
  ComputedDimension,
  ComputedResult,
  PsyTest,
  TestBand,
  Archetype,
} from "./types";

export class ScoringError extends Error {}

function maxOptionValue(test: PsyTest): number {
  return Math.max(...test.options.map((option) => option.value));
}

function levelFor(percent: number): ComputedDimension["level"] {
  if (percent < 35) return "Rendah";
  if (percent <= 65) return "Sedang";
  return "Tinggi";
}

export function scoreTest(test: PsyTest, answers: Record<string, number>): ComputedResult {
  const maxValue = maxOptionValue(test);
  const validValues = new Set(test.options.map((option) => option.value));

  const normalized: Record<string, number> = {};
  for (const question of test.questions) {
    const answer = answers[question.id];
    if (typeof answer !== "number" || !validValues.has(answer)) {
      throw new ScoringError("Semua pertanyaan harus dijawab sebelum tes dikirim.");
    }
    normalized[question.id] = question.reverse ? maxValue - answer : answer;
  }

  if (test.scoring.kind === "profile") {
    const dimensions: ComputedDimension[] = test.scoring.dimensions.map((dimension) => {
      const questions = test.questions.filter((q) => q.dimension === dimension.key);
      const raw = questions.reduce((sum, q) => sum + (normalized[q.id] ?? 0), 0);
      const max = questions.length * maxValue;
      const percent = Math.round((raw / max) * 100);
      return {
        key: dimension.key,
        label: dimension.label,
        short: dimension.short,
        score: raw,
        max,
        percent,
        level: levelFor(percent),
      };
    });

    const order = test.scoring.dimensions.map((dimension) => dimension.key);
    const ranked = [...dimensions].sort((a, b) => {
      if (b.percent !== a.percent) return b.percent - a.percent;
      return order.indexOf(a.key) - order.indexOf(b.key);
    });
    const pair = `${ranked[0].key}+${ranked[1].key}`;
    const reversedPair = `${ranked[1].key}+${ranked[0].key}`;
    const archetype = test.scoring.archetypes.find(
      (item) => item.key === pair || item.key === reversedPair,
    );
    const archetypeKey = archetype?.key ?? pair;
    const totalPercent = Math.round(
      dimensions.reduce((sum, dimension) => sum + dimension.percent, 0) / dimensions.length,
    );

    return {
      kind: "profile",
      headline: archetype?.title ?? "Profil unikmu",
      subline: archetype?.line ?? "Lima dimensi kepribadian yang saling melengkapi.",
      tone: "neutral",
      total: { score: totalPercent, max: 100, percent: totalPercent },
      dimensions,
      archetypeKey,
    };
  }

  const rawScore = test.questions.reduce((sum, q) => sum + (normalized[q.id] ?? 0), 0);
  const maxScore = test.questions.length * maxValue;
  const percent = Math.round((rawScore / maxScore) * 100);
  const band =
    test.scoring.bands.find((item) => rawScore >= item.min && rawScore <= item.max) ??
    test.scoring.bands[test.scoring.bands.length - 1];

  const dimensions: ComputedDimension[] = (test.scoring.dimensions ?? []).map((dimension) => {
    const questions = test.questions.filter((q) => q.dimension === dimension.key);
    const raw = questions.reduce((sum, q) => sum + (normalized[q.id] ?? 0), 0);
    const max = questions.length * maxValue;
    const dimensionPercent = Math.round((raw / max) * 100);
    return {
      key: dimension.key,
      label: dimension.label,
      short: dimension.short,
      score: raw,
      max,
      percent: dimensionPercent,
      level: levelFor(dimensionPercent),
    };
  });

  return {
    kind: "scale",
    headline: band.headline,
    subline: `Skor ${rawScore} dari ${maxScore} — kategori ${band.label.toLowerCase()}.`,
    bandId: band.id,
    bandLabel: band.label,
    tone: band.tone,
    total: { score: rawScore, max: maxScore, percent },
    dimensions,
  };
}

export function findBand(test: PsyTest, bandId: string | undefined): TestBand | undefined {
  if (bandId && test.scoring.kind === "scale") {
    return test.scoring.bands.find((band) => band.id === bandId);
  }
  return undefined;
}

export function findArchetype(
  test: PsyTest,
  key: string | undefined,
): Archetype | undefined {
  if (key && test.scoring.kind === "profile") {
    return test.scoring.archetypes.find((archetype) => archetype.key === key);
  }
  return undefined;
}
