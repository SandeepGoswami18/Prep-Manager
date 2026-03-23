import { Router, type IRouter } from "express";
import { z } from "zod";

const router: IRouter = Router();

const ExplainRequestSchema = z.object({
  algorithm: z.string(),
  stepDescription: z.string(),
  variables: z.record(z.unknown()).optional(),
});

const hinglishTemplates: Record<string, string[]> = {
  bubble_sort: [
    "Bubble Sort mein hum adjacent elements ko compare karte hain aur agar bada element pehle aata hai toh swap karte hain.",
    "Har pass mein sabse bada unsorted element apni sahi jagah bubble up ho jaata hai.",
    "Is step mein hum do elements ko compare kar rahe hain - agar galat order mein hain toh swap karenge.",
  ],
  binary_search: [
    "Binary Search mein hum array ko baar baar aadha karte jaate hain aur target ki taraf badhte hain.",
    "Yaha mid calculate kiya. Agar target se bada hai toh left side dekho, chhota hai toh right side.",
    "O(log n) time mein element dhundhta hai - bahut efficient!",
  ],
  bfs: [
    "BFS mein pehle saare neighbors visit karte hain, phir unke neighbors.",
    "Queue use hoti hai BFS mein - FIFO order mein nodes process hote hain.",
    "Level by level traversal hota hai BFS mein.",
  ],
  dfs: [
    "DFS mein ek path ko end tak follow karte hain phir backtrack karte hain.",
    "Stack (ya recursion) use hota hai DFS mein.",
    "Maze solving aur cycle detection mein DFS bahut useful hai.",
  ],
  default: [
    "Is step mein algorithm agle operation ke liye taiyari kar raha hai.",
    "Variables update ho rahe hain aur state change ho raha hai.",
    "Yeh ek important step hai jo algorithm ko aage le jaata hai.",
  ],
};

function generateHinglish(algorithm: string, stepDescription: string): string {
  const templates = hinglishTemplates[algorithm] ?? hinglishTemplates.default;
  const template = templates[Math.floor(Math.random() * templates.length)];
  return `${template} — "${stepDescription}"`;
}

router.post("/explain", (req, res) => {
  const parsed = ExplainRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request" });
    return;
  }

  const { algorithm, stepDescription, variables } = parsed.data;
  const hinglish = generateHinglish(algorithm, stepDescription);

  res.json({
    explanation: `Algorithm: ${algorithm}. Step: ${stepDescription}. Variables: ${JSON.stringify(variables ?? {})}`,
    hinglish,
  });
});

export default router;
