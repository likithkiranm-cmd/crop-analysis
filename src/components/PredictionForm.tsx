import React, { useState, useEffect } from "react";
import { DropdownOptions, PredictionInputs } from "../types";
import { MapPin, Wheat, Layers, Calendar, Maximize2, Sparkles, RefreshCw, DollarSign, Compass } from "lucide-react";

interface PredictionFormProps {
  options: DropdownOptions;
  onSubmit: (inputs: PredictionInputs) => void;
  isLoading: boolean;
}

export const PredictionForm: React.FC<PredictionFormProps> = ({ options, onSubmit, isLoading }) => {
  const [state, setState] = useState<string>("Punjab");
  const [crop, setCrop] = useState<string>("Wheat");
  const [variety, setVariety] = useState<string>("PBW-343");
  const [season, setSeason] = useState<string>("Rabi");
  const [year, setYear] = useState<number>(2026);
  const [areaHectares, setAreaHectares] = useState<number>(25000);
  const [recommendedZone, setRecommendedZone] = useState<string>("Indo-Gangetic Plains");
  const [costPerHectare, setCostPerHectare] = useState<number>(24000);

  // Sync default options if available
  useEffect(() => {
    if (options.states.length > 0 && !options.states.includes(state)) {
      setState(options.states[0]);
    }
    if (options.crops.length > 0 && !options.crops.includes(crop)) {
      setCrop(options.crops[0]);
    }
  }, [options]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      state,
      crop,
      variety,
      season,
      year: Number(year),
      areaHectares: Number(areaHectares),
      recommendedZone,
      costPerHectare: Number(costPerHectare),
    });
  };

  const applyPreset = (
    pState: string,
    pCrop: string,
    pVariety: string,
    pSeason: string,
    pYear: number,
    pArea: number,
    pZone: string,
    pCost: number
  ) => {
    setState(pState);
    setCrop(pCrop);
    setVariety(pVariety);
    setSeason(pSeason);
    setYear(pYear);
    setAreaHectares(pArea);
    setRecommendedZone(pZone);
    setCostPerHectare(pCost);
  };

  return (
    <div className="bg-white border border-[#E9EDC9] rounded-[2rem] p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E9EDC9]">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-7 bg-[#D4A373] rounded-full"></div>
          <div>
            <h2 className="text-xl font-bold text-[#1B4332]">Input Control Parameters</h2>
            <p className="text-xs text-[#52796F] font-medium">Select agricultural factors to evaluate predictive ML model</p>
          </div>
        </div>
        <span className="self-start sm:self-auto text-xs bg-[#F8F9F5] border border-[#E2E8F0] px-3 py-1.5 rounded-full text-[#1B4332] font-semibold">
          Model: Random Forest Regressor
        </span>
      </div>

      {/* Preset Quick Selection Buttons */}
      <div className="mb-6 bg-[#F8F9F5] border border-[#E2E8F0] p-4 rounded-2xl">
        <p className="text-xs font-bold text-[#A4AC86] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" /> Popular Agricultural Belts (Quick Presets):
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyPreset("Punjab", "Wheat", "PBW-343", "Rabi", 2026, 3500000, "Indo-Gangetic Plains", 28000)}
            className="text-xs bg-white hover:bg-[#D8F3DC] text-[#1B4332] border border-[#E2E8F0] px-3 py-1.5 rounded-xl font-bold transition-all shadow-xs"
          >
            🌾 Punjab Wheat (Rabi)
          </button>
          <button
            type="button"
            onClick={() => applyPreset("Uttar Pradesh", "Sugarcane", "Co-0238", "Whole Year", 2026, 2200000, "Indo-Gangetic Plains", 52000)}
            className="text-xs bg-white hover:bg-[#D8F3DC] text-[#1B4332] border border-[#E2E8F0] px-3 py-1.5 rounded-xl font-bold transition-all shadow-xs"
          >
            🎋 UP Sugarcane (Whole Year)
          </button>
          <button
            type="button"
            onClick={() => applyPreset("West Bengal", "Rice", "Swarna", "Kharif", 2026, 5400000, "Coastal Regions", 28500)}
            className="text-xs bg-white hover:bg-[#D8F3DC] text-[#1B4332] border border-[#E2E8F0] px-3 py-1.5 rounded-xl font-bold transition-all shadow-xs"
          >
            🍚 West Bengal Rice (Kharif)
          </button>
          <button
            type="button"
            onClick={() => applyPreset("Gujarat", "Cotton", "Bt Cotton Bollgard II", "Kharif", 2026, 3000000, "Western Arid Zone", 36000)}
            className="text-xs bg-white hover:bg-[#D8F3DC] text-[#1B4332] border border-[#E2E8F0] px-3 py-1.5 rounded-xl font-bold transition-all shadow-xs"
          >
            ☁️ Gujarat Cotton (Kharif)
          </button>
          <button
            type="button"
            onClick={() => applyPreset("Madhya Pradesh", "Soybean", "JS-335", "Kharif", 2026, 5600000, "Central Black Soil Zone", 25000)}
            className="text-xs bg-white hover:bg-[#D8F3DC] text-[#1B4332] border border-[#E2E8F0] px-3 py-1.5 rounded-xl font-bold transition-all shadow-xs"
          >
            🌱 MP Soybean (Kharif)
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* State */}
          <div className="space-y-1.5">
            <label htmlFor="state-select" className="block text-xs font-bold text-[#A4AC86] uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#2D6A4F]" /> State / Region
            </label>
            <select
              id="state-select"
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full p-3 bg-[#F8F9F5] border border-[#E2E8F0] rounded-xl text-sm font-semibold text-[#1B4332] outline-none focus:ring-2 focus:ring-[#2D6A4F33] transition-all"
            >
              {options.states.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Crop */}
          <div className="space-y-1.5">
            <label htmlFor="crop-select" className="block text-xs font-bold text-[#A4AC86] uppercase tracking-wider flex items-center gap-1.5">
              <Wheat className="w-3.5 h-3.5 text-[#2D6A4F]" /> Crop Type
            </label>
            <select
              id="crop-select"
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              className="w-full p-3 bg-[#F8F9F5] border border-[#E2E8F0] rounded-xl text-sm font-semibold text-[#1B4332] outline-none focus:ring-2 focus:ring-[#2D6A4F33] transition-all"
            >
              {options.crops.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Variety */}
          <div className="space-y-1.5">
            <label htmlFor="variety-select" className="block text-xs font-bold text-[#A4AC86] uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#2D6A4F]" /> Seed Variety / Hybrid
            </label>
            <select
              id="variety-select"
              value={variety}
              onChange={(e) => setVariety(e.target.value)}
              className="w-full p-3 bg-[#F8F9F5] border border-[#E2E8F0] rounded-xl text-sm font-semibold text-[#1B4332] outline-none focus:ring-2 focus:ring-[#2D6A4F33] transition-all"
            >
              {options.varieties.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          {/* Season */}
          <div className="space-y-1.5">
            <label htmlFor="season-select" className="block text-xs font-bold text-[#A4AC86] uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#2D6A4F]" /> Season
            </label>
            <select
              id="season-select"
              value={season}
              onChange={(e) => setSeason(e.target.value)}
              className="w-full p-3 bg-[#F8F9F5] border border-[#E2E8F0] rounded-xl text-sm font-semibold text-[#1B4332] outline-none focus:ring-2 focus:ring-[#2D6A4F33] transition-all"
            >
              {options.seasons.map((se) => (
                <option key={se} value={se}>
                  {se}
                </option>
              ))}
            </select>
          </div>

          {/* Year */}
          <div className="space-y-1.5">
            <label htmlFor="year-select" className="block text-xs font-bold text-[#A4AC86] uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#2D6A4F]" /> Year
            </label>
            <select
              id="year-select"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-full p-3 bg-[#F8F9F5] border border-[#E2E8F0] rounded-xl text-sm font-semibold text-[#1B4332] outline-none focus:ring-2 focus:ring-[#2D6A4F33] transition-all"
            >
              {options.years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {/* Area in Hectares */}
          <div className="space-y-1.5">
            <label htmlFor="area-input" className="block text-xs font-bold text-[#A4AC86] uppercase tracking-wider flex items-center gap-1.5">
              <Maximize2 className="w-3.5 h-3.5 text-[#2D6A4F]" /> Cultivation Area (Hectares)
            </label>
            <input
              id="area-input"
              type="number"
              min="1"
              max="15000000"
              value={areaHectares}
              onChange={(e) => setAreaHectares(Number(e.target.value))}
              className="w-full p-3 bg-[#F8F9F5] border border-[#E2E8F0] rounded-xl text-sm font-semibold text-[#1B4332] outline-none focus:ring-2 focus:ring-[#2D6A4F33] transition-all"
              required
            />
          </div>

          {/* Recommended Zone */}
          <div className="space-y-1.5">
            <label htmlFor="zone-select" className="block text-xs font-bold text-[#A4AC86] uppercase tracking-wider flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[#2D6A4F]" /> Recommended Zone
            </label>
            <select
              id="zone-select"
              value={recommendedZone}
              onChange={(e) => setRecommendedZone(e.target.value)}
              className="w-full p-3 bg-[#F8F9F5] border border-[#E2E8F0] rounded-xl text-sm font-semibold text-[#1B4332] outline-none focus:ring-2 focus:ring-[#2D6A4F33] transition-all"
            >
              {options.recommendedZones.map((rz) => (
                <option key={rz} value={rz}>
                  {rz}
                </option>
              ))}
            </select>
          </div>

          {/* Cost per Hectare (INR) */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-1.5">
            <label htmlFor="cost-input" className="block text-xs font-bold text-[#A4AC86] uppercase tracking-wider flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-[#2D6A4F]" /> Est. Cost of Cultivation (₹ / Hectare)
            </label>
            <input
              id="cost-input"
              type="number"
              min="1000"
              max="200000"
              step="500"
              value={costPerHectare}
              onChange={(e) => setCostPerHectare(Number(e.target.value))}
              className="w-full p-3 bg-[#F8F9F5] border border-[#E2E8F0] rounded-xl text-sm font-semibold text-[#1B4332] outline-none focus:ring-2 focus:ring-[#2D6A4F33] transition-all"
            />
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4 flex justify-end">
          <button
            id="predict-submit-btn"
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto py-4 px-8 bg-[#2D6A4F] text-white rounded-2xl font-bold text-base shadow-lg shadow-[#2D6A4F33] hover:bg-[#1B4332] hover:translate-y-[-2px] transition-all flex items-center justify-center space-x-2.5 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Generating Prediction...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-[#D4A373]" />
                <span>Generate Prediction</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
