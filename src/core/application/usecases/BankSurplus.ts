export function bankSurplus(cb: number): number {
  if (cb <= 0) throw new Error("Cannot bank negative or zero CB");
  return cb; // stored in DB as bank entry
}
