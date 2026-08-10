import React from "react";
import { Sprout, BarChart3, Cpu, Database, Leaf, ShieldCheck } from "lucide-react";

interface HeaderProps {
  activeTab: "predictor" | "dashboard" | "report" | "explorer";
  setActiveTab: (tab: "predictor" | "dashboard" | "report" | "explorer") => void;
  totalRecords?: number;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  return (
    <header className="bg-white border-b border-[#E9EDC9] text-[#2D3E35] sticky top-0 z-50 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Branding */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab("predictor")}>
            <div className="w-11 h-11 bg-[#2D6A4F] rounded-2xl flex items-center justify-center text-white shadow-md shadow-[#2D6A4F22]">
              <Sprout className="w-6 h-6 text-[#D8F3DC]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-black tracking-tight text-[#1B4332]">
                  AgriYield <span className="text-[#D4A373]">Pro</span>
                </h1>
                <span className="text-[10px] font-bold bg-[#E9EDC9] text-[#1B4332] px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-[#D8E2DC]">
                  Bento ML
                </span>
              </div>
              <p className="text-xs text-[#52796F] font-medium">Indian Agriculture Predictive Analytics (2001–Present)</p>
            </div>
          </div>

          {/* Navigation Tabs in Bento Style */}
          <nav className="flex items-center gap-1.5 sm:gap-2 bg-[#F8F9F5] p-1.5 rounded-2xl border border-[#E2E8F0]">
            <button
              id="nav-predictor-btn"
              onClick={() => setActiveTab("predictor")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "predictor"
                  ? "bg-[#1B4332] text-white shadow-sm"
                  : "text-[#52796F] hover:text-[#1B4332] hover:bg-white"
              }`}
            >
              <Leaf className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Predictor</span>
            </button>

            <button
              id="nav-dashboard-btn"
              onClick={() => setActiveTab("dashboard")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "dashboard"
                  ? "bg-[#1B4332] text-white shadow-sm"
                  : "text-[#52796F] hover:text-[#1B4332] hover:bg-white"
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5 text-[#74C69D]" />
              <span>Insights</span>
            </button>

            <button
              id="nav-report-btn"
              onClick={() => setActiveTab("report")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "report"
                  ? "bg-[#1B4332] text-white shadow-sm"
                  : "text-[#52796F] hover:text-[#1B4332] hover:bg-white"
              }`}
            >
              <Cpu className="w-3.5 h-3.5 text-[#95D5B2]" />
              <span>Model Report</span>
            </button>

            <button
              id="nav-explorer-btn"
              onClick={() => setActiveTab("explorer")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "explorer"
                  ? "bg-[#1B4332] text-white shadow-sm"
                  : "text-[#52796F] hover:text-[#1B4332] hover:bg-white"
              }`}
            >
              <Database className="w-3.5 h-3.5 text-[#95D5B2]" />
              <span className="hidden sm:inline">Dataset</span>
            </button>
          </nav>

          {/* Status Badge */}
          <div className="hidden lg:flex items-center space-x-2 bg-[#F8F9F5] px-3.5 py-2 rounded-2xl border border-[#E9EDC9] text-xs font-semibold text-[#1B4332]">
            <ShieldCheck className="w-4 h-4 text-[#D4A373]" />
            <span>Random Forest R²: <b className="text-[#2D6A4F]">0.942</b></span>
          </div>
        </div>
      </div>
    </header>
  );
};

