import StepsChart from "../StepsChart";

// todo: remove mock functionality
const mockUsers = [
  { id: "1", name: "Sarah Chen", todaySteps: 12543 },
  { id: "2", name: "Michael Johnson", todaySteps: 10234 },
  { id: "3", name: "Emily Davis", todaySteps: 9876 },
  { id: "4", name: "James Wilson", todaySteps: 8654 },
  { id: "5", name: "Lisa Anderson", todaySteps: 7543 },
  { id: "6", name: "David Brown", todaySteps: 6789 },
  { id: "7", name: "Jennifer Lee", todaySteps: 5432 },
  { id: "8", name: "Robert Taylor", todaySteps: 4321 },
];

export default function StepsChartExample() {
  return (
    <div className="p-4">
      <StepsChart users={mockUsers} />
    </div>
  );
}
