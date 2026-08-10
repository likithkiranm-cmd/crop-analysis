import React from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import { HistoricalTrendPoint } from "../types";
import { History, Info } from "lucide-react";

interface HistoricalTrendChartProps {
  crop: string;
  state: string;
  trend: HistoricalTrendPoint[];
}

export const HistoricalTrendChart: React.FC<HistoricalTrendChartProps> = ({ crop, state, trend }) => {
  if (!trend || trend.length === 0) {
    return (
      <div className="bg-white rounded-[2rem] border border-[#E9EDC9] p-8 text-center text-[#52796F] font-medium">
        No historical production records available for {crop} in {state}.
      </div>
    );
  }

  const formatYAxis = (value: number) => {
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `${(value / 1000).toFixed(0)}k`;
    return value.toString();
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload as HistoricalTrendPoint;
      return (
        <div className="bg-[#1B4332] text-white p-4 rounded-2xl shadow-xl border border-[#2D6A4F] text-xs space-y-1.5">
          <p className="font-extrabold text-[#D4A373] text-sm border-b border-[#ffffff18] pb-1 mb-1">
            Year {label} Crop Performance
          </p>
          <p className="text-[#D8F3DC]">
            Total Production: <span className="font-bold text-white">{data.production.toLocaleString()}</span> Units
          </p>
          <p className="text-[#D8F3DC]">
            Cultivated Area: <span className="font-bold text-[#95D5B2]">{data.area.toLocaleString()}</span> Hectares
          </p>
          <p className="text-[#D8F3DC]">
            Yield Efficiency: <span className="font-bold text-[#D4A373]">{data.yieldPerHa}</span> Units/Ha
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-[2rem] border border-[#E9EDC9] shadow-sm p-6 sm:p-8 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E9EDC9] pb-4 gap-2">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-6 bg-[#D4A373] rounded-full"></div>
          <div>
            <div className="flex items-center space-x-2 text-[#1B4332] font-bold text-base">
              <History className="w-5 h-5 text-[#2D6A4F]" />
              <h3>Historical & Present Production Trend (2001–Present)</h3>
            </div>
            <p className="text-xs text-[#52796F] font-medium mt-0.5">
              Output & area for <b>{crop}</b> in <b>{state}</b>
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-[#F8F9F5] px-3 py-1.5 rounded-xl border border-[#E2E8F0] text-xs font-semibold text-[#1B4332]">
          <Info className="w-3.5 h-3.5 text-[#2D6A4F]" />
          <span>Source: data.gov.in</span>
        </div>
      </div>

      {/* Chart Area */}
      <div className="h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={trend} margin={{ top: 10, right: 20, bottom: 0, left: 10 }}>
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2D6A4F" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#2D6A4F" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
            <XAxis dataKey="year" stroke="#52796F" fontSize={11} tickLine={false} />
            <YAxis yAxisId="left" stroke="#2D6A4F" fontSize={11} tickFormatter={formatYAxis} tickLine={false} />
            <YAxis yAxisId="right" orientation="right" stroke="#D4A373" fontSize={11} tickFormatter={formatYAxis} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: "10px", fontSize: "12px", fontWeight: "600" }} />

            <Area
              yAxisId="right"
              type="monotone"
              dataKey="area"
              name="Cultivation Area (Hectares)"
              fill="url(#areaGradient)"
              stroke="#2D6A4F"
              strokeWidth={2}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="production"
              name="Total Production Output"
              stroke="#D4A373"
              strokeWidth={3}
              dot={{ r: 4, fill: "#D4A373" }}
              activeDot={{ r: 6 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
