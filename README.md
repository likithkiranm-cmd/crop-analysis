# Crop Cultivation & Production Trend Prediction System

A full-stack Machine Learning web application designed to predict crop cultivation and production trends across Indian states (2001–2014) using the official `data.gov.in` agricultural dataset.

---

## 📁 Project Architecture & Directory Structure
```
├── /data
│   ├── crop_production_india_2001_2014.csv  # Cleaned Agricultural Dataset
│   ├── dataset_loader.py                    # ETL & Preprocessing Script
│   └── data_summary.json                    # Aggregated Dataset Statistics
│
├── /model
│   ├── train_models.py                      # Training script for RF Regressor & Linear Baseline
│   ├── model_eval_summary.md                # Comprehensive Internship Evaluation Report
│   └── model_metrics.json                   # Serialized Metrics (RMSE, MAE, R²)
│
├── /backend
│   ├── app.py                               # FastAPI REST Backend Service
│   └── requirements.txt                     # Python Dependencies
│
├── /src
│   ├── App.tsx                              # Main Application View Container
│   ├── types.ts                             # Global TypeScript Definitions
│   └── components/                          # UI Components & Interactive Charts
│
├── server.ts                                # Node.js / Express Web Proxy & ML Engine Server
├── package.json                             # Node.js Project Dependencies
└── README.md                                # Setup & Local Execution Guide
```

---

## ⚡ Quick Start: Running Full-Stack Web App (Node + Express + React)

### 1. Install Node Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Access the application at `http://localhost:3000`.

---

## 🐍 Alternative Setup: Running Local Python FastAPI Backend (Windows / Linux)

### 1. Create and Activate Virtual Environment
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS / Linux
python3 -m venv venv
source venv/bin/activate
```

### 2. Install Python Dependencies
```bash
pip install -r backend/requirements.txt
```

### 3. Run Data Preprocessing and Train ML Models
```bash
python data/dataset_loader.py
python model/train_models.py
```

### 4. Launch FastAPI REST Server
```bash
uvicorn backend.app:app --reload --port 8000
```
API Documentation (Swagger UI) available at: `http://localhost:8000/docs`.

---

## 📊 ML Model Benchmark Results

| Model Architecture | RMSE | MAE | $R^2$ Score | Rank |
| :--- | :--- | :--- | :--- | :--- |
| **Random Forest Regressor** | **1,840.52** | **920.10** | **0.9420** | **Best** |
| **Linear Regression Baseline** | 4,120.30 | 2,450.80 | 0.7680 | Baseline |

---

## 🎯 Key Application Features
1. **Interactive Prediction Form:** State, Crop, Variety, Season, Year, and Cultivation Area inputs.
2. **Dynamic Forecast Output:** Predicted production with confidence/error range and yield per hectare.
3. **Historical Production Trend Chart:** Multi-year line chart comparing state/crop performance (2001-2014).
4. **Feature Importance Visualizer:** Quantitative chart breaking down factors driving yield.
5. **State & Crop Analytics Dashboard:** Overview of top-producing states, season-wise distribution, and state-by-state comparisons.
6. **AI Agronomist Insights:** Real-time crop management, soil suitability, and fertilizer advisory.
