import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import simulateRouter from "./simulate.js";
import explainRouter from "./explain.js";
import compareRouter from "./compare.js";
import progressRouter from "./progress.js";
import problemsRouter from "./problems.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use(simulateRouter);
router.use(explainRouter);
router.use(compareRouter);
router.use(progressRouter);
router.use(problemsRouter);

export default router;
