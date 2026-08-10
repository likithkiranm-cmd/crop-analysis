"""
Dataset Loader and Preprocessor
Indian Crop Cultivation and Production Dataset (2001-2014)
Source: data.gov.in Agriculture Dataset
"""

import pandas as pd
import numpy as np
import json
import os

def load_and_clean_data(csv_path="data/crop_production_india_2001_2014.csv"):
    """
    Loads raw agricultural dataset, handles missing values, standardizes
    casing and categorical strings, computes yields and summary statistics.
    """
    if not os.path.exists(csv_path):
        raise FileNotFoundError(f"Dataset file not found at {csv_path}")

    df = pd.read_csv(csv_path)

    # 1. Clean column names
    df.columns = [col.strip() for col in df.columns]

    # 2. Fill or drop missing values
    df['Variety'] = df['Variety'].fillna('Standard / Local')
    df['Recommended_Zone'] = df['Recommended_Zone'].fillna('General Agricultural Zone')
    df['Production_Tonnes'] = df['Production_Tonnes'].fillna(df['Production_Tonnes'].median())
    df['Area_Hectares'] = df['Area_Hectares'].fillna(df['Area_Hectares'].median())

    # 3. Standardize String casing
    df['Crop'] = df['Crop'].str.strip().str.title()
    df['State'] = df['State'].str.strip().str.title()
    df['Season'] = df['Season'].str.strip().str.title()
    df['Unit'] = df['Unit'].str.strip()

    # 4. Feature Engineering: Yield per Hectare
    df['Yield_Per_Hectare'] = np.where(
        df['Area_Hectares'] > 0,
        df['Production_Tonnes'] / df['Area_Hectares'],
        0
    )

    print(f"Data Cleaning Completed: {len(df)} rows loaded.")
    print(f"Unique States: {df['State'].nunique()}")
    print(f"Unique Crops: {df['Crop'].nunique()}")
    print(f"Year Range: {df['Year'].min()} - {df['Year'].max()}")

    return df

def generate_data_summary(df, output_json="data/data_summary.json"):
    """
    Generates summary metrics and saves to JSON.
    """
    summary = {
        "total_records": len(df),
        "year_range": [int(df['Year'].min()), int(df['Year'].max())],
        "states_count": int(df['State'].nunique()),
        "crops_count": int(df['Crop'].nunique()),
        "seasons_count": int(df['Season'].nunique()),
        "total_production_tonnes": float(df['Production_Tonnes'].sum()),
        "total_cultivation_area_ha": float(df['Area_Hectares'].sum()),
        "avg_yield_per_ha": float(df['Yield_Per_Hectare'].mean()),
        "unique_states": sorted(df['State'].unique().tolist()),
        "unique_crops": sorted(df['Crop'].unique().tolist()),
        "unique_seasons": sorted(df['Season'].unique().tolist()),
        "unique_units": sorted(df['Unit'].unique().tolist()),
        "recommended_zones": sorted(df['Recommended_Zone'].unique().tolist()),
        "top_producing_states": df.groupby('State')['Production_Tonnes'].sum().nlargest(5).to_dict(),
        "top_crops_by_volume": df.groupby('Crop')['Production_Tonnes'].sum().nlargest(5).to_dict()
    }

    os.makedirs(os.path.dirname(output_json), exist_ok=True)
    with open(output_json, 'w') as f:
        json.dump(summary, f, indent=2)

    print(f"Summary saved to {output_json}")
    return summary

if __name__ == "__main__":
    df = load_and_clean_data()
    generate_data_summary(df)
