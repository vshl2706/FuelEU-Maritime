export function applyBanked(banked: number, deficit: number): { applied: number, remaining: number } {
  if (banked <= 0) throw new Error("No banked CB available");
  const applied = Math.min(banked, Math.abs(deficit));
  return { applied, remaining: banked - applied };
}
