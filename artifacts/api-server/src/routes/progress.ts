import { Router, type IRouter } from "express";
import { z } from "zod";
import { db } from "@workspace/db";
import { userProgressTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

const UpdateProgressSchema = z.object({
  algorithm: z.string(),
  xpEarned: z.number().int().min(0),
});

const USER_ID = "default";

function calculateLevel(xp: number): number {
  if (xp < 100) return 1;
  if (xp < 300) return 2;
  if (xp < 600) return 3;
  if (xp < 1000) return 4;
  if (xp < 1500) return 5;
  if (xp < 2100) return 6;
  if (xp < 2800) return 7;
  if (xp < 3600) return 8;
  if (xp < 4500) return 9;
  return 10;
}

function updateStreak(lastActiveDate: string | null): { streak: number; newDate: string } {
  const today = new Date().toISOString().split("T")[0];
  if (!lastActiveDate) return { streak: 1, newDate: today };
  
  const last = new Date(lastActiveDate);
  const now = new Date(today);
  const diff = Math.floor((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diff === 0) return { streak: 0, newDate: today };
  if (diff === 1) return { streak: 1, newDate: today };
  return { streak: -1, newDate: today };
}

async function getOrCreateProgress() {
  const existing = await db.select().from(userProgressTable).where(eq(userProgressTable.id, USER_ID)).limit(1);
  
  if (existing.length > 0) return existing[0];
  
  const created = await db.insert(userProgressTable).values({
    id: USER_ID,
    xp: 0,
    level: 1,
    streak: 0,
    completedAlgorithms: [],
    lastActiveDate: null,
  }).returning();
  
  return created[0];
}

router.get("/progress", async (_req, res) => {
  const progress = await getOrCreateProgress();
  res.json({
    xp: progress.xp,
    level: progress.level,
    streak: progress.streak,
    completedAlgorithms: progress.completedAlgorithms,
    lastActiveDate: progress.lastActiveDate,
  });
});

router.post("/progress", async (req, res) => {
  const parsed = UpdateProgressSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request" });
    return;
  }

  const { algorithm, xpEarned } = parsed.data;
  const current = await getOrCreateProgress();
  
  const newXp = current.xp + xpEarned;
  const newLevel = calculateLevel(newXp);
  const completedAlgorithms = current.completedAlgorithms as string[];
  const alreadyCompleted = completedAlgorithms.includes(algorithm);
  const newCompleted = alreadyCompleted ? completedAlgorithms : [...completedAlgorithms, algorithm];
  
  const { streak: streakDelta, newDate } = updateStreak(current.lastActiveDate);
  const newStreak = streakDelta === -1 ? 1 : streakDelta === 0 ? current.streak : current.streak + 1;

  const updated = await db.update(userProgressTable)
    .set({
      xp: newXp,
      level: newLevel,
      streak: newStreak,
      completedAlgorithms: newCompleted,
      lastActiveDate: newDate,
    })
    .where(eq(userProgressTable.id, USER_ID))
    .returning();

  const row = updated[0];
  res.json({
    xp: row.xp,
    level: row.level,
    streak: row.streak,
    completedAlgorithms: row.completedAlgorithms,
    lastActiveDate: row.lastActiveDate,
  });
});

export default router;
