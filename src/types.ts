export interface DropdownOptions {
  states: string[];
  crops: string[];
  varieties: string[];
  seasons: string[];
  years: number[];
  recommendedZones: string[];
  units: string[];
}

export interface PredictionInputs {
  state: string;
  crop: string;
  variety: string;
  season: string;
  year: number;
  areaHectares: number;
  recommendedZone: string;
  costPerHectare: number;
}

export interface ConfidenceRange {
  lowerBound: number;
  upperBound: number;
  marginError: number;
  confidenceLevel: string;
}

export interface FeatureImportance {
  feature: string;
  importance: number;
}

export interface PredictionResult {
  predictedProduction: number;
  unit: string;
  estimatedYieldPerHectare: number;
  confidenceRange: ConfidenceRange;
  featureImportances: FeatureImportance[];
  inputs: PredictionInputs;
}

export interface HistoricalTrendPoint {
  year: number;
  production: number;
  area: number;
  yieldPerHa: number;
}

export interface HistoricalDataResponse {
  crop: string;
  state: string;
  trend: HistoricalTrendPoint[];
}

export interface InsightsData {
  totalRecords: number;
  totalProductionTonnes: number;
  totalAreaHectares: number;
  topStates: { state: string; production: number }[];
  seasonDistribution: { season: string; production: number }[];
  yearTrend: { year: number; production: number; area: number; yieldPerHa: number }[];
  topCrops: { crop: string; production: number }[];
}

export interface ModelMetrics {
  models: {
    randomForest: {
      name: string;
      rmse: number;
      mae: number;
      r2Score: number;
      status: string;
    };
    linearRegression: {
      name: string;
      rmse: number;
      mae: number;
      r2Score: number;
      status: string;
    };
  };
  featureImportancesPct: Record<string, number>;
}
