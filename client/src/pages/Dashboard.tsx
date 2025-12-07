import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import RegistrationForm from "@/components/RegistrationForm";
import Leaderboard, { type LeaderboardUser } from "@/components/Leaderboard";
import StepsChart from "@/components/StepsChart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface StatsData {
  totalParticipants: number;
  totalStepsToday: number;
  daysRemaining: number;
}

interface AuthConfig {
  configured: boolean;
  redirectUri: string;
}

export default function Dashboard() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("theme");
      if (stored === "dark" || stored === "light") return stored;
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return "light";
  });
  const [activeTab, setActiveTab] = useState("leaderboard");
  const { toast } = useToast();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("success") === "true") {
      toast({
        title: "Connected successfully!",
        description: "Your Google Fit account is now linked. Your steps will sync automatically.",
      });
      window.history.replaceState({}, "", "/");
      setActiveTab("leaderboard");
    } else if (params.get("error")) {
      toast({
        title: "Connection failed",
        description: decodeURIComponent(params.get("error") || "Unknown error"),
        variant: "destructive",
      });
      window.history.replaceState({}, "", "/");
    }
  }, [toast]);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const { data: users = [], isLoading: usersLoading } = useQuery<LeaderboardUser[]>({
    queryKey: ["/api/users"],
  });

  const { data: stats } = useQuery<StatsData>({
    queryKey: ["/api/stats"],
  });

  const { data: authConfig } = useQuery<AuthConfig>({
    queryKey: ["/api/auth/check-config"],
  });

  const syncMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/sync"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Sync complete",
        description: "All step counts have been updated",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Sync failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (data: { name: string; email: string; team: string }) => {
      const response = await apiRequest("POST", "/api/register", data);
      return response.json();
    },
    onSuccess: (data) => {
      if (data.authUrl) {
        window.location.href = data.authUrl;
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Registration failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleToggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const handleRefresh = () => {
    syncMutation.mutate();
  };

  const handleRegistrationSubmit = (data: { name: string; email: string; team: string }) => {
    registerMutation.mutate(data);
  };

  const handleGoogleConnect = () => {
  };

  const totalStepsToday = stats?.totalStepsToday || users.reduce((sum, user) => sum + user.todaySteps, 0);
  const totalParticipants = stats?.totalParticipants || users.length;

  return (
    <div className="min-h-screen bg-background" data-testid="page-dashboard">
      <Header
        onRefresh={handleRefresh}
        isRefreshing={syncMutation.isPending}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="max-w-7xl mx-auto pb-16">
        <HeroSection
          totalStepsToday={totalStepsToday}
          totalParticipants={totalParticipants}
          daysRemaining={stats?.daysRemaining || 14}
        />

        {authConfig && !authConfig.configured && (
          <div className="px-4 md:px-8 mb-8">
            <Card className="border-chart-4/50 bg-chart-4/5">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <AlertCircle className="w-6 h-6 text-chart-4 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold mb-1">Google Fit API Not Configured</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      To enable Google Fit integration, you need to set up Google OAuth credentials:
                    </p>
                    <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                      <li>Create a project in Google Cloud Console</li>
                      <li>Enable the Fitness API</li>
                      <li>Create OAuth 2.0 credentials (Web application)</li>
                      <li>Add this redirect URI: <code className="bg-muted px-1 py-0.5 rounded text-xs">{authConfig.redirectUri}</code></li>
                      <li>Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET environment variables</li>
                    </ol>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="px-4 md:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8" data-testid="tabs-main">
              <TabsTrigger value="leaderboard" data-testid="tab-leaderboard">Leaderboard</TabsTrigger>
              <TabsTrigger value="register" data-testid="tab-register">Register</TabsTrigger>
            </TabsList>

            <TabsContent value="leaderboard" className="space-y-8">
              <div className="grid gap-8 lg:grid-cols-2">
                <Leaderboard users={users} isLoading={usersLoading} />
                <StepsChart users={users} isLoading={usersLoading} />
              </div>
            </TabsContent>

            <TabsContent value="register">
              <RegistrationForm
                onSubmit={handleRegistrationSubmit}
                onGoogleConnect={handleGoogleConnect}
                isConnecting={registerMutation.isPending}
                isConnected={false}
              />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
