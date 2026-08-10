import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from "recharts";
import { InsightsData } from "../types";
import { TrendingUp, Map, Sun, Award, Database, Layers } from "lucide-react";

interface DashboardProps {
  insights: InsightsData | null;
  isLoading: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({ insights, isLoading }) => {
  if (isLoading || !insights) {
    return (
      <div className="bg-white rounded-[2rem] border border-[#E9EDC9] p-12 text-center space-y-3">
        <div className="w-10 h-10 border-4 border-[#2D6A4F] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm font-bold text-[#1B4332]">Loading Agriculture Dataset Analytics...</p>
      </div>
    );
  }

  const PIE_COLORS = ["#1B4332", "#2D6A4F", "#40916C", "#52B788", "#D4A373"];

  const formatLargeNum = (num: number) => {
    if (num >= 10000000) return `${(num / 10000000).toFixed(1)} Cr`;
    if (num >= 100000) return `${(num / 100000).toFixed(1)} L`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}k`;
    return num.toString();
  };

  return (
    <div className="space-y-8">
      {/* Overview Bento Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-[2rem] border border-[#E9EDC9] p-6 shadow-sm flex items-center space-x-4">
          <div className="p-3.5 bg-[#F8F9F5] text-[#2D6A4F] rounded-2xl border border-[#E2E8F0]">
            <TrendingUp className="w-6 h-6 text-[#2D6A4F]" />
          </div>
          <div>
            <p className="text-[11px] text-[#A4AC86] font-extrabold uppercase tracking-wider">Total Dataset Output</p>
            <h4 className="text-2xl font-black text-[#1B4332]">{formatLargeNum(insights.totalProductionTonnes)} Tonnes</h4>
            <span className="text-[11px] text-[#52796F] font-semibold">Agricultural Yield (2001–Present)</span>
          </div>
        </div>

        <div className="bg-white rounded-[2rem] border border-[#E9EDC9] p-6 shadow-sm flex items-center space-x-4">
          <div className="p-3.5 bg-[#F8F9F5] text-[#D4A373] rounded-2xl border border-[#E2E8F0]">
            <Layers className="w-6 h-6 text-[#D4A373]" />
          </div>
          <div>
            <p className="text-[11px] text-[#A4AC86] font-extrabold uppercase tracking-wider">Cultivated Land Area</p>
            <h4 className="text-2xl font-black text-[#1B4332]">{formatLargeNum(insights.totalAreaHectares)} Ha</h4>
            <span className="text-[11px] text-[#52796F] font-semibold">Recorded Crop Acreage</span>
          </div>
        </div>

        <div className="bg-white rounded-[2rem] border border-[#E9EDC9] p-6 shadow-sm flex items-center space-x-4">
          <div className="p-3.5 bg-[#F8F9F5] text-[#2D6A4F] rounded-2xl border border-[#E2E8F0]">
            <Map className="w-6 h-6 text-[#2D6A4F]" />
          </div>
          <div>
            <p className="text-[11px] text-[#A4AC86] font-extrabold uppercase tracking-wider">Top Producing State</p>
            <h4 className="text-xl font-black text-[#1B4332]">{insights.topStates[0]?.state || "Uttar Pradesh"}</h4>
            <span className="text-[11px] text-[#52796F] font-semibold">
              {formatLargeNum(insights.topStates[0]?.production || 0)} Tonnes
            </span>
          </div>
        </div>

        <div className="bg-white rounded-[2rem] border border-[#E9EDC9] p-6 shadow-sm flex items-center space-x-4">
          <div className="p-3.5 bg-[#F8F9F5] text-[#2D6A4F] rounded-2xl border border-[#E2E8F0]">
            <Database className="w-6 h-6 text-[#2D6A4F]" />
          </div>
          <div>
            <p className="text-[11px] text-[#A4AC86] font-extrabold uppercase tracking-wider">Dataset Scope</p>
            <h4 className="text-2xl font-black text-[#1B4332]">{insights.totalRecords} Records</h4>
            <span className="text-[11px] text-[#52796F] font-semibold">2001–Present Timespan</span>
          </div>
        </div>
      </div>

      {/* Grid Row 1: Top Crop Producing States & Season Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Top Crop Producing States */}
        <div className="lg:col-span-2 bg-white rounded-[2rem] border border-[#E9EDC9] shadow-sm p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3 border-b border-[#E9EDC9] pb-4">
            <div className="w-2.5 h-6 bg-[#D4A373] rounded-full"></div>
            <div>
              <div className="flex items-center space-x-2 text-[#1B4332] font-bold text-base">
                <Award className="w-5 h-5 text-[#2D6A4F]" />
                <h3>Top Crop-Producing Indian States (2001–Present)</h3>
              </div>
            </div>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={insights.topStates} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="state"
                  fontSize={11}
                  stroke="#52796F"
                  angle={-15}
                  textAnchor="end"
                  interval={0}
                  tickLine={false}
                />
                <YAxis fontSize={11} stroke="#52796F" tickFormatter={formatLargeNum} tickLine={false} />
                <Tooltip
                  formatter={(val: any) => [`${Number(val).toLocaleString()} Tonnes`, "Production"]}
                  contentStyle={{ backgroundColor: "#1B4332", color: "#fff", borderRadius: "16px", fontSize: "12px", border: "1px solid #2D6A4F" }}
                />
                <Bar dataKey="production" fill="#2D6A4F" radius={[8, 8, 0, 0]} barSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Season-wise Production Distribution */}
        <div className="bg-white rounded-[2rem] border border-[#E9EDC9] shadow-sm p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3 border-b border-[#E9EDC9] pb-4">
            <div className="w-2.5 h-6 bg-[#D4A373] rounded-full"></div>
            <div>
              <div className="flex items-center space-x-2 text-[#1B4332] font-bold text-base">
                <Sun className="w-5 h-5 text-[#D4A373]" />
                <h3>Season-Wise Production Share</h3>
              </div>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={insights.seasonDistribution}
                  dataKey="production"
                  nameKey="season"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={45}
                  paddingAngle={3}
                  label={({ season }) => season}
                >
                  {insights.seasonDistribution.map((_, index) => (
                    <Cell key={`pie-cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(val: any) => [`${Number(val).toLocaleString()} Tonnes`, "Production"]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Grid Row 2: Year-over-Year National Production Trend */}
      <div className="bg-white rounded-[2rem] border border-[#E9EDC9] shadow-sm p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between border-b border-[#E9EDC9] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-6 bg-[#D4A373] rounded-full"></div>
            <div>
              <div className="flex items-center space-x-2 text-[#1B4332] font-bold text-base">
                <TrendingUp className="w-5 h-5 text-[#2D6A4F]" />
                <h3>National Year-over-Year Production Trend (2001–Present)</h3>
              </div>
              <p className="text-xs text-[#52796F] font-medium mt-0.5">Aggregated across all states and crop varieties</p>
            </div>
          </div>
        </div>

        <div className="h-80 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={insights.yearTrend} margin={{ top: 10, right: 30, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="year" fontSize={11} stroke="#52796F" />
              <YAxis yAxisId="left" fontSize={11} stroke="#2D6A4F" tickFormatter={formatLargeNum} />
              <YAxis yAxisId="right" orientation="right" fontSize={11} stroke="#D4A373" />
              <Tooltip
                contentStyle={{ backgroundColor: "#1B4332", color: "#fff", borderRadius: "16px", fontSize: "12px", border: "1px solid #2D6A4F" }}
              />
              <Legend wrapperStyle={{ paddingTop: "10px", fontSize: "12px", fontWeight: "600" }} />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="production"
                name="Total National Production (Tonnes)"
                stroke="#2D6A4F"
                strokeWidth={3}
                dot={{ r: 4, fill: "#2D6A4F" }}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="yieldPerHa"
                name="Average Yield Efficiency (Tonnes/Ha)"
                stroke="#D4A373"
                strokeWidth={2}
                strokeDasharray="4 4"
                dot={{ r: 3, fill: "#D4A373" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
