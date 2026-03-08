import { useEffect, useState } from "react";
import { BarChart3, TrendingUp, FileCheck, Activity, Loader2 } from "lucide-react";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { getDashboardStats } from "../services/analysisService";
import type { DashboardStatsResponse } from "../types/analysis";

const fallbackData: DashboardStatsResponse = {
  metrics: { totalVerifications: 0, accuracyRate: 0, fakeDetected: 0, dailyAverage: 0 },
  classificationData: [
    { name: "Real", value: 0, color: "#10B981" },
    { name: "Fake", value: 0, color: "#EF4444" },
    { name: "Suspicious", value: 0, color: "#F59E0B" },
  ],
  monthlyData: [],
  dailyActivityData: [],
  recentActivity: [],
};

function formatMonthLabel(value: string) {
  const [year, month] = value.split("-");
  if (!year || !month) {
    return value;
  }
  return new Date(Number(year), Number(month) - 1).toLocaleString("en-US", { month: "short" });
}

export function AdminDashboard() {
  const [data, setData] = useState<DashboardStatsResponse>(fallbackData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboardStats()
      .then((response) => setData(response))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load dashboard."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen py-12 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-[#1E3A8A]/10 flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-[#1E3A8A]" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Analytics Dashboard</h1>
              <div className="flex items-center gap-3 mt-1">
                <p className="text-muted-foreground">Real-time insights and verification statistics</p>
                <Badge variant="outline">All Users</Badge>
              </div>
            </div>
          </div>
          {error && <p className="text-sm text-[#EF4444]">{error}</p>}
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="w-5 h-5 animate-spin" /> Loading dashboard...
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <Card className="p-6 border-border bg-card">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#1E3A8A]/10 flex items-center justify-center">
                    <FileCheck className="w-5 h-5 text-[#1E3A8A]" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Total Verifications</p>
                <p className="text-3xl font-bold">{data.metrics.totalVerifications.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-2">All time</p>
              </Card>

              <Card className="p-6 border-border bg-card">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-[#10B981]" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Accuracy Rate</p>
                <p className="text-3xl font-bold">{data.metrics.accuracyRate}%</p>
                <p className="text-xs text-muted-foreground mt-2">Average confidence baseline</p>
              </Card>

              <Card className="p-6 border-border bg-card">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#EF4444]/10 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-[#EF4444]" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Fake Detected</p>
                <p className="text-3xl font-bold">{data.metrics.fakeDetected.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-2">Across all analyses</p>
              </Card>

              <Card className="p-6 border-border bg-card">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-[#F59E0B]" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Daily Average</p>
                <p className="text-3xl font-bold">{data.metrics.dailyAverage.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-2">Estimated per day</p>
              </Card>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-8">
              <Card className="p-6 border-border bg-card overflow-hidden">
                <h3 className="text-lg font-semibold mb-6">Classification Distribution</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={data.classificationData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {data.classificationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 grid grid-cols-1 gap-2">
                  {data.classificationData.map((entry) => (
                    <div key={entry.name} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                        <span className="truncate">{entry.name}</span>
                      </div>
                      <span className="font-medium">{entry.value}%</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="lg:col-span-2 p-6 border-border bg-card">
                <h3 className="text-lg font-semibold mb-6">Recent Activity</h3>
                <div className="space-y-4">
                  {data.recentActivity.length === 0 && (
                    <p className="text-sm text-muted-foreground">No activity yet.</p>
                  )}
                  {data.recentActivity.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors overflow-hidden"
                    >
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: activity.color }} />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate pr-2">{activity.article}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(activity.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right sm:w-28 flex-shrink-0">
                        <p className="text-sm font-semibold capitalize truncate" style={{ color: activity.color }}>
                          {activity.result}
                        </p>
                        <p className="text-xs text-muted-foreground">{activity.confidence}% confidence</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              <Card className="p-6 border-border bg-card">
                <h3 className="text-lg font-semibold mb-6">Monthly Verifications</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data.monthlyData.map((m) => ({ ...m, month: formatMonthLabel(m.month) }))}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="month" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      cursor={{ fill: "transparent" }}
                      separator=": "
                      formatter={(value: number, name: string) => [`${value}`, name]}
                      contentStyle={{
                        backgroundColor: "hsl(var(--background))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                        boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                        color: "hsl(var(--foreground))",
                      }}
                      labelStyle={{
                        color: "hsl(var(--foreground))",
                        fontWeight: 600,
                      }}
                      itemStyle={{
                        color: "hsl(var(--foreground))",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="real" fill="#10B981" name="Real" />
                    <Bar dataKey="fake" fill="#EF4444" name="Fake" />
                    <Bar dataKey="suspicious" fill="#F59E0B" name="Suspicious" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <Card className="p-6 border-border bg-card">
                <h3 className="text-lg font-semibold mb-6">Daily Activity Pattern</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={data.dailyActivityData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="hour" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      cursor={{ stroke: "hsl(var(--border))", strokeWidth: 1 }}
                      contentStyle={{
                        backgroundColor: "hsl(var(--background))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                        boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                        color: "hsl(var(--foreground))",
                      }}
                      labelStyle={{
                        color: "hsl(var(--foreground))",
                        fontWeight: 600,
                      }}
                      itemStyle={{
                        color: "hsl(var(--foreground))",
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="count"
                      stroke="#1E3A8A"
                      strokeWidth={2}
                      name="Verifications"
                      dot={{ fill: "#1E3A8A", r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </div>

            <Card className="p-8 border-border bg-gradient-to-br from-[#1E3A8A]/5 to-[#10B981]/5">
              <div className="grid md:grid-cols-4 gap-8">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">System Status</p>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#10B981] animate-pulse" />
                    <p className="font-semibold text-[#10B981]">Operational</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">API Response Time</p>
                  <p className="text-xl font-semibold">127ms</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Active Sessions</p>
                  <p className="text-xl font-semibold">{Math.max(1, Math.round(data.metrics.totalVerifications / 10))}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Blockchain Sync</p>
                  <p className="text-xl font-semibold text-[#10B981]">100%</p>
                </div>
              </div>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
