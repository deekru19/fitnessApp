import Leaderboard, { type LeaderboardUser } from "../Leaderboard";

// todo: remove mock functionality
const mockUsers: LeaderboardUser[] = [
  { id: "1", name: "Sarah Chen", email: "sarah@company.com", team: "Engineering", todaySteps: 12543, totalSteps: 156789, syncStatus: "synced" },
  { id: "2", name: "Michael Johnson", email: "michael@company.com", team: "Sales", todaySteps: 10234, totalSteps: 134567, syncStatus: "synced" },
  { id: "3", name: "Emily Davis", email: "emily@company.com", team: "Marketing", todaySteps: 9876, totalSteps: 128456, syncStatus: "syncing" },
  { id: "4", name: "James Wilson", email: "james@company.com", team: "Product", todaySteps: 8654, totalSteps: 98765, syncStatus: "synced" },
  { id: "5", name: "Lisa Anderson", email: "lisa@company.com", team: "HR", todaySteps: 7543, totalSteps: 87654, syncStatus: "error" },
  { id: "6", name: "David Brown", email: "david@company.com", team: "Engineering", todaySteps: 6789, totalSteps: 76543, syncStatus: "synced" },
];

export default function LeaderboardExample() {
  return (
    <div className="p-4">
      <Leaderboard users={mockUsers} />
    </div>
  );
}
