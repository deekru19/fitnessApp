import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ArrowUpDown, Trophy, Medal, Award } from "lucide-react";
import UserStatusBadge from "./UserStatusBadge";

type SyncStatus = "synced" | "syncing" | "error" | "pending";

export interface LeaderboardUser {
  id: string;
  name: string;
  email: string;
  team?: string;
  todaySteps: number;
  totalSteps: number;
  syncStatus: SyncStatus;
}

interface LeaderboardProps {
  users: LeaderboardUser[];
  isLoading?: boolean;
}

type SortField = "todaySteps" | "totalSteps" | "name";
type SortOrder = "asc" | "desc";

export default function Leaderboard({ users, isLoading = false }: LeaderboardProps) {
  const [sortField, setSortField] = useState<SortField>("todaySteps");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("desc");
    }
  };

  const sortedUsers = [...users].sort((a, b) => {
    let comparison = 0;
    if (sortField === "name") {
      comparison = a.name.localeCompare(b.name);
    } else {
      comparison = a[sortField] - b[sortField];
    }
    return sortOrder === "asc" ? comparison : -comparison;
  });

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-chart-4" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-muted-foreground" />;
    if (rank === 3) return <Award className="w-5 h-5 text-chart-5" />;
    return <span className="w-5 text-center text-muted-foreground font-medium">{rank}</span>;
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatSteps = (steps: number) => {
    return steps.toLocaleString();
  };

  if (isLoading) {
    return (
      <Card data-testid="card-leaderboard-loading">
        <CardHeader>
          <CardTitle>Leaderboard</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-4 animate-pulse">
                <div className="w-8 h-8 bg-muted rounded-full" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded w-1/3" />
                  <div className="h-3 bg-muted rounded w-1/4" />
                </div>
                <div className="h-6 bg-muted rounded w-20" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (users.length === 0) {
    return (
      <Card data-testid="card-leaderboard-empty">
        <CardHeader>
          <CardTitle>Leaderboard</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Trophy className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No participants yet</h3>
            <p className="text-muted-foreground">
              Be the first to join the challenge! Register above to get started.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="card-leaderboard">
      <CardHeader className="flex-row items-center justify-between gap-4">
        <CardTitle>Leaderboard</CardTitle>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleSort("todaySteps")}
            className={`gap-1 ${sortField === "todaySteps" ? "bg-muted" : ""}`}
            data-testid="button-sort-today"
          >
            Today
            <ArrowUpDown className="w-3 h-3" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleSort("totalSteps")}
            className={`gap-1 ${sortField === "totalSteps" ? "bg-muted" : ""}`}
            data-testid="button-sort-total"
          >
            Total
            <ArrowUpDown className="w-3 h-3" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full" data-testid="table-leaderboard">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground w-16">Rank</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Participant</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Team</th>
                <th className="text-right py-3 px-4 font-medium text-muted-foreground">Today</th>
                <th className="text-right py-3 px-4 font-medium text-muted-foreground">Total</th>
                <th className="text-right py-3 px-4 font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {sortedUsers.map((user, index) => (
                <tr
                  key={user.id}
                  className={`border-b last:border-0 ${index < 3 ? "bg-muted/30" : ""}`}
                  data-testid={`row-user-${user.id}`}
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center">
                      {getRankIcon(index + 1)}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-9 h-9">
                        <AvatarFallback className="text-sm">{getInitials(user.name)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium" data-testid={`text-name-${user.id}`}>{user.name}</div>
                        <div className="text-sm text-muted-foreground">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    {user.team ? (
                      <Badge variant="secondary" className="no-default-hover-elevate no-default-active-elevate">
                        {user.team}
                      </Badge>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-xl font-bold" data-testid={`text-today-steps-${user.id}`}>
                      {formatSteps(user.todaySteps)}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-muted-foreground" data-testid={`text-total-steps-${user.id}`}>
                      {formatSteps(user.totalSteps)}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <UserStatusBadge status={user.syncStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="md:hidden space-y-3">
          {sortedUsers.map((user, index) => (
            <div
              key={user.id}
              className={`p-4 rounded-lg border ${index < 3 ? "bg-muted/30" : "bg-card"}`}
              data-testid={`card-user-${user.id}`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8">
                    {getRankIcon(index + 1)}
                  </div>
                  <Avatar className="w-10 h-10">
                    <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{user.name}</div>
                    {user.team && (
                      <Badge variant="secondary" className="mt-1 no-default-hover-elevate no-default-active-elevate">
                        {user.team}
                      </Badge>
                    )}
                  </div>
                </div>
                <UserStatusBadge status={user.syncStatus} />
              </div>
              <div className="flex justify-between items-center pl-11">
                <div>
                  <div className="text-sm text-muted-foreground">Today</div>
                  <div className="text-2xl font-bold">{formatSteps(user.todaySteps)}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Total</div>
                  <div className="text-lg text-muted-foreground">{formatSteps(user.totalSteps)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
