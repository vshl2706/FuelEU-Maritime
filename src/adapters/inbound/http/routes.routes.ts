import { Router } from "express";
import { RouteRepository } from "../../outbound/postgres/RouteRepository";
import { computeComparison } from "../../../core/application/usecases/ComputeComparison";

const router = Router();
const repo = new RouteRepository();

router.get("/", async (_, res) => {
  const routes = await repo.getAll();
  res.json(routes);
});

router.post("/:id/baseline", async (req, res) => {
  const id = parseInt(req.params.id);
  await repo.setBaseline(id);
  res.json({ message: "Baseline updated" });
});

router.get("/comparison", async (_, res) => {
  const baseline = await repo.getBaseline();
  const routes = await repo.getAll();
  if (!baseline) return res.status(400).json({ error: "No baseline set" });

  const results = routes
    .filter(r => !r.isBaseline)
    .map(r => ({
      routeId: r.routeId,
      ghgIntensity: r.ghgIntensity,
      ...computeComparison(baseline.ghgIntensity, r.ghgIntensity)
    }));

  res.json(results);
});

export default router;
