import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import { FeatureImportance } from "../types";
import { Sliders } from "lucide-react";

interface FeatureImportanceChartProps {
  importances: FeatureImportance[];
}

export const FeatureImportanceChart: React.FC<FeatureImportanceChartProps> = ({ importances }) => {
  const COLORS = ["#1B4332", "#2D6A4F", "#40916C", "#52B788", "#74C69D", "#D4A373"];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload as FeatureImportance;
      return (
        <div className="bg-[#1B4332] text-white p-3 rounded-2xl text-xs border border-[#2D6A4F] shadow-md">
          <p className="font-extrabold text-[#D4A373] mb-0.5">{data.feature}</p>
          <p className="text-[#D8F3DC]">
            Relative Weight: <span className="font-bold text-white">{data.importance}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-[2rem] border border-[#E9EDC9] shadow-sm p-6 sm:p-8 space-y-4">
      <div className="flex items-center gap-3 border-b border-[#E9EDC9] pb-4">
        <div className="w-2.5 h-6 bg-[#D4A373] rounded-full"></div>
        <div>
          <div className="flex items-center space-x-2 text-[#1B4332] font-bold text-base">
            <Sliders className="w-5 h-5 text-[#2D6A4F]" />
            <h3>Key Performance Drivers (Random Forest)</h3>
          </div>
          <p className="text-xs text-[#52796F] font-medium mt-0.5">
            Relative weight assigned by 100 decision trees during yield estimation
          </p>
        </div>
      </div>

      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={importances} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
            <XAxis type="number" unit="%" fontSize={11} stroke="#52796F" />
            <YAxis dataKey="feature" type="category" fontSize={11} stroke="#1B4332" width={170} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="importance" radius={[0, 8, 8, 0]} barSize={22}>
              {importances.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
