import { Router, type IRouter } from "express";
import { z } from "zod";
import { runAlgorithm, getComplexity } from "./simulate.js";

const router: IRouter = Router();

const CompareRequestSchema = z.object({
  algorithm1: z.string(),
  algorithm2: z.string(),
  input: z.array(z.unknown()),
});

router.post("/compare", (req, res) => {
  const parsed = CompareRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request" });
    return;
  }

  const { algorithm1, algorithm2, input } = parsed.data;

  const steps1 = runAlgorithm(algorithm1, input);
  const steps2 = runAlgorithm(algorithm2, input);
  const complexity1 = getComplexity(algorithm1);
  const complexity2 = getComplexity(algorithm2);

  const winner = steps1.length <= steps2.length ? algorithm1 : algorithm2;

  res.json({
    algorithm1: {
      algorithm: algorithm1,
      steps: steps1,
      totalSteps: steps1.length,
      timeComplexity: complexity1.time,
      spaceComplexity: complexity1.space,
      metadata: { inputSize: input.length },
    },
    algorithm2: {
      algorithm: algorithm2,
      steps: steps2,
      totalSteps: steps2.length,
      timeComplexity: complexity2.time,
      spaceComplexity: complexity2.space,
      metadata: { inputSize: input.length },
    },
    comparison: {
      winner,
      timeComplexityRatio: `${complexity1.time} vs ${complexity2.time}`,
      stepsRatio: steps2.length > 0 ? steps1.length / steps2.length : 1,
    },
  });
});

export default router;
