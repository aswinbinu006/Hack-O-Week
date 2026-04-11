# Student Performance Data Cleaning Pipeline
# Dataset Source: https://www.kaggle.com/datasets/kavehshahhosseini/student-performance-dirty-dataset

import pandas as pd
import numpy as np

def load_data(file_path):
    """
    Step 3: Load the dataset and display basic info.
    """
    print(f"\n--- Loading Dataset from {file_path} ---")
    df = pd.read_csv(file_path)
    print("\nFirst 5 rows:")
    print(df.head())
    print("\nDataset Info:")
    df.info()
    return df

def standardize_columns(df):
    """
    Step 6a: Standardize column names (lowercase, no spaces).
    """
    print("\n--- Standardizing Column Names ---")
    df.columns = [col.strip().lower().replace(" ", "_").replace("/", "_").replace("-", "_") for col in df.columns]
    print(f"Standardized Columns: {df.columns.tolist()}")
    return df

def handle_missing_values(df):
    """
    Step 4: Handle missing values by filling numeric with mean and categorical with mode.
    """
    print("\n--- Handling Missing Values ---")
    missing_before = df.isnull().sum().sum()
    
    # Identify numeric and categorical columns
    numeric_cols = df.select_dtypes(include=[np.number]).columns
    categorical_cols = df.select_dtypes(exclude=[np.number]).columns
    
    # Fill numeric missing values with mean
    for col in numeric_cols:
        if df[col].isnull().any():
            mean_val = df[col].mean()
            df[col] = df[col].fillna(mean_val)
            print(f"Filled missing numeric in {col} with mean: {mean_val:.2f}")
            
    # Fill categorical missing values with mode
    for col in categorical_cols:
        if df[col].isnull().any():
            mode_val = df[col].mode()
            if not mode_val.empty:
                df[col] = df[col].fillna(mode_val[0])
                print(f"Filled missing categorical in {col} with mode: {mode_val[0]}")
            
    missing_after = df.isnull().sum().sum()
    return df, missing_before, missing_after

def remove_duplicates(df):
    """
    Step 5: Remove duplicate rows.
    """
    print("\n--- Removing Duplicates ---")
    duplicates_count = df.duplicated().sum()
    df = df.drop_duplicates()
    return df, duplicates_count

def fix_inconsistent_values(df):
    """
    Step 6b: Fix inconsistent values (standardize text data).
    """
    print("\n--- Fixing Inconsistent Values ---")
    
    # Example for 'extracurricular_activities' (common in student datasets)
    if 'extracurricular_activities' in df.columns:
        activity_map = {
            'yes': 'Yes', 'YES': 'Yes', 'y': 'Yes', 'Y': 'Yes',
            'no': 'No', 'NO': 'No', 'n': 'No', 'N': 'No'
        }
        df['extracurricular_activities'] = df['extracurricular_activities'].astype(str).str.lower().str.strip()
        df['extracurricular_activities'] = df['extracurricular_activities'].map(lambda x: activity_map.get(x, x)).str.title()
    
    # General cleanup for all text columns
    for col in df.select_dtypes(include=['object']).columns:
        df[col] = df[col].astype(str).str.strip().str.title()
        
    return df

def convert_data_types(df):
    """
    Step 6c: Convert columns to proper data types manually if needed.
    """
    print("\n--- Converting Data Types ---")
    # Identify score columns and ensure they are integers if whole numbers
    for col in df.columns:
        if 'score' in col or 'index' in col:
            df[col] = pd.to_numeric(df[col], errors='coerce').fillna(0)
            # Clip indices or scores if they have extremely large values from errors
            if'index' in col:
                df[col] = df[col].clip(0, 100)
    return df

def handle_outliers(df):
    """
    Step 7: Detect and handle outliers using IQR.
    """
    print("\n--- Handling Outliers (IQR Method) ---")
    numeric_cols = df.select_dtypes(include=[np.number]).columns
    
    for col in numeric_cols:
        Q1 = df[col].quantile(0.25)
        Q3 = df[col].quantile(0.75)
        IQR = Q3 - Q1
        lower_bound = Q1 - 1.5 * IQR
        upper_bound = Q3 + 1.5 * IQR
        
        # Clip values to bounds
        df[col] = df[col].clip(lower_bound, upper_bound)
        
    return df

def save_clean_data(df, file_path):
    """
    Step 8: Save the cleaned dataset.
    """
    print(f"\n--- Saving Cleaned Dataset to {file_path} ---")
    df.to_csv(file_path, index=False)

def main():
    input_file = "student_data.csv"
    output_file = "cleaned_student_data.csv"
    
    # Step 3: Load Data
    df = load_data(input_file)
    shape_before = df.shape
    
    # Clean Step 6a (move up to assist missing value detection)
    df = standardize_columns(df)
    
    # Step 4: Missing Values
    df, missing_before, missing_after = handle_missing_values(df)
    
    # Step 5: Duplicates
    df, duplicates_removed = remove_duplicates(df)
    
    # Step 6b & 6c: Inconsistent values & Data Types
    df = fix_inconsistent_values(df)
    df = convert_data_types(df)
    
    # Step 7: Outliers
    df = handle_outliers(df)
    
    shape_after = df.shape
    
    # Step 8: Save
    save_clean_data(df, output_file)
    
    # Step 9: Final Report
    print("\n==============================")
    print("FINAL SUMMARY REPORT")
    print("==============================")
    print(f"Missing values BEFORE cleaning: {missing_before}")
    print(f"Missing values AFTER cleaning:  {missing_after}")
    print(f"Number of duplicates removed: {duplicates_removed}")
    print(f"Dataset shape BEFORE cleaning: {shape_before}")
    print(f"Dataset shape AFTER cleaning:  {shape_after}")
    print("==============================")

if __name__ == "__main__":
    main()
