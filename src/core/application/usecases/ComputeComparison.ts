export function computeComparison(baseline: number, comparison: number) {
  const percentDiff = ((comparison / baseline) - 1) * 100;
  const compliant = comparison <= baseline;
  return { percentDiff, compliant };
}
