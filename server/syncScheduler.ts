import cron from "node-cron";
import { storage } from "./storage";
import { getStepCount, getStartOfDay, getEndOfDay, formatDateForDb, refreshAccessToken } from "./googleFit";

export async function syncUserSteps(userId: string): Promise<{ success: boolean; steps?: number; error?: string }> {
  try {
    const user = await storage.getUser(userId);
    if (!user) {
      return { success: false, error: "User not found" };
    }

    if (!user.accessToken || !user.refreshToken) {
      await storage.updateUser(userId, { syncStatus: "error" });
      return { success: false, error: "No tokens available" };
    }

    await storage.updateUser(userId, { syncStatus: "syncing" });

    let accessToken = user.accessToken;
    
    if (user.tokenExpiry && new Date(user.tokenExpiry) < new Date()) {
      try {
        const newCredentials = await refreshAccessToken(user.refreshToken);
        accessToken = newCredentials.access_token!;
        await storage.updateUser(userId, {
          accessToken: newCredentials.access_token!,
          tokenExpiry: newCredentials.expiry_date ? new Date(newCredentials.expiry_date) : undefined,
        });
      } catch (error) {
        await storage.updateUser(userId, { syncStatus: "error" });
        return { success: false, error: "Failed to refresh token" };
      }
    }

    const today = new Date();
    const startOfDay = getStartOfDay(today);
    const endOfDay = getEndOfDay(today);

    const { steps, newAccessToken } = await getStepCount(
      accessToken,
      user.refreshToken,
      startOfDay,
      endOfDay
    );

    if (newAccessToken) {
      await storage.updateUser(userId, { accessToken: newAccessToken });
    }

    const dateStr = formatDateForDb(today);
    await storage.upsertStepCount({
      userId,
      date: dateStr,
      steps,
    });

    await storage.updateUser(userId, {
      syncStatus: "synced",
      lastSyncAt: new Date(),
    });

    return { success: true, steps };
  } catch (error: any) {
    console.error(`Sync failed for user ${userId}:`, error.message);
    await storage.updateUser(userId, { syncStatus: "error" });
    return { success: false, error: error.message };
  }
}

export async function syncAllUsers(): Promise<{ synced: number; failed: number }> {
  console.log("Starting daily step sync for all users...");
  
  const users = await storage.getAllUsers();
  let synced = 0;
  let failed = 0;

  for (const user of users) {
    if (user.googleId && user.accessToken) {
      const result = await syncUserSteps(user.id);
      if (result.success) {
        synced++;
        console.log(`Synced ${result.steps} steps for ${user.name}`);
      } else {
        failed++;
        console.error(`Failed to sync for ${user.name}: ${result.error}`);
      }
    }
  }

  console.log(`Sync complete. Synced: ${synced}, Failed: ${failed}`);
  return { synced, failed };
}

export function startSyncScheduler() {
  cron.schedule("0 6 * * *", async () => {
    console.log("Running scheduled daily sync at 6 AM...");
    await syncAllUsers();
  });

  cron.schedule("0 12 * * *", async () => {
    console.log("Running scheduled midday sync at 12 PM...");
    await syncAllUsers();
  });

  cron.schedule("0 20 * * *", async () => {
    console.log("Running scheduled evening sync at 8 PM...");
    await syncAllUsers();
  });

  console.log("Step sync scheduler started (runs at 6 AM, 12 PM, and 8 PM daily)");
}
