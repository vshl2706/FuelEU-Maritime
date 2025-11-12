import { Router } from "express";
import { computeComplianceBalance } from "../../../core/application/usecases/ComputeCB";
import { RouteRepository } from "../../outbound/postgres/RouteRepository";

const router = Router();
const repo = new RouteRepository();

router.get("/cb", async (req, res) => {
  const routes = await repo.getAll();
  const cbData = routes.map(r => ({
    routeId: r.routeId,
    cb: computeComplianceBalance(r)
  }));
  res.json(cbData);
});

export default router;
