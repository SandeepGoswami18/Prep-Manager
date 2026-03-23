import { pgTable, text, integer, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const userProgressTable = pgTable("user_progress", {
  id: text("id").primaryKey().default("default"),
  xp: integer("xp").notNull().default(0),
  level: integer("level").notNull().default(1),
  streak: integer("streak").notNull().default(0),
  completedAlgorithms: json("completed_algorithms").$type<string[]>().notNull().default([]),
  lastActiveDate: text("last_active_date"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertProgressSchema = createInsertSchema(userProgressTable).omit({ updatedAt: true });
export type InsertProgress = z.infer<typeof insertProgressSchema>;
export type UserProgressRow = typeof userProgressTable.$inferSelect;
