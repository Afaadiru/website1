export function calculateAccuracyPoints(
  correct: number,
  total: number,
  mode: "bank-soal" | "tryout"
) {
  const wrong = Math.max(0, total - correct)
  const earned = mode === "tryout" ? 10 + correct * 3 : 5 + correct * 2
  return { correct, wrong, earned }
}
