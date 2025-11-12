export interface PoolMember {
  shipId: string;
  cbBefore: number;
  cbAfter?: number;
}

export function createPool(members: PoolMember[]) {
  const totalCB = members.reduce((sum, m) => sum + m.cbBefore, 0);
  if (totalCB < 0) throw new Error("Invalid pool: sum(adjustedCB) < 0");

  // Simplified even distribution
  const avg = totalCB / members.length;
  return members.map(m => ({ ...m, cbAfter: avg }));
}
