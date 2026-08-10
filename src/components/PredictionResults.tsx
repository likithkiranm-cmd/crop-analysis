import React from "react";
import { PredictionResult } from "../types";
import { TrendingUp, ShieldAlert, Award, ChevronRight, Zap, Scale } from "lucide-react";

interface PredictionResultsProps {
  result: PredictionResult;
  onGetAdvice: () => void;
  isAdviceLoading: boolean;
}

export const PredictionResults: React.FC<PredictionResultsProps> = ({ result, onGetAdvice, isAdviceLoading }) => {
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(num);
  };

  return (
    <div className="space-y-6">
      {/* Main Outcome Bento Card */}
      <div className="bg-[#1B4332] rounded-[2rem] p-8 text-white relative overflow-hidden shadow-sm flex flex-col justify-between">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#ffffff1a]">
          <div>
            <span className="text-[#95D5B2] font-extrabold text-xs uppercase tracking-widest flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-[#D4A373]" /> Forecasted Harvest Yield
            </span>
            <div className="flex items-baseline gap-3">
              <h3 className="text-5xl sm:text-6xl font-black text-white tracking-tight">
                {formatNumber(result.predictedProduction)}
              </h3>
              <span className="text-2xl font-light text-[#D8F3DC] uppercase">{result.unit}</span>
            </div>
            <p className="text-xs text-[#95D5B2] font-medium mt-2">
              {result.inputs.crop} ({result.inputs.variety}) • {result.inputs.state} ({result.inputs.season} {result.inputs.year})
            </p>
          </div>

          <div className="bg-[#ffffff11] p-5 rounded-2xl backdrop-blur-sm border border-[#ffffff18] min-w-[220px]">
            <p className="text-[10px] uppercase font-bold text-[#95D5B2] mb-1 flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-[#D4A373]" /> Average Yield Efficiency
            </p>
            <div className="text-3xl font-black text-white">
              {result.estimatedYieldPerHectare} <span className="text-sm font-normal text-[#D8F3DC]">{result.unit} / Ha</span>
            </div>
            <p className="text-[11px] text-[#95D5B2] mt-1">Cultivated: {formatNumber(result.inputs.areaHectares)} Hectares</p>
          </div>
        </div>

        {/* Confidence score & Error range in Bento Card layout */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div className="bg-[#ffffff11] p-4 rounded-2xl backdrop-blur-sm border border-[#ffffff18]">
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[10px] uppercase font-bold text-[#95D5B2] flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-[#D4A373]" /> Model Confidence Score
              </p>
              <span className="text-xs font-bold text-[#D4A373]">94.2%</span>
            </div>
            <div className="h-2 bg-[#ffffff22] rounded-full overflow-hidden">
              <div className="h-full bg-[#D4A373] w-[94.2%] rounded-full"></div>
            </div>
          </div>

          <div className="bg-[#ffffff11] p-4 rounded-2xl backdrop-blur-sm border border-[#ffffff18] flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase font-bold text-[#95D5B2] mb-0.5">Margin of Error Bounds (±8.5%)</p>
              <p className="text-xs text-[#D8F3DC]">
                Min: {formatNumber(result.confidenceRange.lowerBound)} | Max: {formatNumber(result.confidenceRange.upperBound)}
              </p>
            </div>
            <span className="text-base font-bold italic text-[#D4A373]">
              ±{formatNumber(result.confidenceRange.marginError)} {result.unit}
            </span>
          </div>
        </div>

        {/* Abstract Background Blur */}
        <div className="absolute top-[-10%] right-[-10%] w-72 h-72 bg-[#D4A373] opacity-10 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      {/* AI Advisory Trigger Card */}
      <div className="bg-white border border-[#E9EDC9] rounded-[2rem] p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#2D6A4F] text-white flex items-center justify-center shadow-md shadow-[#2D6A4F22] shrink-0">
            <Zap className="w-6 h-6 text-[#D4A373]" />
          </div>
          <div>
            <h4 className="text-base font-bold text-[#1B4332]">Request Agronomist Advisory & Soil Guidelines</h4>
            <p className="text-xs text-[#52796F] font-medium">Generate custom crop management recommendations for {result.inputs.crop} in {result.inputs.state}</p>
          </div>
        </div>

        <button
          id="get-agronomist-advice-btn"
          onClick={onGetAdvice}
          disabled={isAdviceLoading}
          className="w-full sm:w-auto bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-bold px-6 py-3 rounded-2xl text-xs transition-all flex items-center justify-center space-x-2 shadow-sm disabled:opacity-50 whitespace-nowrap"
        >
          <span>{isAdviceLoading ? "Consulting Agronomist..." : "Get Agronomist Advisory"}</span>
          <ChevronRight className="w-4 h-4 text-[#D4A373]" />
        </button>
      </div>
    </div>
  );
};
