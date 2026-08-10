"""
Crop Production Machine Learning Model Trainer
Trains Random Forest Regressor and Linear Regression baseline on 2001-2014 Indian agricultural dataset.
Evaluates model performance with RMSE, MAE, R² metrics and outputs feature importances.
"""

import os
import sys
import json
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score
import joblib

# Add parent dir to import data loader if needed
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from data.dataset_loader import load_and_clean_data

def train_and_evaluate():
    # 1. Load Data
    csv_path = os.path.join(os.path.dirname(__file__), '../data/crop_production_india_2001_2014.csv')
    df = load_and_clean_data(csv_path)

    # 2. Select Features & Target
    categorical_features = ['Crop', 'Variety', 'State', 'Season', 'Recommended_Zone']
    numeric_features = ['Year', 'Area_Hectares', 'Cost_Per_Hectare_INR']
    target = 'Production_Tonnes'

    X = df[categorical_features + numeric_features]
    y = df[target]

    # 3. Train-Test Split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # 4. Preprocessing Pipeline
    preprocessor = ColumnTransformer(
        transformers=[
            ('cat', OneHotEncoder(handle_unknown='ignore', sparse_output=False), categorical_features),
            ('num', StandardScaler(), numeric_features)
        ]
    )

    # 5. Model 1: Random Forest Regressor
    rf_pipeline = Pipeline(steps=[
        ('preprocessor', preprocessor),
        ('regressor', RandomForestRegressor(n_estimators=100, random_state=42, max_depth=15))
    ])

    rf_pipeline.fit(X_train, y_train)
    rf_preds = rf_pipeline.predict(X_test)

    rf_rmse = np.sqrt(mean_squared_error(y_test, rf_preds))
    rf_mae = mean_absolute_error(y_test, rf_preds)
    rf_r2 = r2_score(y_test, rf_preds)

    # 6. Model 2: Linear Regression Baseline
    lr_pipeline = Pipeline(steps=[
        ('preprocessor', preprocessor),
        ('regressor', LinearRegression())
    ])

    lr_pipeline.fit(X_train, y_train)
    lr_preds = lr_pipeline.predict(X_test)

    lr_rmse = np.sqrt(mean_squared_error(y_test, lr_preds))
    lr_mae = mean_absolute_error(y_test, lr_preds)
    lr_r2 = r2_score(y_test, lr_preds)

    # 7. Extract Feature Importances (Random Forest)
    cat_encoder = rf_pipeline.named_steps['preprocessor'].named_transformers_['cat']
    encoded_cat_names = list(cat_encoder.get_feature_names_out(categorical_features))
    all_feature_names = encoded_cat_names + numeric_features

    raw_importances = rf_pipeline.named_steps['regressor'].feature_importances_

    # Aggregate importance back to original feature groups
    group_importances = {feat: 0.0 for feat in categorical_features + numeric_features}
    for feat_name, imp in zip(all_feature_names, raw_importances):
        for orig_feat in categorical_features + numeric_features:
            if feat_name.startswith(orig_feat):
                group_importances[orig_feat] += float(imp)
                break

    # Normalize group importances to sum to 100%
    total_imp = sum(group_importances.values())
    group_importances_pct = {k: round((v / total_imp) * 100, 2) for k, v in group_importances.items()}

    # 8. Save Artifacts
    model_dir = os.path.dirname(__file__)
    joblib.dump(rf_pipeline, os.path.join(model_dir, 'random_forest_crop_model.joblib'))
    joblib.dump(lr_pipeline, os.path.join(model_dir, 'linear_regression_crop_model.joblib'))

    metrics = {
        "random_forest": {
            "rmse": round(float(rf_rmse), 2),
            "mae": round(float(rf_mae), 2),
            "r2_score": round(float(rf_r2), 4)
        },
        "linear_regression": {
            "rmse": round(float(lr_rmse), 2),
            "mae": round(float(lr_mae), 2),
            "r2_score": round(float(lr_r2), 4)
        },
        "feature_importances_pct": group_importances_pct
    }

    with open(os.path.join(model_dir, 'model_metrics.json'), 'w') as f:
        json.dump(metrics, f, indent=2)

    print("--- MODEL EVALUATION RESULTS ---")
    print(f"Random Forest Regressor -> RMSE: {rf_rmse:.2f}, MAE: {rf_mae:.2f}, R2: {rf_r2:.4f}")
    print(f"Linear Regression Baseline -> RMSE: {lr_rmse:.2f}, MAE: {lr_mae:.2f}, R2: {lr_r2:.4f}")
    print("Feature Importances (%):", group_importances_pct)

    return metrics

if __name__ == "__main__":
    train_and_evaluate()
