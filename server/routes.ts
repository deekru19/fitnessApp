import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getAuthUrl, getTokensFromCode, getUserInfo, formatDateForDb } from "./googleFit";
import { syncUserSteps, syncAllUsers } from "./syncScheduler";
import { insertUserSchema } from "@shared/schema";
import { z } from "zod";

interface PendingRegistration {
  name: string;
  email: string;
  team?: string;
}

const pendingRegistrations = new Map<string, PendingRegistration>();

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/users", async (req: Request, res: Response) => {
    try {
      const users = await storage.getAllUsers();
      const today = formatDateForDb(new Date());
      
      const usersWithSteps = await Promise.all(
        users.map(async (user) => {
          const todaySteps = await storage.getStepCount(user.id, today);
          const totalSteps = await storage.getTotalStepsByUser(user.id);
          
          return {
            id: user.id,
            name: user.name,
            email: user.email,
            team: user.team,
            todaySteps: todaySteps?.steps || 0,
            totalSteps,
            syncStatus: user.syncStatus || "pending",
            lastSyncAt: user.lastSyncAt,
          };
        })
      );

      res.json(usersWithSteps);
    } catch (error: any) {
      console.error("Error fetching users:", error);
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });

  app.post("/api/register", async (req: Request, res: Response) => {
    try {
      const schema = insertUserSchema.extend({
        name: z.string().min(1, "Name is required"),
        email: z.string().email("Valid email required"),
        team: z.string().optional(),
      });

      const result = schema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: result.error.errors[0].message });
      }

      const { name, email, team } = result.data;

      const existing = await storage.getUserByEmail(email);
      if (existing) {
        return res.status(400).json({ error: "Email already registered" });
      }

      const stateId = Math.random().toString(36).substring(2, 15);
      pendingRegistrations.set(stateId, { name, email, team });

      setTimeout(() => pendingRegistrations.delete(stateId), 10 * 60 * 1000);

      const authUrl = getAuthUrl(stateId);
      res.json({ authUrl, stateId });
    } catch (error: any) {
      console.error("Registration error:", error);
      res.status(500).json({ error: error.message || "Registration failed" });
    }
  });

  app.get("/api/auth/google/callback", async (req: Request, res: Response) => {
    try {
      const { code, state, error: authError } = req.query;

      if (authError) {
        return res.redirect(`/?error=${encodeURIComponent(authError as string)}`);
      }

      if (!code || !state) {
        return res.redirect("/?error=missing_params");
      }

      const pendingReg = pendingRegistrations.get(state as string);
      if (!pendingReg) {
        return res.redirect("/?error=invalid_state");
      }

      const tokens = await getTokensFromCode(code as string);
      const userInfo = await getUserInfo(tokens.access_token!);

      let user = await storage.getUserByGoogleId(userInfo.id!);
      
      if (user) {
        await storage.updateUser(user.id, {
          accessToken: tokens.access_token!,
          refreshToken: tokens.refresh_token || user.refreshToken,
          tokenExpiry: tokens.expiry_date ? new Date(tokens.expiry_date) : undefined,
        });
      } else {
        user = await storage.createUser({
          name: pendingReg.name,
          email: pendingReg.email,
          team: pendingReg.team,
        });

        await storage.updateUser(user.id, {
          googleId: userInfo.id!,
          accessToken: tokens.access_token!,
          refreshToken: tokens.refresh_token!,
          tokenExpiry: tokens.expiry_date ? new Date(tokens.expiry_date) : undefined,
        });
      }

      pendingRegistrations.delete(state as string);

      await syncUserSteps(user.id);

      res.redirect("/?success=true");
    } catch (error: any) {
      console.error("OAuth callback error:", error);
      res.redirect(`/?error=${encodeURIComponent(error.message)}`);
    }
  });

  app.post("/api/sync", async (req: Request, res: Response) => {
    try {
      const result = await syncAllUsers();
      res.json({ 
        message: "Sync complete", 
        synced: result.synced, 
        failed: result.failed 
      });
    } catch (error: any) {
      console.error("Sync error:", error);
      res.status(500).json({ error: "Sync failed" });
    }
  });

  app.post("/api/sync/:userId", async (req: Request, res: Response) => {
    try {
      const { userId } = req.params;
      const result = await syncUserSteps(userId);
      
      if (result.success) {
        res.json({ message: "Sync complete", steps: result.steps });
      } else {
        res.status(400).json({ error: result.error });
      }
    } catch (error: any) {
      console.error("User sync error:", error);
      res.status(500).json({ error: "Sync failed" });
    }
  });

  app.get("/api/stats", async (req: Request, res: Response) => {
    try {
      const users = await storage.getAllUsers();
      const today = formatDateForDb(new Date());
      
      let totalStepsToday = 0;
      for (const user of users) {
        const todaySteps = await storage.getStepCount(user.id, today);
        totalStepsToday += todaySteps?.steps || 0;
      }

      res.json({
        totalParticipants: users.length,
        totalStepsToday,
        daysRemaining: 14,
      });
    } catch (error: any) {
      console.error("Stats error:", error);
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  app.get("/api/auth/check-config", (req: Request, res: Response) => {
    const hasClientId = !!process.env.GOOGLE_CLIENT_ID;
    const hasClientSecret = !!process.env.GOOGLE_CLIENT_SECRET;
    
    res.json({
      configured: hasClientId && hasClientSecret,
      redirectUri: process.env.REPLIT_DEV_DOMAIN 
        ? `https://${process.env.REPLIT_DEV_DOMAIN}/api/auth/google/callback`
        : `${process.env.APP_BASE_URL || "http://localhost:5000"}/api/auth/google/callback`,
    });
  });

  return httpServer;
}
