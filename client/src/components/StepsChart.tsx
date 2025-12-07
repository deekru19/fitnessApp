import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface ChartUser {
  id: string;
  name: string;
  todaySteps: number;
}

interface StepsChartProps {
  users: ChartUser[];
  isLoading?: boolean;
}

export default function StepsChart({ users, isLoading = false }: StepsChartProps) {
  const chartData = users
    .slice(0, 10)
    .sort((a, b) => b.todaySteps - a.todaySteps)
    .map((user) => ({
      name: user.name.split(" ")[0],
      fullName: user.name,
      steps: user.todaySteps,
    }));

  const maxSteps = Math.max(...chartData.map((d) => d.steps), 0);

  const getBarColor = (index: number) => {
    if (index === 0) return "hsl(var(--chart-4))";
    if (index === 1) return "hsl(var(--chart-3))";
    if (index === 2) return "hsl(var(--chart-5))";
    return "hsl(var(--chart-1))";
  };

  const formatSteps = (value: number) => {
    if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}K`;
    }
    return value.toString();
  };

  if (isLoading) {
    return (
      <Card data-testid="card-chart-loading">
        <CardHeader>
          <CardTitle>Today's Steps</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-end justify-around gap-2 animate-pulse">
            {[0.8, 0.6, 0.9, 0.4, 0.7].map((h, i) => (
              <div
                key={i}
                className="bg-muted rounded-t w-12"
                style={{ height: `${h * 100}%` }}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (users.length === 0) {
    return (
      <Card data-testid="card-chart-empty">
        <CardHeader>
          <CardTitle>Today's Steps</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            No data to display yet
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="card-chart">
      <CardHeader>
        <CardTitle>Today's Steps</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 10, left: 10, bottom: 40 }}>
              <XAxis
                dataKey="name"
                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis
                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={formatSteps}
                width={50}
              />
              <Tooltip
                cursor={{ fill: "hsl(var(--muted) / 0.3)" }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-popover border border-popover-border rounded-lg p-3 shadow-lg">
                        <div className="font-medium">{data.fullName}</div>
                        <div className="text-2xl font-bold mt-1">
                          {data.steps.toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">steps today</div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="steps" radius={[4, 4, 0, 0]} maxBarSize={60}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getBarColor(index)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
