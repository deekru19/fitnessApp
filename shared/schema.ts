import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, date, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  team: text("team"),
  googleId: text("google_id").unique(),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  tokenExpiry: timestamp("token_expiry"),
  syncStatus: text("sync_status").default("pending"),
  lastSyncAt: timestamp("last_sync_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const usersRelations = relations(users, ({ many }) => ({
  stepCounts: many(stepCounts),
}));

export const stepCounts = pgTable("step_counts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: date("date").notNull(),
  steps: integer("steps").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const stepCountsRelations = relations(stepCounts, ({ one }) => ({
  user: one(users, {
    fields: [stepCounts.userId],
    references: [users.id],
  }),
}));

export const insertUserSchema = createInsertSchema(users).pick({
  name: true,
  email: true,
  team: true,
});

export const insertStepCountSchema = createInsertSchema(stepCounts).pick({
  userId: true,
  date: true,
  steps: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertStepCount = z.infer<typeof insertStepCountSchema>;
export type StepCount = typeof stepCounts.$inferSelect;
