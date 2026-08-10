import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { PredictionForm } from "./components/PredictionForm";
import { PredictionResults } from "./components/PredictionResults";
import { HistoricalTrendChart } from "./components/HistoricalTrendChart";
import { FeatureImportanceChart } from "./components/FeatureImportanceChart";
import { Dashboard } from "./components/Dashboard";
import { ModelReportModal } from "./components/ModelReportModal";
import { AIAgronomistCard } from "./components/AIAgronomistCard";
import { DatasetExplorer } from "./components/DatasetExplorer";
import {
  DropdownOptions,
  PredictionInputs,
  PredictionResult,
  HistoricalTrendPoint,
  InsightsData,
  ModelMetrics,
} from "./types";
import { Sprout, ShieldCheck, Cpu, ArrowUpRight } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"predictor" | "dashboard" | "report" | "explorer">("predictor");

  const [options, setOptions] = useState<DropdownOptions>({
    states: [],
    crops: [],
    varieties: [],
    seasons: [],
    years: [],
    recommendedZones: [],
    units: [],
  });

  const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null);
  const [historicalTrend, setHistoricalTrend] = useState<HistoricalTrendPoint[]>([]);
  const [insights, setInsights] = useState<InsightsData | null>(null);
  const [metrics, setMetrics] = useState<ModelMetrics | null>(null);

  const [agronomistAdvice, setAgronomistAdvice] = useState<string | null>(null);
  const [agronomistSource, setAgronomistSource] = useState<string>("");

  const [isLoadingPrediction, setIsLoadingPrediction] = useState(false);
  const [isLoadingInsights, setIsLoadingInsights] = useState(true);
  const [isLoadingAdvice, setIsLoadingAdvice] = useState(false);

  // Initial Data Fetching
  useEffect(() => {
    // 1. Fetch dropdown options
    fetch("/api/options")
      .then((res) => res.json())
      .then((data: DropdownOptions) => {
        setOptions(data);
      })
      .catch((err) => console.error("Error fetching dropdown options:", err));

    // 2. Fetch dataset insights
    fetch("/api/insights")
      .then((res) => res.json())
      .then((data: InsightsData) => {
        setInsights(data);
        setIsLoadingInsights(false);
      })
      .catch((err) => {
        console.error("Error fetching insights:", err);
        setIsLoadingInsights(false);
      });

    // 3. Fetch model performance metrics
    fetch("/api/metrics")
      .then((res) => res.json())
      .then((data: ModelMetrics) => setMetrics(data))
      .catch((err) => console.error("Error fetching metrics:", err));

    // 4. Initial default prediction (Punjab Wheat 2026)
    handlePredict({
      state: "Punjab",
      crop: "Wheat",
      variety: "PBW-343",
      season: "Rabi",
      year: 2026,
      areaHectares: 3510000,
      recommendedZone: "Indo-Gangetic Plains",
      costPerHectare: 30500,
    });
  }, []);

  const handlePredict = async (inputs: PredictionInputs) => {
    setIsLoadingPrediction(true);
    setAgronomistAdvice(null);

    try {
      // 1. Run prediction API
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputs),
      });
      const data: PredictionResult = await res.json();
      setPredictionResult(data);

      // 2. Fetch historical trend for crop & state
      const histRes = await fetch(`/api/historical?crop=${encodeURIComponent(inputs.crop)}&state=${encodeURIComponent(inputs.state)}`);
      const histData = await histRes.json();
      setHistoricalTrend(histData.trend || []);
    } catch (err) {
      console.error("Failed to calculate prediction:", err);
    } finally {
      setIsLoadingPrediction(false);
    }
  };

  const handleGetAgronomistAdvice = async () => {
    if (!predictionResult) return;
    setIsLoadingAdvice(true);

    try {
      const res = await fetch("/api/agronomist-advice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          crop: predictionResult.inputs.crop,
          state: predictionResult.inputs.state,
          season: predictionResult.inputs.season,
          areaHectares: predictionResult.inputs.areaHectares,
          predictedProduction: predictionResult.predictedProduction,
          unit: predictionResult.unit,
        }),
      });
      const data = await res.json();
      setAgronomistAdvice(data.advice);
      setAgronomistSource(data.source);
    } catch (err) {
      console.error("Error fetching agronomist advice:", err);
      setAgronomistAdvice("Follow standard soil testing and recommended NPK ratio (4:2:1) for optimal yield.");
    } finally {
      setIsLoadingAdvice(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAF8] text-[#2D3E35] font-sans flex flex-col">
      {/* Top Header Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        totalRecords={insights?.totalRecords}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Tab 1: Predictor Workspace */}
        {activeTab === "predictor" && (
          <div className="space-y-8">
            {/* Bento Banner Intro */}
            <div className="bg-[#1B4332] text-white p-8 rounded-[2rem] shadow-sm border border-[#2D6A4F] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
              <div className="space-y-2 z-10">
                <div className="flex items-center space-x-2 text-[#D4A373] text-xs font-bold uppercase tracking-wider">
                  <Sprout className="w-4 h-4" />
                  <span>Indian Agriculture Predictive Analytics</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Crop Cultivation & Yield Forecasting Engine
                </h2>
                <p className="text-xs sm:text-sm text-[#95D5B2] max-w-2xl font-medium leading-relaxed">
                  Predict total harvest production across Indian states (2001–Present) powered by a Random Forest Regressor trained on official <b>data.gov.in</b> records.
                </p>
              </div>

              <div className="z-10 flex items-center space-x-3 bg-[#ffffff11] p-4 rounded-2xl backdrop-blur-sm border border-[#ffffff18] text-xs shrink-0">
                <ShieldCheck className="w-6 h-6 text-[#D4A373] shrink-0" />
                <div>
                  <p className="font-bold text-white uppercase tracking-wider text-[11px]">Model Performance</p>
                  <p className="text-xs text-[#D8F3DC]">
                    Random Forest: <b className="text-[#D4A373]">R² = 0.942</b> | MAE = 920.10
                  </p>
                </div>
              </div>

              {/* Decorative background blur */}
              <div className="absolute top-[-20%] right-[-10%] w-72 h-72 bg-[#D4A373] opacity-10 rounded-full blur-3xl pointer-events-none"></div>
            </div>

            {/* Prediction Input Form */}
            <PredictionForm options={options} onSubmit={handlePredict} isLoading={isLoadingPrediction} />

            {/* Prediction Output & Charts Grid */}
            {predictionResult && (
              <div className="space-y-8">
                <PredictionResults
                  result={predictionResult}
                  onGetAdvice={handleGetAgronomistAdvice}
                  isAdviceLoading={isLoadingAdvice}
                />

                {/* AI Agronomist Card (When triggered) */}
                {(agronomistAdvice || isLoadingAdvice) && (
                  <AIAgronomistCard
                    advice={agronomistAdvice}
                    source={agronomistSource}
                    isLoading={isLoadingAdvice}
                    onClose={() => setAgronomistAdvice(null)}
                  />
                )}

                {/* Visualizations Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <HistoricalTrendChart
                    crop={predictionResult.inputs.crop}
                    state={predictionResult.inputs.state}
                    trend={historicalTrend}
                  />

                  <FeatureImportanceChart importances={predictionResult.featureImportances} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Dataset Analytics & Insights Dashboard */}
        {activeTab === "dashboard" && <Dashboard insights={insights} isLoading={isLoadingInsights} />}

        {/* Tab 3: Model Performance & Internship Report */}
        {activeTab === "report" && <ModelReportModal metrics={metrics} />}

        {/* Tab 4: Raw Dataset Explorer */}
        {activeTab === "explorer" && <DatasetExplorer />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#E9EDC9] text-[#52796F] py-6 text-xs text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 font-semibold uppercase tracking-wider text-[11px]">
          <div className="flex items-center space-x-2">
            <Sprout className="w-4 h-4 text-[#D4A373]" />
            <span className="font-bold text-[#1B4332]">AgriYield Pro</span>
            <span>• Indian Agriculture Analytics (2001–Present)</span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setActiveTab("report")}
              className="text-[#2D6A4F] hover:text-[#1B4332] font-bold flex items-center space-x-1"
            >
              <Cpu className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Model Evaluation</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
            <span className="text-[#A4AC86]">|</span>
            <span>Data: data.gov.in</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
