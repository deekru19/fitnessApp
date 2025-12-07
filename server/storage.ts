import { users, stepCounts, type User, type InsertUser, type StepCount, type InsertStepCount } from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByGoogleId(googleId: string): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, data: Partial<User>): Promise<User | undefined>;
  deleteUser(id: string): Promise<void>;
  
  getStepCount(userId: string, date: string): Promise<StepCount | undefined>;
  getStepCountsByUser(userId: string): Promise<StepCount[]>;
  getAllStepCountsForDate(date: string): Promise<StepCount[]>;
  upsertStepCount(data: InsertStepCount): Promise<StepCount>;
  getTotalStepsByUser(userId: string): Promise<number>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async getUserByGoogleId(googleId: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.googleId, googleId));
    return user || undefined;
  }

  async getAllUsers(): Promise<User[]> {
    return db.select().from(users).orderBy(desc(users.createdAt));
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: string, data: Partial<User>): Promise<User | undefined> {
    const [user] = await db.update(users).set(data).where(eq(users.id, id)).returning();
    return user || undefined;
  }

  async deleteUser(id: string): Promise<void> {
    await db.delete(users).where(eq(users.id, id));
  }

  async getStepCount(userId: string, date: string): Promise<StepCount | undefined> {
    const [stepCount] = await db
      .select()
      .from(stepCounts)
      .where(and(eq(stepCounts.userId, userId), eq(stepCounts.date, date)));
    return stepCount || undefined;
  }

  async getStepCountsByUser(userId: string): Promise<StepCount[]> {
    return db
      .select()
      .from(stepCounts)
      .where(eq(stepCounts.userId, userId))
      .orderBy(desc(stepCounts.date));
  }

  async getAllStepCountsForDate(date: string): Promise<StepCount[]> {
    return db
      .select()
      .from(stepCounts)
      .where(eq(stepCounts.date, date));
  }

  async upsertStepCount(data: InsertStepCount): Promise<StepCount> {
    const existing = await this.getStepCount(data.userId, data.date);
    if (existing) {
      const [updated] = await db
        .update(stepCounts)
        .set({ steps: data.steps })
        .where(eq(stepCounts.id, existing.id))
        .returning();
      return updated;
    }
    const [created] = await db.insert(stepCounts).values(data).returning();
    return created;
  }

  async getTotalStepsByUser(userId: string): Promise<number> {
    const result = await db
      .select({ total: sql<number>`COALESCE(SUM(${stepCounts.steps}), 0)` })
      .from(stepCounts)
      .where(eq(stepCounts.userId, userId));
    return Number(result[0]?.total ?? 0);
  }
}

export const storage = new DatabaseStorage();
