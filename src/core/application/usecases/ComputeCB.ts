import { Route } from "../../domain/entities/Route";

const TARGET_INTENSITY_2025 = 89.3368;
const ENERGY_FACTOR = 41000; // MJ/t

export function computeComplianceBalance(route: Route): number {
  const target = TARGET_INTENSITY_2025;
  const actual = route.ghgIntensity;
  const energy = route.fuelConsumption * ENERGY_FACTOR;
  return (target - actual) * energy;
}
