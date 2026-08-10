import React, { useState, useEffect } from "react";
import { Database, Search, Filter } from "lucide-react";

interface RawRecord {
  Crop: string;
  Variety: string;
  State: string;
  Season: string;
  Year: number;
  Area_Hectares: number;
  Production_Tonnes: number;
  Unit: string;
  Cost_Per_Hectare_INR: number;
  Recommended_Zone: string;
}

export const DatasetExplorer: React.FC = () => {
  const [data, setData] = useState<RawRecord[]>([]);
  const [filteredData, setFilteredData] = useState<RawRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState("All");
  const [selectedCrop, setSelectedCrop] = useState("All");
  const [selectedSeason, setSelectedSeason] = useState("All");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fetch records or options
    fetch("/data/crop_production_india_2001_2014.csv")
      .then((res) => res.text())
      .then((text) => {
        const lines = text.split("\n").filter((l) => l.trim().length > 0);
        const parsed: RawRecord[] = lines.slice(1).map((line) => {
          const parts = line.split(",").map((p) => p.trim());
          return {
            Crop: parts[0] || "",
            Variety: parts[1] || "",
            State: parts[2] || "",
            Season: parts[3] || "",
            Year: parseInt(parts[4]) || 2001,
            Area_Hectares: parseFloat(parts[5]) || 0,
            Production_Tonnes: parseFloat(parts[6]) || 0,
            Unit: parts[7] || "Tonnes",
            Cost_Per_Hectare_INR: parseFloat(parts[8]) || 20000,
            Recommended_Zone: parts[9] || "Indo-Gangetic Plains",
          };
        });
        setData(parsed);
        setFilteredData(parsed);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load dataset file directly:", err);
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    let result = data;

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (r) =>
          r.Crop.toLowerCase().includes(term) ||
          r.State.toLowerCase().includes(term) ||
          r.Variety.toLowerCase().includes(term)
      );
    }

    if (selectedState !== "All") {
      result = result.filter((r) => r.State === selectedState);
    }

    if (selectedCrop !== "All") {
      result = result.filter((r) => r.Crop === selectedCrop);
    }

    if (selectedSeason !== "All") {
      result = result.filter((r) => r.Season === selectedSeason);
    }

    setFilteredData(result);
  }, [searchTerm, selectedState, selectedCrop, selectedSeason, data]);

  const uniqueStates = Array.from(new Set(data.map((d) => d.State))).sort();
  const uniqueCrops = Array.from(new Set(data.map((d) => d.Crop))).sort();
  const uniqueSeasons = Array.from(new Set(data.map((d) => d.Season))).sort();

  return (
    <div className="bg-white rounded-[2rem] border border-[#E9EDC9] shadow-sm p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E9EDC9] pb-5 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-7 bg-[#D4A373] rounded-full"></div>
          <div>
            <div className="flex items-center space-x-2 text-[#1B4332] font-black text-xl tracking-tight">
              <Database className="w-5 h-5 text-[#2D6A4F]" />
              <h2>Indian Agricultural Dataset Explorer (2001–Present)</h2>
            </div>
            <p className="text-xs text-[#52796F] font-medium mt-0.5">
              Official data.gov.in crop yield statistics and agro-climatic cultivation parameters
            </p>
          </div>
        </div>
        <span className="text-xs bg-[#F8F9F5] border border-[#E2E8F0] text-[#1B4332] px-4 py-1.5 rounded-full font-mono font-bold self-start sm:self-auto">
          Showing <b>{filteredData.length}</b> of <b>{data.length}</b> Entries
        </span>
      </div>

      {/* Filter Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#A4AC86] absolute left-3.5 top-3.5" />
          <input
            type="text"
            placeholder="Search crop, state, variety..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#F8F9F5] border border-[#E2E8F0] rounded-2xl pl-10 pr-4 py-2.5 text-xs font-semibold text-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]"
          />
        </div>

        {/* State Filter */}
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-[#A4AC86]" />
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="w-full bg-[#F8F9F5] border border-[#E2E8F0] rounded-2xl px-3 py-2.5 text-xs font-semibold text-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]"
          >
            <option value="All">All States</option>
            {uniqueStates.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Crop Filter */}
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-[#A4AC86]" />
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="w-full bg-[#F8F9F5] border border-[#E2E8F0] rounded-2xl px-3 py-2.5 text-xs font-semibold text-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]"
          >
            <option value="All">All Crops</option>
            {uniqueCrops.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Season Filter */}
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-[#A4AC86]" />
          <select
            value={selectedSeason}
            onChange={(e) => setSelectedSeason(e.target.value)}
            className="w-full bg-[#F8F9F5] border border-[#E2E8F0] rounded-2xl px-3 py-2.5 text-xs font-semibold text-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]"
          >
            <option value="All">All Seasons</option>
            {uniqueSeasons.map((se) => (
              <option key={se} value={se}>
                {se}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Dataset Table */}
      {isLoading ? (
        <div className="py-12 text-center text-[#52796F] text-xs font-bold">Loading dataset records...</div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0]">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#1B4332] text-white font-bold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">State</th>
                <th className="py-3 px-4">Crop</th>
                <th className="py-3 px-4">Variety</th>
                <th className="py-3 px-4">Season</th>
                <th className="py-3 px-4">Year</th>
                <th className="py-3 px-4 text-right">Area (Ha)</th>
                <th className="py-3 px-4 text-right">Production</th>
                <th className="py-3 px-4">Unit</th>
                <th className="py-3 px-4">Recommended Zone</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] bg-white text-[#2D3E35]">
              {filteredData.slice(0, 100).map((row, idx) => (
                <tr key={idx} className="hover:bg-[#F8F9F5] transition-colors">
                  <td className="py-3 px-4 font-bold text-[#1B4332]">{row.State}</td>
                  <td className="py-3 px-4 text-[#2D6A4F] font-black">{row.Crop}</td>
                  <td className="py-3 px-4 text-[#52796F] font-medium">{row.Variety}</td>
                  <td className="py-3 px-4 text-[#52796F] font-medium">{row.Season}</td>
                  <td className="py-3 px-4 font-mono font-bold text-[#1B4332]">{row.Year}</td>
                  <td className="py-3 px-4 text-right font-mono font-semibold">{row.Area_Hectares.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right font-mono font-black text-[#1B4332]">
                    {row.Production_Tonnes.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-[#52796F]">{row.Unit}</td>
                  <td className="py-3 px-4 text-[#52796F] font-medium">{row.Recommended_Zone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
